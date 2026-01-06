import { pgTable, text, serial, integer, boolean, timestamp, varchar, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";
import { relations } from "drizzle-orm";

export * from "./models/auth";

export const items = pgTable("items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  dateLostOrFound: timestamp("date_lost_or_found").notNull(),
  status: text("status", { enum: ["lost", "found", "returned"] }).notNull(),
  imageUrl: text("image_url"),
  userId: varchar("user_id").references(() => users.id).notNull(),
  contactInfo: text("contact_info"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const itemsRelations = relations(items, ({ one }) => ({
  user: one(users, {
    fields: [items.userId],
    references: [users.id],
  }),
}));

export const insertItemSchema = createInsertSchema(items).omit({ 
  id: true, 
  createdAt: true,
  userId: true 
});

export type Item = typeof items.$inferSelect;
export type InsertItem = z.infer<typeof insertItemSchema>;
export type CreateItemRequest = InsertItem;
export type UpdateItemRequest = Partial<InsertItem>;
export type ItemResponse = Item & { user?: typeof users.$inferSelect };
