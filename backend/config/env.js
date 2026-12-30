import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(8000),
  DATABASE_URL: z.string().startsWith("mongodb"),
  CLIENT_URL: z.string().default("http://localhost:5173"),
  // Website chat. Without a key the chat still opens, but typed questions are not answered.
  ANTHROPIC_API_KEY: z.string().optional(),
  CHAT_DAILY_LIMIT: z.coerce.number().int().positive().default(500),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:", z.flattenError(parsed.error).fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
