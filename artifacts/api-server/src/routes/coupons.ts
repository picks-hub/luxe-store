import { Router } from "express";
import { db, couponsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.post("/validate", async (req, res): Promise<void> => {
  const { code, orderAmount } = req.body;
  if (!code) {
    res.status(400).json({ error: "Code required" });
    return;
  }

  const [coupon] = await db.select().from(couponsTable).where(eq(couponsTable.code, code)).limit(1);
  if (!coupon || !coupon.isActive) {
    res.json({ valid: false, message: "Invalid or expired coupon" });
    return;
  }

  if (coupon.expiresAt && new Date() > coupon.expiresAt) {
    res.json({ valid: false, message: "Coupon has expired" });
    return;
  }

  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
    res.json({ valid: false, message: "Coupon usage limit reached" });
    return;
  }

  const amount = parseFloat(String(orderAmount || 0));
  if (amount < parseFloat(coupon.minOrderAmount)) {
    res.json({ valid: false, message: `Minimum order amount is ₹${coupon.minOrderAmount}` });
    return;
  }

  let discountAmount = 0;
  if (coupon.type === "percentage") {
    discountAmount = amount * (parseFloat(coupon.value) / 100);
  } else {
    discountAmount = parseFloat(coupon.value);
  }

  res.json({
    valid: true,
    coupon: {
      id: coupon.id, code: coupon.code, type: coupon.type,
      value: parseFloat(coupon.value), minOrderAmount: parseFloat(coupon.minOrderAmount),
      maxUses: coupon.maxUses, usedCount: coupon.usedCount, isActive: coupon.isActive,
      expiresAt: coupon.expiresAt instanceof Date ? coupon.expiresAt.toISOString() : coupon.expiresAt,
      createdAt: coupon.createdAt instanceof Date ? coupon.createdAt.toISOString() : coupon.createdAt,
    },
    discountAmount,
    message: `Coupon applied! You save ₹${discountAmount.toFixed(0)}`,
  });
});

export default router;
