import { PrismaClient } from "../generated/prisma/client";
import { logger } from "./logger";

// ─── Singleton ─────────────────────────────────────────────
let prisma: PrismaClient | null = null;

/**
 * Returns the singleton PrismaClient instance.
 * Creates the instance on first call.
 * In Prisma v7, constructor options use adapter-based config (e.g. PrismaPg).
 * The standard PrismaClient() with no args uses the datasource URL from config.
 */
export function getPrismaClient(): PrismaClient {
  if (!prisma) {
    prisma = new PrismaClient();
  }
  return prisma;
}

/**
 * Connect to the database.
 * Safe to call multiple times — primes the connection pool.
 */
export async function connectDatabase(): Promise<void> {
  const client = getPrismaClient();
  try {
    await client.$connect();
    logger.info("Database connected successfully");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`Failed to connect to database: ${message}`);
    throw error;
  }
}

/**
 * Disconnect from the database gracefully.
 * Should be called on application shutdown.
 */
export async function disconnectDatabase(): Promise<void> {
  if (prisma) {
    try {
      await prisma.$disconnect();
      logger.info("Database disconnected gracefully");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error(`Error disconnecting from database: ${message}`);
    }
  }
}

// ─── Convenience re-export ─────────────────────────────────
export { PrismaClient };
