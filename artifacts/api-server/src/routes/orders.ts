import { Router } from "express";
import { db, ordersTable, orderItemsTable, cartItemsTable, productsTable, addressesTable, couponsTable, usersTable } from "@workspace/db";
import { eq, and, desc, sql } from "drizzle-orm";
import { requireAuth } from "../lib/auth";

const router = Router();

function serializeOrder(order: any, items: any[], addr: any, user?: any) {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    userId: order.userId,
    userName: user?.name || "",
    userPhone: user?.phone || "",
    items: items.map(i => ({
      id: i.id,
      productId: i.productId,
      productName: i.productName,
      productImage: i.productImage,
      price: parseFloat(i.price),
      quantity: i.quantity,
    })),
    status: order.status,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    subtotal: parseFloat(order.subtotal),
    discount: parseFloat(order.discount),
    total: parseFloat(order.total),
    address: addr,
    couponCode: order.couponCode ?? null,
    notes: order.notes ?? null,
    createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
    updatedAt: order.updatedAt instanceof Date ? order.updatedAt.toISOString() : order.updatedAt,
  };
}

router.get("/", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const offset = (page - 1) * limit;

  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(ordersTable).where(eq(ordersTable.userId, userId));
  const orders = await db.select().from(ordersTable).where(eq(ordersTable.userId, userId))
    .orderBy(desc(ordersTable.createdAt)).limit(limit).offset(offset);

  const result = await Promise.all(orders.map(async (order) => {
    const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
    const addr = order.addressSnapshot ? JSON.parse(order.addressSnapshot) : null;
    return serializeOrder(order, items, addr);
  }));

  res.json({ orders: result, total: Number(count), page, totalPages: Math.ceil(Number(count) / limit) });
});

router.post("/create", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const { addressId, paymentMethod, couponCode, notes } = req.body;

  const cartItems = await db.select().from(cartItemsTable).where(eq(cartItemsTable.userId, userId));
  if (cartItems.length === 0) {
    res.status(400).json({ error: "Cart is empty" });
    return;
  }

  const [address] = await db.select().from(addressesTable)
    .where(and(eq(addressesTable.id, addressId), eq(addressesTable.userId, userId))).limit(1);
  if (!address) {
    res.status(400).json({ error: "Address not found" });
    return;
  }

  let subtotal = 0;
  const orderItems: any[] = [];

  for (const ci of cartItems) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, ci.productId)).limit(1);
    if (!product) continue;
    const price = product.salePrice ? parseFloat(product.salePrice) : parseFloat(product.price);
    subtotal += price * ci.quantity;
    orderItems.push({ productId: ci.productId, productName: product.name, productImage: product.images[0] || "", price, quantity: ci.quantity });
  }

  let discount = 0;
  let appliedCoupon = null;
  if (couponCode) {
    const [coupon] = await db.select().from(couponsTable).where(eq(couponsTable.code, couponCode)).limit(1);
    if (coupon && coupon.isActive && subtotal >= parseFloat(coupon.minOrderAmount)) {
      if (coupon.type === "percentage") {
        discount = subtotal * (parseFloat(coupon.value) / 100);
      } else {
        discount = parseFloat(coupon.value);
      }
      appliedCoupon = coupon;
    }
  }

  const total = subtotal - discount;
  const orderNumber = `LX${Date.now().toString().slice(-8)}`;
  const addressSnapshot = JSON.stringify({
    id: address.id,
    userId: address.userId,
    name: address.name,
    phone: address.phone,
    line1: address.line1,
    line2: address.line2 ?? undefined,
    city: address.city,
    state: address.state,
    pincode: address.pincode,
    isDefault: address.isDefault,
  });

  const [order] = await db.insert(ordersTable).values({
    orderNumber,
    userId,
    status: "confirmed",
    paymentMethod,
    paymentStatus: paymentMethod === "cod" ? "pending" : "paid",
    subtotal: String(subtotal),
    discount: String(discount),
    total: String(total),
    addressId,
    addressSnapshot,
    couponCode: couponCode ?? null,
    notes: notes ?? null,
  }).returning();

  for (const item of orderItems) {
    await db.insert(orderItemsTable).values({ orderId: order.id, ...item, price: String(item.price) });
  }

  if (appliedCoupon) {
    await db.update(couponsTable).set({ usedCount: appliedCoupon.usedCount + 1 }).where(eq(couponsTable.id, appliedCoupon.id));
  }

  await db.delete(cartItemsTable).where(eq(cartItemsTable.userId, userId));

  const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
  const addr = JSON.parse(addressSnapshot);
  res.status(201).json(serializeOrder(order, items, addr));
});

router.get("/:id", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const id = parseInt(req.params.id);

  const [order] = await db.select().from(ordersTable)
    .where(and(eq(ordersTable.id, id), eq(ordersTable.userId, userId))).limit(1);
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
  const addr = order.addressSnapshot ? JSON.parse(order.addressSnapshot) : null;
  res.json(serializeOrder(order, items, addr));
});

router.post("/:id/cancel", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const id = parseInt(req.params.id);

  const [order] = await db.select().from(ordersTable)
    .where(and(eq(ordersTable.id, id), eq(ordersTable.userId, userId))).limit(1);
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  if (["shipped", "delivered"].includes(order.status)) {
    res.status(400).json({ error: "Cannot cancel order at this stage" });
    return;
  }

  const [updated] = await db.update(ordersTable).set({ status: "cancelled", updatedAt: new Date() })
    .where(eq(ordersTable.id, id)).returning();
  const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, id));
  const addr = updated.addressSnapshot ? JSON.parse(updated.addressSnapshot) : null;
  res.json(serializeOrder(updated, items, addr));
});

export default router;
