import ProductForm from "./ProductForm";
import { ensureTable } from "../lib/db";
import { config } from "../lib/config";

// Selalu ambil data terbaru dari database
export const dynamic = "force-dynamic";

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

async function getProducts() {
  try {
    const sql = await ensureTable();
    return await sql`SELECT id, name, price, description FROM products ORDER BY id DESC`;
  } catch (error) {
    console.error("Gagal membaca produk:", error.message);
    return null;
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <header>
        <div className="wrap">
          <h1>{config.namaUmkm}</h1>
          <p>{config.tagline}</p>
        </div>
      </header>
      <main className="wrap">
        <ProductForm />
        <section>
          <h2>Daftar produk {products && <small>{products.length} produk</small>}</h2>
          {products === null && <p className="error">Database belum bisa dihubungi. Periksa DATABASE_URL dan alamat /health.</p>}
          {products?.length === 0 && <p>Belum ada produk. Tambahkan lewat formulir.</p>}
          <ul>
            {products?.map((p) => (
              <li key={p.id}>
                <div className="row">
                  <strong>{p.name}</strong>
                  <span className="dots" />
                  <strong>{rupiah(p.price)}</strong>
                </div>
                {p.description && <p>{p.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="wrap">
        <span>Dibuat oleh {config.namaMahasiswa}, NIM {config.nim}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </>
  );
}
