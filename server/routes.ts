import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { matchItems } from "./gemini";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  try {
    await setupAuth(app);
    registerAuthRoutes(app);
  } catch (error) {
    console.error("Failed to setup auth:", error);
  }

  // Items API
  app.get(api.items.list.path, async (req, res) => {
    const params = {
      search: req.query.search as string | undefined,
      status: req.query.status as "lost" | "found" | "returned" | undefined
    };
    const items = await storage.getItems(params);
    res.json(items);
  });

  app.get(api.items.get.path, async (req, res) => {
    const item = await storage.getItem(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  });

  app.post(api.items.create.path, isAuthenticated, async (req, res) => {
    try {
      const user = req.user as any;
      const input = api.items.create.input.parse({
        ...req.body,
        userId: user.claims.sub // Force userId from auth
      });
      const item = await storage.createItem(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.items.update.path, isAuthenticated, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const existingItem = await storage.getItem(id);
      
      if (!existingItem) {
        return res.status(404).json({ message: 'Item not found' });
      }

      // Check ownership
      const user = req.user as any;
      if (existingItem.userId !== user.claims.sub) {
        return res.status(403).json({ message: 'Unauthorized to update this item' });
      }

      const input = api.items.update.input.parse(req.body);
      const updatedItem = await storage.updateItem(id, input);
      res.json(updatedItem);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.items.delete.path, isAuthenticated, async (req, res) => {
    const id = Number(req.params.id);
    const existingItem = await storage.getItem(id);
    
    if (!existingItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check ownership
    const user = req.user as any;
    if (existingItem.userId !== user.claims.sub) {
      return res.status(403).json({ message: 'Unauthorized to delete this item' });
    }

    await storage.deleteItem(id);
    res.sendStatus(204);
  });

  app.post(api.items.search.path, async (req, res) => {
    try {
      const { query } = api.items.search.input.parse(req.body);
      // Fetch all items to compare (in a real app, we might filter by status or date first)
      const allItems = await storage.getItems();
      const matchedResults = await matchItems(query, allItems);
      res.json(matchedResults);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Search error:", err);
      res.status(500).json({ message: "Search failed" });
    }
  });

  return httpServer;
}

// Seed data function can be called from index.ts or just once here if we want
async function seedDatabase() {
  const existingItems = await storage.getItems();
  if (existingItems.length === 0) {
    // We can't easily seed with valid userIds without real users...
    // But we can skip seeding or just seed one if we had a user.
    // For now let's skip seeding to avoid foreign key constraints errors if users table is empty.
    // If we wanted to seed, we'd need to insert a user first.
  }
}
