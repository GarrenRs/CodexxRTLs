import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Article Categories with narrative styles
export const categories = pgTable("categories", {
  id: varchar("id").primaryKey(),
  nameAr: text("name_ar").notNull(),
  nameEn: text("name_en").notNull(),
  descriptionAr: text("description_ar").notNull(),
  narrativeStyle: text("narrative_style").notNull(), // introspective, reflective, social_behavioral, etc.
  styleDescriptionAr: text("style_description_ar").notNull(),
  order: integer("order").notNull(),
});

export const insertCategorySchema = createInsertSchema(categories);
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

// Articles with Arabic content
export const articles = pgTable("articles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  titleAr: text("title_ar").notNull(),
  subtitleAr: text("subtitle_ar"),
  excerptAr: text("excerpt_ar").notNull(),
  contentAr: text("content_ar").notNull(), // MDX content
  categoryId: varchar("category_id").notNull().references(() => categories.id),
  contradictionTheme: text("contradiction_theme").notNull(), // e.g., "الصامت الصاخب"
  keywords: text("keywords").array().notNull().default(sql`ARRAY[]::text[]`),
  coverImage: text("cover_image"),
  publishedAt: timestamp("published_at").notNull().defaultNow(),
  readingTimeMinutes: integer("reading_time_minutes").notNull().default(5),
  seriesNumber: integer("series_number"), // Optional: for article series
  seriesTitle: text("series_title"), // Series name if part of a series
  accessLevel: text("access_level").notNull().default("public"), // public or premium
  emotionalTone: text("emotional_tone").notNull().default("balanced"), // melancholic, hopeful, intense, calm, balanced
  narrativeComplexity: text("narrative_complexity").notNull().default("medium"), // simple, medium, complex
  order: integer("order").notNull(), // Order within category
  viewCount: integer("view_count").notNull().default(0),
  isFeatured: text("is_featured").notNull().default("false"), // true or false
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords").array().default(sql`ARRAY[]::text[]`),
});

export const insertArticleSchema = createInsertSchema(articles).omit({
  id: true,
  publishedAt: true,
});

export type InsertArticle = z.infer<typeof insertArticleSchema>;
export type Article = typeof articles.$inferSelect;

// Extended Article with category data for frontend
export type ArticleWithCategory = Article & {
  category: Category;
};

// User schema (keeping existing for potential auth later)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
