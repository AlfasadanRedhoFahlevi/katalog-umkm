# Katalog Produk UMKM (Next.js App Router + Postgres)

## Struktur file
    app/page.js              halaman utama (form, daftar produk, nama & NIM)
    app/ProductForm.js       formulir tambah produk
    app/actions.js           validasi dan simpan ke database
    app/api/health/route.js  cek koneksi database (/api/health dan /health)
    app/layout.js, globals.css
    lib/db.js                koneksi Postgres dan pembuatan tabel otomatis
    lib/config.js            nama UMKM, nama mahasiswa, NIM
    next.config.mjs, package.json, .env.example, .gitignore

## 1. Setup lokal (Node.js 20.9 atau lebih baru)
1. Ubah `lib/config.js`.
2. `npm install`
3. Buat database di Neon/Supabase (lihat langkah 3), salin `.env.example` menjadi
   `.env.local`, lalu isi `DATABASE_URL`.
4. `npm run dev`, buka http://localhost:3000 dan http://localhost:3000/health

## 2. Push ke GitHub
    git init
    git add .
    git status        # pastikan .env.local TIDAK muncul
    git commit -m "Katalog produk UMKM"
    git branch -M main
    git remote add origin https://github.com/USERNAME/katalog-umkm.git
    git push -u origin main

Sertakan juga `package-lock.json` yang dibuat oleh `npm install`.

## 3. Deploy dan database di Vercel
1. Vercel > Add New > Project > pilih repository > Deploy.
2. Di proyek: Storage > Create Database > Neon (disarankan) > Connect to Project.
   Centang environment Production, Preview, dan Development.
3. Pastikan Vercel menambahkan `DATABASE_URL` pada Settings > Environment Variables.
   Jangan unggah nilai connection string ke GitHub. Kode aplikasi membuat tabel
   `products` otomatis saat pertama kali aplikasi terhubung. Jika ingin membuatnya
   lebih dulu, jalankan isi `database/schema.sql` di SQL Editor Neon.
   - Jika memakai Supabase, tambahkan `DATABASE_URL` sendiri berisi connection string
     "Transaction pooler" (port 6543). Setelah tabel terbuat, jalankan di SQL Editor:
     `ALTER TABLE products ENABLE ROW LEVEL SECURITY;`
4. Deployments > Redeploy agar variabel terbaca.
5. Cek `https://NAMA-PROYEK.vercel.app/health` (harus 200, "connected"), lalu buka
   halaman utama untuk melihat dan menambah produk.

## 4. Preview deployment
    git checkout -b ubah-tagline
    # ubah tagline di lib/config.js
    git commit -am "Ubah tagline"
    git push -u origin ubah-tagline

Salin URL preview dari Vercel dan ambil screenshot. Setelah itu buat Pull Request
di GitHub, lalu Merge ke main. Pastikan perubahan tampil di produksi.

Agar dosen bisa membuka URL preview: Settings > Deployment Protection >
matikan Vercel Authentication, lalu uji URL di jendela incognito.

## Checklist laporan (PDF 3-5 halaman: CC-Vercel-[NIM]-[Nama].pdf)
- Screenshot: daftar deployment, preview, database terhubung, environment variable
  (nilai disamarkan), aplikasi berisi data, dan /health. Nama akun harus terlihat.
- Tabel PaaS vs IaaS: langkah deploy, waktu, tanggung jawab, biaya, lokasi data.
- Satu paragraf refleksi.
- Sebutkan penggunaan alat bantu AI.
- Kumpulkan juga URL produksi, URL preview, dan tautan repository.
