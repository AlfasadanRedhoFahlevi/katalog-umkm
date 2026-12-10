"use server";

import { revalidatePath } from "next/cache";
import { ensureTable } from "../lib/db";

export async function addProduct(_prevState, formData) {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    price: String(formData.get("price") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
  };
  const price = Number(values.price);

  if (!values.name || values.name.length > 100)
    return { error: "Isi nama produk (maksimal 100 karakter).", values };
  if (!Number.isInteger(price) || price <= 0 || price > 100000000)
    return { error: "Harga harus angka bulat antara 1 dan 100.000.000.", values };
  if (values.description.length > 300)
    return { error: "Deskripsi maksimal 300 karakter.", values };

  try {
    const sql = await ensureTable();
    await sql`INSERT INTO products (name, price, description)
              VALUES (${values.name}, ${price}, ${values.description})`;
  } catch (error) {
    console.error("Gagal menyimpan:", error.message);
    return { error: "Produk belum tersimpan. Periksa koneksi database lalu coba lagi.", values };
  }

  revalidatePath("/");
  return { success: `${values.name} tersimpan.` };
}
