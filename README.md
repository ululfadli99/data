# Rusty Comp — Website Resmi (Single Page)

Website satu halaman (single-page) untuk **Rusty Comp** (*Solusi Laptop Anda*) — layanan service dan jual beli laptop & HP di Ponorogo (Ngabar, Siman & Cabang 2 Balong).

## Struktur File
- `index.html` — Halaman utama (single-page landing)
- `styles.css` — Styling modern responsif (desktop & mobile)
- `script.js` — Form konsultasi cepat ke WhatsApp & tombol salin nomor
- `assets/logo.png` — Logo resmi Rusty Comp
- `assets/favicon.svg` — Ikon tab browser

---

## Cara Upload ke GitHub Pages (Gratis)

1. Buat repository baru di GitHub (misalnya bernama `rustycomp-web` atau `<username>.github.io`), pilih **Public**.
2. Upload seluruh isi folder ini (`index.html`, `styles.css`, `script.js`, dan folder `assets/`) ke branch `main`.
3. Buka **Settings** -> **Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment**:
   - **Source:** pilih **Deploy from a branch**
   - **Branch:** pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit, website Anda akan aktif di `https://<username>.github.io/<nama-repo>/`.

---

## Cara Pakai Custom Domain (`www.namadomain.com`)

Jika Anda membeli domain sendiri (misalnya `rustycomp.com`, `rustycomp.id`, atau `rustycomp.my.id`):

1. **Di GitHub Pages (Settings -> Pages -> Custom domain):**
   - Masukkan `www.rustycomp.com` (sesuai domain yang Anda beli), lalu klik **Save**.
   - GitHub akan otomatis membuat file `CNAME` di repository Anda.
   - Setelah DNS aktif, centang **Enforce HTTPS**.

2. **Di DNS Panel Tempat Beli Domain (Niagahoster / Rumahweb / DomaiNesia / Cloudflare):**
   - Tambahkan **4 A Record** untuk domain utama (`@`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Tambahkan **1 CNAME Record** untuk subdomain `www`:
     - **Name/Host:** `www`
     - **Target/Value:** `<username-github-anda>.github.io`
