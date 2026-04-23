import { Router } from "express";
import { db, storeSettingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

async function getOrCreateSettings() {
  const settings = await db.select().from(storeSettingsTable).limit(1);
  if (settings.length === 0) {
    const [s] = await db.insert(storeSettingsTable).values({}).returning();
    return s;
  }
  return settings[0];
}

function serializeSettings(s: any) {
  return {
    flashSaleEnabled: s.flashSaleEnabled,
    megaOffersEnabled: s.megaOffersEnabled,
    bannerText: s.bannerText,
    announcementBar: s.announcementBar,
    announcementBarEnabled: s.announcementBarEnabled,
    heroTitle: s.heroTitle,
    heroSubtitle: s.heroSubtitle,
    upiId: s.upiId,
    lowStockThreshold: s.lowStockThreshold,
    storeName: s.storeName,
  };
}

router.get("/", async (req, res): Promise<void> => {
  const settings = await getOrCreateSettings();
  res.json(serializeSettings(settings));
});

export default router;
