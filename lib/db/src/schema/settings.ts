import { pgTable, serial, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const storeSettingsTable = pgTable("store_settings", {
  id: serial("id").primaryKey(),
  storeName: text("store_name").notNull().default("Luxe Store"),
  flashSaleEnabled: boolean("flash_sale_enabled").notNull().default(false),
  megaOffersEnabled: boolean("mega_offers_enabled").notNull().default(false),
  bannerText: text("banner_text").notNull().default("Free shipping on orders above ₹999"),
  announcementBar: text("announcement_bar").notNull().default("New arrivals every week — Shop now"),
  announcementBarEnabled: boolean("announcement_bar_enabled").notNull().default(true),
  heroTitle: text("hero_title").notNull().default("Discover Your Style"),
  heroSubtitle: text("hero_subtitle").notNull().default("Premium curated fashion and lifestyle products"),
  upiId: text("upi_id").notNull().default("luxestore@upi"),
  lowStockThreshold: integer("low_stock_threshold").notNull().default(10),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertStoreSettingsSchema = createInsertSchema(storeSettingsTable).omit({ id: true, updatedAt: true });
export type InsertStoreSettings = z.infer<typeof insertStoreSettingsSchema>;
export type StoreSettings = typeof storeSettingsTable.$inferSelect;
