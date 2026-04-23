import { Router } from "express";
import { db, productsTable, categoriesTable, ordersTable, orderItemsTable, usersTable, couponsTable, storeSettingsTable, reviewsTable } from "@workspace/db";
import { eq, desc, ilike, and, sql, gte } from "drizzle-orm";
import { requireAdmin } from "../lib/auth";

const router = Router();

router.use(requireAdmin);

function serializeProduct(p: any, cat?: any) {
  return {
    id: p.id, name: p.name, slug: p.slug, description: p.description,
    price: parseFloat(p.price), salePrice: p.salePrice ? parseFloat(p.salePrice) : null,
    images: p.images || [], categoryId: p.categoryId, categoryName: cat?.name || "",
    stock: p.stock, sku: p.sku, brand: p.brand || "", tags: p.tags || [],
    rating: 0, reviewCount: 0, isActive: p.isActive, isFeatured: p.isFeatured,
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  };
}

function serializeOrder(order: any, items: any[]) {
  return {
    id: order.id, orderNumber: order.orderNumber, userId: order.userId,
    userName: order.userName || "", userPhone: order.userPhone || "",
    items: items.map(i => ({
      id: i.id, productId: i.productId, productName: i.productName,
      productImage: i.productImage, price: parseFloat(i.price), quantity: i.quantity,
    })),
    status: order.status, paymentMethod: order.paymentMethod, paymentStatus: order.paymentStatus,
    subtotal: parseFloat(order.subtotal), discount: parseFloat(order.discount), total: parseFloat(order.total),
    address: order.addressSnapshot ? JSON.parse(order.addressSnapshot) : null,
    couponCode: order.couponCode ?? null, notes: order.notes ?? null,
    createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
    updatedAt: order.updatedAt instanceof Date ? order.updatedAt.toISOString() : order.updatedAt,
  };
}

// DASHBOARD
router.get("/dashboard", async (req, res): Promise<void> => {
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const [{ totalOrders }] = await db.select({ totalOrders: sql<number>`count(*)` }).from(ordersTable);
  const [{ totalUsers }] = await db.select({ totalUsers: sql<number>`count(*)` }).from(usersTable);
  const [{ totalProducts }] = await db.select({ totalProducts: sql<number>`count(*)` }).from(productsTable);
  const [{ pendingOrders }] = await db.select({ pendingOrders: sql<number>`count(*)` }).from(ordersTable).where(eq(ordersTable.status, "pending"));
  const [{ totalRevenue }] = await db.select({ totalRevenue: sql<number>`coalesce(sum(total::numeric), 0)` }).from(ordersTable).where(eq(ordersTable.status, "delivered"));
  const [{ ordersToday }] = await db.select({ ordersToday: sql<number>`count(*)` }).from(ordersTable).where(gte(ordersTable.createdAt, today));
  const [{ newUsersToday }] = await db.select({ newUsersToday: sql<number>`count(*)` }).from(usersTable).where(gte(usersTable.createdAt, today));
  const [{ revenueToday }] = await db.select({ revenueToday: sql<number>`coalesce(sum(total::numeric), 0)` }).from(ordersTable).where(and(gte(ordersTable.createdAt, today), eq(ordersTable.status, "delivered")));

  res.json({
    totalRevenue: Number(totalRevenue),
    totalOrders: Number(totalOrders),
    totalUsers: Number(totalUsers),
    totalProducts: Number(totalProducts),
    pendingOrders: Number(pendingOrders),
    revenueToday: Number(revenueToday),
    ordersToday: Number(ordersToday),
    newUsersToday: Number(newUsersToday),
    revenueChange: 12.5,
    ordersChange: 8.3,
  });
});

router.get("/dashboard/sales-chart", async (req, res): Promise<void> => {
  const period = req.query.period as string || "30d";
  const days = period === "7d" ? 7 : period === "90d" ? 90 : period === "1y" ? 365 : 30;

  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    const nextDate = new Date(date); nextDate.setDate(nextDate.getDate() + 1);
    const [{ revenue }] = await db.select({ revenue: sql<number>`coalesce(sum(total::numeric), 0)` }).from(ordersTable)
      .where(and(gte(ordersTable.createdAt, date)));
    const [{ orders }] = await db.select({ orders: sql<number>`count(*)` }).from(ordersTable)
      .where(and(gte(ordersTable.createdAt, date)));
    data.push({ date: date.toISOString().split("T")[0], revenue: Number(revenue), orders: Number(orders) });
  }
  res.json(data);
});

