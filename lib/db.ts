import { Pool } from "pg";

// Single shared pool. In dev/HMR the module may be reloaded, so cache on globalThis.
const globalForDb = globalThis as unknown as { __pgPool?: Pool };

export function getPool(): Pool {
  if (!globalForDb.__pgPool) {
    globalForDb.__pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
    });
  }
  return globalForDb.__pgPool;
}

let schemaReady: Promise<void> | null = null;

/** Creates the messages table if it doesn't exist yet. Safe to call on every request. */
export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS messages (
           id          SERIAL PRIMARY KEY,
           name        TEXT NOT NULL,
           email       TEXT NOT NULL,
           subject     TEXT,
           message     TEXT NOT NULL,
           created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
         )`
      )
      .then(() => undefined)
      .catch((err) => {
        schemaReady = null; // allow retry on next request
        throw err;
      });
  }
  return schemaReady;
}

export async function saveMessage(input: {
  name: string;
  email: string;
  subject: string | null;
  message: string;
}): Promise<void> {
  await ensureSchema();
  await getPool().query(
    "INSERT INTO messages (name, email, subject, message) VALUES ($1, $2, $3, $4)",
    [input.name, input.email, input.subject, input.message]
  );
}
