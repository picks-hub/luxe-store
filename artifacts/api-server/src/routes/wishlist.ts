import { Router } from "express";
import { db, wishlistItemsTable, productsTable, categoriesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "../lib/auth";

const router = Router();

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

router.get("/", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const items = await db.select().from(wishlistItemsTable).where(eq(wishlistItemsTable.userId, userId));
  const categories = await db.select().from(categoriesTable);
  const catMap = new Map(categories.map(c => [c.id, c]));

  const result = await Promise.all(items.map(async (item) => {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId)).limit(1);
    if (!product) return null;
    return {
      id: item.id,
      productId: item.productId,
      product: serializeProduct(product, catMap.get(product.categoryId)),
      createdAt: item.createdAt instanceof Date ? item.createdAt.toISOString() : item.createdAt,
    };
  }));

  res.json(result.filter(Boolean));
});

router.post("/add", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const { productId } = req.body;

  const existing = await db.select().from(wishlistItemsTable)
    .where(and(eq(wishlistItemsTable.userId, userId), eq(wishlistItemsTable.productId, productId))).limit(1);
  if (existing.length > 0) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, productId)).limit(1);
    res.json({ id: existing[0].id, productId, product: product ? serializeProduct(product) : null, createdAt: existing[0].createdAt instanceof Date ? existing[0].createdAt.toISOString() : existing[0].createdAt });
    return;
  }

  const [item] = await db.insert(wishlistItemsTable).values({ userId, productId }).returning();
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, productId)).limit(1);
  res.json({
    id: item.id, productId: item.productId,
    product: product ? serializeProduct(product) : null,
    createdAt: item.createdAt instanceof Date ? item.createdAt.toISOString() : item.createdAt,
  });
});

router.delete("/remove/:productId", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const productId = parseInt(req.params.productId);
  await db.delete(wishlistItemsTable).where(and(eq(wishlistItemsTable.userId, userId), eq(wishlistItemsTable.productId, productId)));
  res.json({ success: true, message: "Removed from wishlist" });
});

export default router;
