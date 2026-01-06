import { db } from "./db";
import { items, type InsertItem, type Item, type UpdateItemRequest } from "@shared/schema";
import { eq, desc, ilike, or, and } from "drizzle-orm";

export interface IStorage {
  getItems(params?: { search?: string; status?: "lost" | "found" | "returned" }): Promise<Item[]>;
  getItem(id: number): Promise<Item | undefined>;
  createItem(item: InsertItem): Promise<Item>;
  updateItem(id: number, updates: UpdateItemRequest): Promise<Item | undefined>;
  deleteItem(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getItems(params?: { search?: string; status?: "lost" | "found" | "returned" }): Promise<Item[]> {
    const conditions = [];
    if (params?.status) {
      conditions.push(eq(items.status, params.status));
    }
    if (params?.search) {
      conditions.push(
        or(
          ilike(items.title, `%${params.search}%`),
          ilike(items.description, `%${params.search}%`),
          ilike(items.location, `%${params.search}%`)
        )
      );
    }
    
    return await db.select()
      .from(items)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(items.createdAt));
  }

  async getItem(id: number): Promise<Item | undefined> {
    const [item] = await db.select().from(items).where(eq(items.id, id));
    return item;
  }

  async createItem(insertItem: InsertItem): Promise<Item> {
    const [item] = await db.insert(items).values(insertItem).returning();
    return item;
  }

  async updateItem(id: number, updates: UpdateItemRequest): Promise<Item | undefined> {
    const [item] = await db.update(items)
      .set({ ...updates })
      .where(eq(items.id, id))
      .returning();
    return item;
  }

  async deleteItem(id: number): Promise<void> {
    await db.delete(items).where(eq(items.id, id));
  }
}

export const storage = new DatabaseStorage();