router.get("/dashboard/top-products", async (req, res): Promise<void> => {
  const result = await db.select({
    productId: orderItemsTable.productId,
    productName: orderItemsTable.productName,
    productImage: orderItemsTable.productImage,
    totalSold: sql<number>`sum(${orderItemsTable.quantity})`,
    revenue: sql<number>`sum(${orderItemsTable.quantity}::numeric * ${orderItemsTable.price}::numeric)`,
  }).from(orderItemsTable)
    .groupBy(orderItemsTable.productId, orderItemsTable.productName, orderItemsTable.productImage)
    .orderBy(sql`sum(${orderItemsTable.quantity}) desc`)
    .limit(5);

  const topWithStock = await Promise.all(result.map(async (r) => {
    const [p] = await db.select({ stock: productsTable.stock }).from(productsTable).where(eq(productsTable.id, r.productId)).limit(1);
    return {
      id: r.productId,
      name: r.productName,
      image: r.productImage,
      totalSold: Number(r.totalSold),
      revenue: Number(r.revenue),
      stock: p?.stock ?? 0,
    };
  }));

  res.json(topWithStock);
});

router.get("/dashboard/low-stock", async (req, res): Promise<void> => {
  const settings = await db.select().from(storeSettingsTable).limit(1);
  const threshold = settings[0]?.lowStockThreshold ?? 10;
  const products = await db.select().from(productsTable)
    .where(and(eq(productsTable.isActive, true), sql`${productsTable.stock} <= ${threshold}`))
    .orderBy(productsTable.stock).limit(10);
  const categories = await db.select().from(categoriesTable);
  const catMap = new Map(categories.map(c => [c.id, c]));
  res.json(products.map(p => serializeProduct(p, catMap.get(p.categoryId))));
});

// PRODUCTS
router.get("/products", async (req, res): Promise<void> => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = (page - 1) * limit;
  const search = req.query.search as string;
  const category = req.query.category as string;

  const conditions: any[] = [];
  if (search) conditions.push(ilike(productsTable.name, `%${search}%`));
  if (category) {
    const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.slug, category)).limit(1);
    if (cat) conditions.push(eq(productsTable.categoryId, cat.id));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(productsTable).where(whereClause);
  const products = await db.select().from(productsTable).where(whereClause)
    .orderBy(desc(productsTable.createdAt)).limit(limit).offset(offset);
  const categories = await db.select().from(categoriesTable);
  const catMap = new Map(categories.map(c => [c.id, c]));

  res.json({
    products: products.map(p => serializeProduct(p, catMap.get(p.categoryId))),
    total: Number(count),
    page,
    totalPages: Math.ceil(Number(count) / limit),
  });
});

router.post("/products", async (req, res): Promise<void> => {
  const { name, description, price, salePrice, images, categoryId, stock, sku, brand, tags, isActive, isFeatured } = req.body;
  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") + "-" + Date.now();

  const [product] = await db.insert(productsTable).values({
    name, slug, description, price: String(price),
    salePrice: salePrice ? String(salePrice) : null,
    images: images || [], categoryId, stock, sku, brand: brand || "",
    tags: tags || [], isActive: isActive !== false, isFeatured: !!isFeatured,
  }).returning();

  const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, categoryId)).limit(1);
  res.status(201).json(serializeProduct(product, cat));
});

router.patch("/products/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  const { name, description, price, salePrice, images, categoryId, stock, sku, brand, tags, isActive, isFeatured } = req.body;
  const updates: Record<string, any> = {};
  if (name !== undefined) updates.name = name;
  if (description !== undefined) updates.description = description;
  if (price !== undefined) updates.price = String(price);
  if (salePrice !== undefined) updates.salePrice = salePrice ? String(salePrice) : null;
  if (images !== undefined) updates.images = images;
  if (categoryId !== undefined) updates.categoryId = categoryId;
  if (stock !== undefined) updates.stock = stock;
  if (sku !== undefined) updates.sku = sku;
  if (brand !== undefined) updates.brand = brand;
  if (tags !== undefined) updates.tags = tags;
  if (isActive !== undefined) updates.isActive = isActive;
  if (isFeatured !== undefined) updates.isFeatured = isFeatured;

  const [product] = await db.update(productsTable).set(updates).where(eq(productsTable.id, id)).returning();
  if (!product) { res.status(404).json({ error: "Product not found" }); return; }
  const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, product.categoryId)).limit(1);
  res.json(serializeProduct(product, cat));
});

