import { Router } from "express";
import { db, addressesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "../lib/auth";

const router = Router();

function serializeAddr(a: any) {
  return {
    id: a.id, userId: a.userId, name: a.name, phone: a.phone,
    line1: a.line1, line2: a.line2 ?? null, city: a.city,
    state: a.state, pincode: a.pincode, isDefault: a.isDefault,
  };
}

router.get("/", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const addrs = await db.select().from(addressesTable).where(eq(addressesTable.userId, userId));
  res.json(addrs.map(serializeAddr));
});

router.post("/", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const { name, phone, line1, line2, city, state, pincode, isDefault } = req.body;

  if (isDefault) {
    await db.update(addressesTable).set({ isDefault: false }).where(eq(addressesTable.userId, userId));
  }

  const [addr] = await db.insert(addressesTable).values({ userId, name, phone, line1, line2, city, state, pincode, isDefault: !!isDefault }).returning();
  res.status(201).json(serializeAddr(addr));
});

router.patch("/:id", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const id = parseInt(req.params.id);
  const { name, phone, line1, line2, city, state, pincode, isDefault } = req.body;

  if (isDefault) {
    await db.update(addressesTable).set({ isDefault: false }).where(eq(addressesTable.userId, userId));
  }

  const [addr] = await db.update(addressesTable)
    .set({ name, phone, line1, line2, city, state, pincode, isDefault: !!isDefault })
    .where(and(eq(addressesTable.id, id), eq(addressesTable.userId, userId))).returning();

  if (!addr) { res.status(404).json({ error: "Address not found" }); return; }
  res.json(serializeAddr(addr));
});

router.delete("/:id", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const id = parseInt(req.params.id);
  await db.delete(addressesTable).where(and(eq(addressesTable.id, id), eq(addressesTable.userId, userId)));
  res.json({ success: true, message: "Address deleted" });
});

export default router;
