import { Router } from "express";
import { db, cartItemsTable, productsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "../lib/auth";

const router = Router();

async function buildCart(userId: number) {
  const items = await db.select().from(cartItemsTable).where(eq(cartItemsTable.userId, userId));
  const cartItems = [];
  let subtotal = 0;

  for (const item of items) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId)).limit(1);
    if (!product) continue;
    const price = parseFloat(product.price);
    const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
    const effectivePrice = salePrice ?? price;
    subtotal += effectivePrice * item.quantity;
    cartItems.push({
      id: item.id,
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] || "",
      price,
      salePrice,
      quantity: item.quantity,
      stock: product.stock,
    });
  }

  return {
    items: cartItems,
    subtotal,
    discount: 0,
    total: subtotal,
    itemCount: cartItems.reduce((s, i) => s + i.quantity, 0),
  };
}

router.get("/", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  res.json(await buildCart(userId));
});

router.post("/add", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const { productId, quantity } = req.body;
  if (!productId || !quantity) {
    res.status(400).json({ error: "productId and quantity required" });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, productId)).limit(1);
  if (!product || !product.isActive) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  if (product.stock < quantity) {
    res.status(400).json({ error: "Not enough stock" });
    return;
  }

  const [existing] = await db.select().from(cartItemsTable)
    .where(and(eq(cartItemsTable.userId, userId), eq(cartItemsTable.productId, productId))).limit(1);

  if (existing) {
    await db.update(cartItemsTable).set({ quantity: existing.quantity + quantity })
      .where(eq(cartItemsTable.id, existing.id));
  } else {
    await db.insert(cartItemsTable).values({ userId, productId, quantity });
  }

  res.json(await buildCart(userId));
});

router.patch("/update/:itemId", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const itemId = parseInt(req.params.itemId);
  const { quantity } = req.body;

  if (quantity <= 0) {
    await db.delete(cartItemsTable).where(and(eq(cartItemsTable.id, itemId), eq(cartItemsTable.userId, userId)));
  } else {
    await db.update(cartItemsTable).set({ quantity }).where(and(eq(cartItemsTable.id, itemId), eq(cartItemsTable.userId, userId)));
  }

  res.json(await buildCart(userId));
});

router.delete("/remove/:itemId", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const itemId = parseInt(req.params.itemId);
  await db.delete(cartItemsTable).where(and(eq(cartItemsTable.id, itemId), eq(cartItemsTable.userId, userId)));
  res.json(await buildCart(userId));
});

router.delete("/clear", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  await db.delete(cartItemsTable).where(eq(cartItemsTable.userId, userId));
  res.json({ success: true, message: "Cart cleared" });
});

export default router;
