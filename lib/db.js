import postgres from "postgres";

let client;
let tableReady;

// Koneksi dibuat saat dipakai, sehingga build tidak gagal bila env belum ada
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL belum diatur");
  // prepare: false agar cocok dengan connection pooler (Neon/Supabase)
  client ??= postgres(url, { prepare: false, max: 3, idle_timeout: 20, connect_timeout: 10 });
  return client;
}

// Membuat tabel otomatis pada pemakaian pertama
export async function ensureTable() {
  const sql = getSql();
  tableReady ??= sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      price INTEGER NOT NULL CHECK (price > 0),
      description VARCHAR(300) NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `.catch((error) => {
    tableReady = undefined;
    throw error;
  });
  await tableReady;
  return sql;
}
