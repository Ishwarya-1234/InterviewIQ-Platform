import { env } from "./env";

// ─── API ────────────────────────────────────────────────────
export const API_PREFIX = "/api/v1";

// ─── Server ────────────────────────────────────────────────
export const PORT = env.PORT;
export const HOST = env.HOST;
export const NODE_ENV = env.NODE_ENV;

// ─── CORS ──────────────────────────────────────────────────
export const CORS_ORIGIN = env.CORS_ORIGIN;

// ─── Bcrypt (for future auth module) ───────────────────────
export const BCRYPT_SALT_ROUNDS = 12;

// ─── JWT (for future auth module) ──────────────────────────
export const JWT_ACCESS_EXPIRY = "15m";
export const JWT_REFRESH_EXPIRY = "7d";

// ─── Rate Limiting (for future middleware) ─────────────────
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX = 100; // max requests per window

// ─── Pagination ────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ─── File Uploads ──────────────────────────────────────────
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
] as const;
