
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is required");
}

// استخدام connection pooling للأداء الأفضل
const poolUrl = process.env.DATABASE_URL.replace('.us-east-2', '-pooler.us-east-2');

export const pool = new Pool({
  connectionString: poolUrl,
  max: 10,
});

export const db = drizzle(pool, { schema });
