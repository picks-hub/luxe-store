import { Router } from "express";
import { db, categoriesTable, productsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res): Promise<void> => {
  const cats = await db.select().from(categoriesTable).where(eq(categoriesTable.isActive, true));

  const catsWithCount = await Promise.all(cats.map(async (cat) => {
    const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(productsTable)
      .where(eq(productsTable.categoryId, cat.id));
    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description ?? undefined,
      image: cat.image ?? undefined,
      productCount: Number(count),
      isActive: cat.isActive,
    };
  }));

  res.json(catsWithCount);
});

export default router;
