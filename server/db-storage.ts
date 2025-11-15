
import { eq, sql, and, or, like, desc, asc } from "drizzle-orm";
import { db } from "./db";
import { 
  articles, 
  categories, 
  type Article, 
  type Category, 
  type InsertArticle,
  type ArticleWithCategory 
} from "@shared/schema";
import type { IStorage } from "./storage";

export class DbStorage implements IStorage {
  async getAllCategories(): Promise<Category[]> {
    return await db
      .select()
      .from(categories)
      .orderBy(asc(categories.order));
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    const result = await db
      .select()
      .from(categories)
      .where(eq(categories.id, id))
      .limit(1);
    
    return result[0];
  }

  async getAllArticles(filters?: {
    categoryId?: string;
    keyword?: string;
    limit?: number;
    emotionalTone?: string;
    narrativeComplexity?: string;
    isFeatured?: boolean;
    sortBy?: 'date' | 'views' | 'reading_time';
  }): Promise<ArticleWithCategory[]> {
    let query = db
      .select()
      .from(articles)
      .leftJoin(categories, eq(articles.categoryId, categories.id))
      .$dynamic();

    // تطبيق الفلاتر
    const conditions = [];

    if (filters?.categoryId) {
      conditions.push(eq(articles.categoryId, filters.categoryId));
    }

    if (filters?.keyword) {
      const keywordLower = `%${filters.keyword.toLowerCase()}%`;
      conditions.push(
        or(
          like(sql`LOWER(${articles.contradictionTheme})`, keywordLower),
          like(sql`LOWER(${articles.titleAr})`, keywordLower),
          like(sql`LOWER(${articles.excerptAr})`, keywordLower)
        )
      );
    }

    if (filters?.emotionalTone) {
      conditions.push(eq(articles.emotionalTone, filters.emotionalTone));
    }

    if (filters?.narrativeComplexity) {
      conditions.push(eq(articles.narrativeComplexity, filters.narrativeComplexity));
    }

    if (filters?.isFeatured !== undefined) {
      const featuredValue = filters.isFeatured ? "true" : "false";
      conditions.push(eq(articles.isFeatured, featuredValue));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // الترتيب
    const sortBy = filters?.sortBy || 'date';
    if (sortBy === 'date') {
      query = query.orderBy(desc(articles.publishedAt));
    } else if (sortBy === 'views') {
      query = query.orderBy(desc(articles.viewCount));
    } else if (sortBy === 'reading_time') {
      query = query.orderBy(asc(articles.readingTimeMinutes));
    }

    // الحد الأقصى للنتائج
    if (filters?.limit) {
      query = query.limit(filters.limit);
    }

    const results = await query;

    return results.map((row) => ({
      ...row.articles,
      category: row.categories!,
    }));
  }

  async getArticleById(id: string): Promise<ArticleWithCategory | undefined> {
    const results = await db
      .select()
      .from(articles)
      .leftJoin(categories, eq(articles.categoryId, categories.id))
      .where(eq(articles.id, id))
      .limit(1);

    if (results.length === 0) return undefined;

    const row = results[0];
    return {
      ...row.articles,
      category: row.categories!,
    };
  }

  async getArticlesByCategory(categoryId: string): Promise<ArticleWithCategory[]> {
    return this.getAllArticles({ categoryId });
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const result = await db
      .insert(articles)
      .values(insertArticle)
      .returning();

    return result[0];
  }
}

export const dbStorage = new DbStorage();
