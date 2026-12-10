"use client";

import { useActionState } from "react";
import { addProduct } from "./actions";

export default function ProductForm() {
  const [state, action, pending] = useActionState(addProduct, {});
  const v = state.values ?? {};

  return (
    <form action={action} className="form">
      <h2>Tambah produk</h2>
      <label>
        Nama produk
        <input name="name" required maxLength={100} defaultValue={v.name} placeholder="Contoh: Soto Daging" />
      </label>
      <label>
        Harga (Rp)
        <input name="price" type="number" required min={1} max={100000000} step={1} defaultValue={v.price} placeholder="25000" />
      </label>
      <label>
        Deskripsi
        <textarea name="description" rows={3} maxLength={300} defaultValue={v.description} placeholder="Keterangan singkat produk" />
      </label>
      <button disabled={pending}>{pending ? "Menyimpan..." : "Simpan produk"}</button>
      <p role="status" className={state.error ? "error" : "success"}>{state.error ?? state.success}</p>
    </form>
  );
}
