import type { Express } from "express";
import { createServer, type Server } from "http";
import { dbStorage as storage } from "./db-storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all categories
  app.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getAllCategories();
      // تخزين مؤقت لمدة 5 دقائق
      res.set('Cache-Control', 'public, max-age=300');
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  // Get category by ID
  app.get("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.getCategoryById(req.params.id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      console.error("Error fetching category:", error);
      res.status(500).json({ error: "Failed to fetch category" });
    }
  });

  // Get articles by category
  app.get("/api/categories/:id/articles", async (req, res) => {
    try {
      const articles = await storage.getArticlesByCategory(req.params.id);
      res.json(articles);
    } catch (error) {
      console.error("Error fetching articles by category:", error);
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  // Get all articles with optional filters
  app.get("/api/articles", async (req, res) => {
    try {
      const { categoryId, keyword, limit, emotionalTone, narrativeComplexity, isFeatured, sortBy } = req.query;
      
      const filters: any = {};
      if (categoryId) filters.categoryId = categoryId as string;
      if (keyword) filters.keyword = keyword as string;
      if (limit) filters.limit = parseInt(limit as string);
      if (emotionalTone) filters.emotionalTone = emotionalTone as string;
      if (narrativeComplexity) filters.narrativeComplexity = narrativeComplexity as string;
      if (isFeatured) filters.isFeatured = isFeatured === 'true';
      if (sortBy) filters.sortBy = sortBy as 'date' | 'views' | 'reading_time';

      const articles = await storage.getAllArticles(filters);
      
      // تخزين مؤقت لمدة 3 دقائق للمقالات
      res.set('Cache-Control', 'public, max-age=180');
      res.json(articles);
    } catch (error) {
      console.error("Error fetching articles:", error);
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  // Get article by ID
  app.get("/api/articles/:id", async (req, res) => {
    try {
      const article = await storage.getArticleById(req.params.id);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      // تخزين مؤقت لمدة 10 دقائق للمقالات الفردية
      res.set('Cache-Control', 'public, max-age=600');
      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
