import dotenv from "dotenv";
import path from "node:path";

// ─── Load .env ─────────────────────────────────────────────
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// ─── Helpers ───────────────────────────────────────────────
function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;
  if (value === undefined) {
    throw new Error(
      `Missing required environment variable: ${key}. ` +
        `Set it in server/.env or provide it as a system environment variable.`,
    );
  }
  return value;
}

function getEnvAsInt(key: string, defaultValue?: number): number {
  const value = process.env[key];
  if (value === undefined) {
    if (defaultValue !== undefined) return defaultValue;
    throw new Error(`Missing required environment variable: ${key}`);
  }
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    throw new Error(
      `Environment variable ${key} must be a valid integer. Got: "${value}"`,
    );
  }
  return parsed;
}

function getEnvAsBool(key: string, defaultValue = false): boolean {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  return value === "true" || value === "1" || value === "yes";
}

// ─── Typed Environment ─────────────────────────────────────
export const env = {
  // ── Server ──────────────────────────────────────────────
  NODE_ENV: getEnv("NODE_ENV", "development"),
  PORT: getEnvAsInt("PORT", 3001),
  HOST: getEnv("HOST", "0.0.0.0"),

  // ── Database ────────────────────────────────────────────
  DATABASE_URL: getEnv("DATABASE_URL"),

  // ── CORS ────────────────────────────────────────────────
  CORS_ORIGIN: getEnv("CORS_ORIGIN", "http://localhost:5173"),

  // ── Logging ─────────────────────────────────────────────
  LOG_LEVEL: getEnv("LOG_LEVEL", "debug"),

  // ── JWT (reserved for future auth module) ───────────────
  JWT_SECRET: getEnv("JWT_SECRET", "dev-jwt-secret-change-in-production"),
  JWT_REFRESH_SECRET: getEnv(
    "JWT_REFRESH_SECRET",
    "dev-refresh-secret-change-in-production",
  ),

  // ── Features ────────────────────────────────────────────
  GENERATE_SAMPLE_DATA: getEnvAsBool("GENERATE_SAMPLE_DATA", false),

  // ── Read-only helpers ───────────────────────────────────
  get isProduction(): boolean {
    return this.NODE_ENV === "production";
  },
  get isDevelopment(): boolean {
    return this.NODE_ENV === "development" || this.NODE_ENV === "dev";
  },
  get isTest(): boolean {
    return this.NODE_ENV === "test";
  },
} as const;

export type Env = typeof env;

// ─── Validate required vars in production ──────────────────
export function validateEnv(): void {
  if (env.isProduction) {
    // In production, DATABASE_URL and JWT secrets must be explicitly set (not defaults)
    if (
      env.DATABASE_URL ===
      "postgresql://postgres:postgres@localhost:5432/interview_iq"
    ) {
      throw new Error(
        "DATABASE_URL is set to the development default. " +
          "Please configure a production database in .env",
      );
    }
    if (env.JWT_SECRET === "dev-jwt-secret-change-in-production") {
      throw new Error(
        "JWT_SECRET is set to the development default. " +
          "Please set a secure JWT_SECRET in .env for production.",
      );
    }
  }
}
