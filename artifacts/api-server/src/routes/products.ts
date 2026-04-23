import { Router } from "express";
import { db, productsTable, categoriesTable, reviewsTable } from "@workspace/db";
import { eq, ilike, gte, lte, and, desc, asc, sql, inArray } from "drizzle-orm";

const router = Router();

function serializeProduct(p: any, cat?: any, rating?: number, reviewCount?: number) {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: parseFloat(p.price),
    salePrice: p.salePrice ? parseFloat(p.salePrice) : null,
    images: p.images || [],
    categoryId: p.categoryId,
    categoryName: cat?.name || "",
    stock: p.stock,
    sku: p.sku,
    brand: p.brand || "",
    tags: p.tags || [],
    rating: rating ?? 0,
    reviewCount: reviewCount ?? 0,
    isActive: p.isActive,
    isFeatured: p.isFeatured,
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  };
}

router.get("/suggestions", async (req, res): Promise<void> => {
  const q = req.query.q as string;
  if (!q || q.length < 2) {
    res.json([]);
    return;
  }
  const results = await db.select({
    id: productsTable.id,
    name: productsTable.name,
    images: productsTable.images,
    price: productsTable.price,
  }).from(productsTable)
    .where(and(ilike(productsTable.name, `%${q}%`), eq(productsTable.isActive, true)))
    .limit(5);

  res.json(results.map(r => ({
    id: r.id,
    name: r.name,
    image: r.images[0] || "",
    price: parseFloat(r.price),
  })));
});

router.get("/", async (req, res): Promise<void> => {
  const { search, category, minPrice, maxPrice, sort, page = "1", limit = "12", inStock, onSale } = req.query;
  const pageNum = parseInt(page as string) || 1;
  const limitNum = parseInt(limit as string) || 12;
  const offset = (pageNum - 1) * limitNum;

  const conditions: any[] = [eq(productsTable.isActive, true)];

  if (search) conditions.push(ilike(productsTable.name, `%${search}%`));
  if (minPrice) conditions.push(gte(productsTable.price, String(minPrice)));
  if (maxPrice) conditions.push(lte(productsTable.price, String(maxPrice)));
  if (inStock === "true") conditions.push(gte(productsTable.stock, 1));

  let orderBy: any = desc(productsTable.createdAt);
  if (sort === "price_asc") orderBy = asc(productsTable.price);
  else if (sort === "price_desc") orderBy = desc(productsTable.price);
  else if (sort === "newest") orderBy = desc(productsTable.createdAt);

  let query = db.select().from(productsTable).where(and(...conditions));

  if (category) {
    const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.slug, category as string)).limit(1);
    if (cat) conditions.push(eq(productsTable.categoryId, cat.id));
  }

  const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(productsTable).where(and(...conditions));
  const products = await db.select().from(productsTable).where(and(...conditions)).orderBy(orderBy).limit(limitNum).offset(offset);
  const categories = await db.select().from(categoriesTable);
  const catMap = new Map(categories.map(c => [c.id, c]));

  res.json({
    products: products.map(p => serializeProduct(p, catMap.get(p.categoryId))),
    total: Number(count),
    page: pageNum,
    totalPages: Math.ceil(Number(count) / limitNum),
  });
});

router.get("/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid product ID" });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, product.categoryId)).limit(1);
  const reviews = await db.select({
    id: reviewsTable.id,
    userId: reviewsTable.userId,
    productId: reviewsTable.productId,
    rating: reviewsTable.rating,
    title: reviewsTable.title,
    body: reviewsTable.body,
    createdAt: reviewsTable.createdAt,
  }).from(reviewsTable).where(eq(reviewsTable.productId, id)).orderBy(desc(reviewsTable.createdAt)).limit(20);

  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  res.json({
    ...serializeProduct(product, cat, avgRating, reviews.length),
    reviews: reviews.map(r => ({
      id: r.id,
      userId: r.userId,
      userName: "Customer",
      productId: r.productId,
      rating: r.rating,
      title: r.title,
      body: r.body,
      createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : r.createdAt,
    })),
  });
});

router.get("/:id/related", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id);
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
  if (!product) { res.json([]); return; }

  const related = await db.select().from(productsTable)
    .where(and(eq(productsTable.categoryId, product.categoryId), eq(productsTable.isActive, true)))
    .limit(4);

  const [cat] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, product.categoryId)).limit(1);
  res.json(related.filter(r => r.id !== id).map(p => serializeProduct(p, cat)));
});

export default router;
