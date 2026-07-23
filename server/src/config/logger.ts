import { env } from "./env";

// ─── Log Levels ────────────────────────────────────────────
type LogLevel = "debug" | "info" | "warn" | "error";

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

function getConfiguredLevel(): number {
  const level = (env.LOG_LEVEL || "debug").toLowerCase() as LogLevel;
  return LOG_LEVELS[level] ?? LOG_LEVELS.debug;
}

// ─── Color Utilities (development only) ────────────────────
const COLORS: Record<LogLevel, string> = {
  debug: "\x1b[36m", // cyan
  info: "\x1b[32m", // green
  warn: "\x1b[33m", // yellow
  error: "\x1b[31m", // red
};

const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const GRAY = "\x1b[90m";

function timestamp(): string {
  return new Date().toISOString();
}

function formatDev(level: LogLevel, message: string, meta?: unknown): string {
  const color = COLORS[level];
  const lines = [
    `${GRAY}${timestamp()}${RESET} ${color}${BOLD}${level.toUpperCase()}${RESET} ${message}`,
  ];
  if (meta !== undefined) {
    const metaStr =
      typeof meta === "object" ? JSON.stringify(meta, null, 2) : String(meta);
    lines.push(`  ${GRAY}${metaStr}${RESET}`);
  }
  return lines.join("\n");
}

function formatProd(level: LogLevel, message: string, meta?: unknown): string {
  return JSON.stringify({
    timestamp: timestamp(),
    level,
    message,
    ...(meta !== undefined ? { meta } : {}),
  });
}

// ─── Logger Implementation ─────────────────────────────────
function log(level: LogLevel, message: string, meta?: unknown): void {
  if (LOG_LEVELS[level] < getConfiguredLevel()) return;

  const output = env.isProduction
    ? formatProd(level, message, meta)
    : formatDev(level, message, meta);

  switch (level) {
    case "error":
      console.error(output);
      break;
    case "warn":
      console.warn(output);
      break;
    default:
      console.log(output);
      break;
  }
}

// ─── Public API ────────────────────────────────────────────
export const logger = {
  debug: (message: string, meta?: unknown): void => log("debug", message, meta),
  info: (message: string, meta?: unknown): void => log("info", message, meta),
  warn: (message: string, meta?: unknown): void => log("warn", message, meta),
  error: (message: string, meta?: unknown): void => log("error", message, meta),

  /**
   * Create a child logger with a prefixed namespace.
   * Useful for tagging logs from specific modules.
   */
  child: (namespace: string) => ({
    debug: (message: string, meta?: unknown) =>
      log("debug", `[${namespace}] ${message}`, meta),
    info: (message: string, meta?: unknown) =>
      log("info", `[${namespace}] ${message}`, meta),
    warn: (message: string, meta?: unknown) =>
      log("warn", `[${namespace}] ${message}`, meta),
    error: (message: string, meta?: unknown) =>
      log("error", `[${namespace}] ${message}`, meta),
  }),
};
