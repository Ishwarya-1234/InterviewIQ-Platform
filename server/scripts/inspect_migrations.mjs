import pg from "pg";
import "dotenv/config";

const { Client } = pg;
const client = new Client({ connectionString: process.env.DATABASE_URL });

try {
  await client.connect();
  const tables = await client.query(
    `SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename`,
  );
  console.log("=== Tables in public schema ===");
  for (const r of tables.rows) console.log(" -", r.tablename);

  try {
    const migrations = await client.query(
      `SELECT migration_name, finished_at FROM "_prisma_migrations" ORDER BY started_at`,
    );
    console.log("=== _prisma_migrations rows ===");
    for (const r of migrations.rows)
      console.log(" -", r.migration_name, "finished:", r.finished_at);
  } catch (e) {
    console.log("_prisma_migrations table query failed:", e.message);
  }
  await client.end();
} catch (e) {
  console.error("Connection/query error:", e.message);
  process.exit(1);
}
