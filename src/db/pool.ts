import "dotenv/config";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const runtime = globalThis as typeof globalThis & { benchmarkPool?: Pool };

function createPool() {
  const pool = new Pool({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
  });
  pool.on("error", (error) => {
    console.error("Idle PostgreSQL connection failed", error.name);
  });
  return pool;
}

runtime.benchmarkPool ??= createPool();
export const pool = runtime.benchmarkPool;
