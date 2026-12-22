import { Pool, type QueryResultRow } from "pg";

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'qualified', 'dispatched')),
  source_page TEXT,
  equipment_type TEXT NOT NULL,
  required_capacity TEXT,
  fuel_preference TEXT,
  rental_duration TEXT NOT NULL,
  delivery_location TEXT NOT NULL,
  delivery_zip TEXT,
  target_delivery_date DATE,
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  project_notes TEXT
);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
`;

declare global {
  var __bfrPool: Pool | undefined;
  var __bfrSchemaReady: Promise<void> | undefined;
}

function connectionString(): string {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  return url;
}

function needsSsl(url: string): boolean {
  return !(
    url.includes("localhost") ||
    url.includes("127.0.0.1") ||
    url.includes("sslmode=disable")
  );
}

export function getPool(): Pool {
  if (!global.__bfrPool) {
    const url = connectionString();
    global.__bfrPool = new Pool({
      connectionString: url,
      ssl: needsSsl(url) ? { rejectUnauthorized: false } : undefined,
      max: 5,
    });
  }
  return global.__bfrPool;
}

export async function ensureSchema(): Promise<void> {
  if (!global.__bfrSchemaReady) {
    global.__bfrSchemaReady = getPool()
      .query(SCHEMA_SQL)
      .then(() => undefined)
      .catch((error) => {
        global.__bfrSchemaReady = undefined;
        throw error;
      });
  }
  await global.__bfrSchemaReady;
}

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
) {
  await ensureSchema();
  return getPool().query<T>(text, params);
}
