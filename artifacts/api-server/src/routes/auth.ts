import { Router } from "express";
import bcrypt from "bcryptjs";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { signToken, requireAuth } from "../lib/auth";
import { z } from "zod";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(10),
  password: z.string().min(6),
  email: z.string().email().optional(),
});

const loginSchema = z.object({
  phone: z.string().min(1),
  password: z.string().min(1),
});

function serializeUser(user: typeof usersTable.$inferSelect) {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email ?? undefined,
    role: user.role,
    isBlocked: user.isBlocked,
    createdAt: user.createdAt.toISOString(),
  };
}

router.post("/register", async (req, res): Promise<void> => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { name, phone, password, email } = parsed.data;

  const existing = await db.select().from(usersTable).where(eq(usersTable.phone, phone)).limit(1);
  if (existing.length > 0) {
    res.status(409).json({ error: "Phone number already registered" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [user] = await db.insert(usersTable).values({ name, phone, email, passwordHash, role: "user", isBlocked: false }).returning();
  const token = signToken({ userId: user.id, role: user.role });
  res.status(201).json({ token, user: serializeUser(user) });
});

router.post("/login", async (req, res): Promise<void> => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const { phone, password } = parsed.data;

  const [user] = await db.select().from(usersTable).where(eq(usersTable.phone, phone)).limit(1);
  if (!user) {
    res.status(401).json({ error: "Invalid phone or password" });
    return;
  }
  if (user.isBlocked) {
    res.status(403).json({ error: "Account has been blocked" });
    return;
  }
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid phone or password" });
    return;
  }
  const token = signToken({ userId: user.id, role: user.role });
  res.json({ token, user: serializeUser(user) });
});

router.get("/me", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(serializeUser(user));
});

router.patch("/me/update", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as any).user;
  const { name, email } = req.body;
  const updates: Record<string, unknown> = {};
  if (name) updates.name = name;
  if (email !== undefined) updates.email = email;
  const [user] = await db.update(usersTable).set(updates).where(eq(usersTable.id, userId)).returning();
  res.json(serializeUser(user));
});

export default router;
