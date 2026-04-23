import { Router } from "express";
import { db, reviewsTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../lib/auth";

const router = Router();

router.get("/:productId", async (req, res): Promise<void> => {
  const productId = parseInt(req.params.productId);
  const reviews = await db.select({
    review: reviewsTable,
    userName: usersTable.name,
  }).from(reviewsTable)
    .leftJoin(usersTable, eq(reviewsTable.userId, usersTable.id))
    .where(eq(reviewsTable.productId, productId))
    .orderBy(desc(reviewsTable.createdAt)).limit(50);

  res.json(reviews.map(r => ({
    id: r.review.id,
    userId: r.review.userId,
    userName: r.userName || "Customer",
    productId: r.review.productId,
    rating: r.review.rating,
    title: r.review.title,
    body: r.review.body,
    createdAt: r.review.createdAt instanceof Date ? r.review.createdAt.toISOString() : r.review.createdAt,
  })));
});

router.post("/", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const { productId, rating, title, body } = req.body;

  if (!productId || !rating || !title || !body) {
    res.status(400).json({ error: "All fields required" });
    return;
  }
  if (rating < 1 || rating > 5) {
    res.status(400).json({ error: "Rating must be 1-5" });
    return;
  }

  const [review] = await db.insert(reviewsTable).values({ userId, productId, rating, title, body }).returning();
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);

  res.status(201).json({
    id: review.id,
    userId: review.userId,
    userName: user?.name || "Customer",
    productId: review.productId,
    rating: review.rating,
    title: review.title,
    body: review.body,
    createdAt: review.createdAt instanceof Date ? review.createdAt.toISOString() : review.createdAt,
  });
});

export default router;