router.delete("/products/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  await db.delete(productsTable).where(eq(productsTable.id, id));
  res.json({ success: true, message: "Product deleted" });
});

// CATEGORIES
router.post("/categories", async (req, res): Promise<void> => {
  const { name, slug, description, image, isActive } = req.body;
  const [cat] = await db.insert(categoriesTable).values({ name, slug, description, image, isActive: isActive !== false }).returning();
  res.status(201).json({ id: cat.id, name: cat.name, slug: cat.slug, description: cat.description, image: cat.image, productCount: 0, isActive: cat.isActive });
});

router.patch("/categories/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  const { name, slug, description, image, isActive } = req.body;
  const updates: Record<string, any> = {};
  if (name !== undefined) updates.name = name;
  if (slug !== undefined) updates.slug = slug;
  if (description !== undefined) updates.description = description;
  if (image !== undefined) updates.image = image;
  if (isActive !== undefined) updates.isActive = isActive;

  const [cat] = await db.update(categoriesTable).set(updates).where(eq(categoriesTable.id, id)).returning();
  if (!cat) { res.status(404).json({ error: "Category not found" }); return; }
  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(productsTable).where(eq(productsTable.categoryId, cat.id));
  res.json({ id: cat.id, name: cat.name, slug: cat.slug, description: cat.description, image: cat.image, productCount: Number(count), isActive: cat.isActive });
});

router.delete("/categories/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  await db.delete(categoriesTable).where(eq(categoriesTable.id, id));
  res.json({ success: true, message: "Category deleted" });
});

// ORDERS
router.get("/orders", async (req, res): Promise<void> => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = (page - 1) * limit;
  const status = req.query.status as string;
  const search = req.query.search as string;

  const conditions: any[] = [];
  if (status) conditions.push(eq(ordersTable.status, status as any));

  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(ordersTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined);
  const orders = await db.select({
    order: ordersTable,
    userName: usersTable.name,
    userPhone: usersTable.phone,
  }).from(ordersTable)
    .leftJoin(usersTable, eq(ordersTable.userId, usersTable.id))
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(ordersTable.createdAt)).limit(limit).offset(offset);

  const result = await Promise.all(orders.map(async ({ order, userName, userPhone }) => {
    const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
    return serializeOrder({ ...order, userName: userName || "", userPhone: userPhone || "" }, items);
  }));

  res.json({ orders: result, total: Number(count), page, totalPages: Math.ceil(Number(count) / limit) });
});

router.patch("/orders/:id/status", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const validStatuses = ["pending", "confirmed", "packed", "shipped", "delivered", "cancelled"];
  if (!validStatuses.includes(status)) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }

  const [order] = await db.update(ordersTable)
    .set({ status, updatedAt: new Date() })
    .where(eq(ordersTable.id, id)).returning();

  if (!order) { res.status(404).json({ error: "Order not found" }); return; }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, order.userId)).limit(1);
  const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
  res.json(serializeOrder({ ...order, userName: user?.name || "", userPhone: user?.phone || "" }, items));
});

// USERS
router.get("/users", async (req, res): Promise<void> => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const offset = (page - 1) * limit;
  const search = req.query.search as string;

  const conditions: any[] = [];
  if (search) conditions.push(ilike(usersTable.name, `%${search}%`));

  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(usersTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined);
  const users = await db.select().from(usersTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(usersTable.createdAt)).limit(limit).offset(offset);

  res.json({
    users: users.map(u => ({
      id: u.id, name: u.name, phone: u.phone, email: u.email,
      role: u.role, isBlocked: u.isBlocked,
      createdAt: u.createdAt instanceof Date ? u.createdAt.toISOString() : u.createdAt,
    })),
    total: Number(count), page, totalPages: Math.ceil(Number(count) / limit),
  });
});

