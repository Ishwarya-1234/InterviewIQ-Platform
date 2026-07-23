import app from "./app";
import { env, validateEnv } from "./config/env";
import { logger } from "./config/logger";
import { connectDatabase, disconnectDatabase } from "./config/database";
import { PORT, HOST } from "./config/constants";

// ─── Validate Environment ──────────────────────────────────
validateEnv();

// ─── Start Server ─────────────────────────────────────────
async function main(): Promise<void> {
  try {
    // Connect to database
    await connectDatabase();

    // Start Express server
    const server = app.listen(PORT, HOST, () => {
      logger.info(
        `Server running in ${env.NODE_ENV} mode at http://${HOST}:${PORT}`,
      );
      logger.info(`Health check: http://${HOST}:${PORT}/health`);
    });

    // ─── Graceful Shutdown ────────────────────────────────
    const shutdown = async (signal: string) => {
      logger.info(`${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        logger.info("Server shut down complete");
        process.exit(0);
      });

      // Force shutdown after 10s
      setTimeout(() => {
        logger.error("Forced shutdown after timeout");
        process.exit(1);
      }, 10_000);
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`Failed to start server: ${message}`);
    process.exit(1);
  }
}

main();