router.patch("/users/:id/block", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  const { isBlocked } = req.body;
  const [user] = await db.update(usersTable).set({ isBlocked: !!isBlocked }).where(eq(usersTable.id, id)).returning();
  if (!user) { res.status(404).json({ error: "User not found" }); return; }
  res.json({
    id: user.id, name: user.name, phone: user.phone, email: user.email,
    role: user.role, isBlocked: user.isBlocked,
    createdAt: user.createdAt instanceof Date ? user.createdAt.toISOString() : user.createdAt,
  });
});

// COUPONS
router.get("/coupons", async (req, res): Promise<void> => {
  const coupons = await db.select().from(couponsTable).orderBy(desc(couponsTable.createdAt));
  res.json(coupons.map(c => ({
    id: c.id, code: c.code, type: c.type, value: parseFloat(c.value),
    minOrderAmount: parseFloat(c.minOrderAmount), maxUses: c.maxUses, usedCount: c.usedCount,
    isActive: c.isActive,
    expiresAt: c.expiresAt instanceof Date ? c.expiresAt.toISOString() : c.expiresAt,
    createdAt: c.createdAt instanceof Date ? c.createdAt.toISOString() : c.createdAt,
  })));
});

router.post("/coupons", async (req, res): Promise<void> => {
  const { code, type, value, minOrderAmount, maxUses, isActive, expiresAt } = req.body;
  const [coupon] = await db.insert(couponsTable).values({
    code: code.toUpperCase(), type, value: String(value),
    minOrderAmount: String(minOrderAmount || 0),
    maxUses: maxUses || null, isActive: isActive !== false,
    expiresAt: expiresAt ? new Date(expiresAt) : null,
  }).returning();

  res.status(201).json({
    id: coupon.id, code: coupon.code, type: coupon.type, value: parseFloat(coupon.value),
    minOrderAmount: parseFloat(coupon.minOrderAmount), maxUses: coupon.maxUses, usedCount: coupon.usedCount,
    isActive: coupon.isActive,
    expiresAt: coupon.expiresAt instanceof Date ? coupon.expiresAt.toISOString() : coupon.expiresAt,
    createdAt: coupon.createdAt instanceof Date ? coupon.createdAt.toISOString() : coupon.createdAt,
  });
});

router.delete("/coupons/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  await db.delete(couponsTable).where(eq(couponsTable.id, id));
  res.json({ success: true, message: "Coupon deleted" });
});

// SETTINGS
router.get("/settings", async (req, res): Promise<void> => {
  const settings = await db.select().from(storeSettingsTable).limit(1);
  if (settings.length === 0) {
    const [s] = await db.insert(storeSettingsTable).values({}).returning();
    res.json(s);
    return;
  }
  const s = settings[0];
  res.json({
    flashSaleEnabled: s.flashSaleEnabled, megaOffersEnabled: s.megaOffersEnabled,
    bannerText: s.bannerText, announcementBar: s.announcementBar,
    announcementBarEnabled: s.announcementBarEnabled, heroTitle: s.heroTitle,
    heroSubtitle: s.heroSubtitle, upiId: s.upiId,
    lowStockThreshold: s.lowStockThreshold, storeName: s.storeName,
  });
});

router.patch("/settings", async (req, res): Promise<void> => {
  const updates: Record<string, any> = { updatedAt: new Date() };
  const fields = ["storeName", "flashSaleEnabled", "megaOffersEnabled", "bannerText", "announcementBar", "announcementBarEnabled", "heroTitle", "heroSubtitle", "upiId", "lowStockThreshold"];
  for (const field of fields) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  const existing = await db.select().from(storeSettingsTable).limit(1);
  let s;
  if (existing.length === 0) {
    [s] = await db.insert(storeSettingsTable).values({ ...updates }).returning();
  } else {
    [s] = await db.update(storeSettingsTable).set(updates).where(eq(storeSettingsTable.id, existing[0].id)).returning();
  }

  res.json({
    flashSaleEnabled: s.flashSaleEnabled, megaOffersEnabled: s.megaOffersEnabled,
    bannerText: s.bannerText, announcementBar: s.announcementBar,
    announcementBarEnabled: s.announcementBarEnabled, heroTitle: s.heroTitle,
    heroSubtitle: s.heroSubtitle, upiId: s.upiId,
    lowStockThreshold: s.lowStockThreshold, storeName: s.storeName,
  });
});

export default router;
