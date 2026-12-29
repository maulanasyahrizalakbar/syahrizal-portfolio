# Syahrizal AM — Portfolio Website

Website portfolio **Creative Marketing & Commercial Photographer** untuk **Syahrizal AM**, dibangun dengan React (Vite), Tailwind CSS, Framer Motion, dan Lucide React.

---

## 1. Mengganti Gambar & Memperbarui Konten

Semua teks, daftar klien, timeline karier, dan 7 studi kasus proyek tersimpan terpusat di satu file sehingga Anda tidak perlu menyentuh kode komponen UI:

- **Konten & data:** [`src/data/portfolioData.js`](src/data/portfolioData.js)
- **Aset visual placeholder:** `public/assets/`

### Cara mengganti gambar placeholder
1. Siapkan foto final Anda (`.jpg`, `.webp`, atau `.png`, direkomendasikan rasio **4:3** untuk cover/gallery proyek dan **4:5** untuk potret Hero).
2. Masukkan file foto ke folder `public/assets/`.
3. Buka `src/data/portfolioData.js`, lalu ubah path seperti:
   - `portrait: './assets/syahrizal-portrait.svg'` → `'./assets/syahrizal-portrait.jpg'`
   - `thumbnail: './assets/tourism-australia-cover.svg'` → `'./assets/tourism-australia-cover.webp'`
   - Begitu juga untuk setiap item di array `gallery` masing-masing proyek.
4. Simpan file — Vite otomatis memuat gambar baru saat `npm run dev` maupun `npm run build`.

> **Tips ukuran file:** Kompres gambar ke WebP/JPG di bawah ~300–500 KB agar website tetap cepat dimuat di perangkat mobile.

---

## 2. Menjalankan Secara Lokal

Pastikan **Node.js** sudah terpasang, lalu jalankan perintah berikut di folder project:

```bash
npm install
npm run dev
```

Buka URL lokal yang muncul di terminal (biasanya `http://localhost:5173`).

Untuk menguji hasil build produksi secara lokal:

```bash
npm run build
npm run preview
```

---

## 3. Deploy Online Gratis (± 2 Menit)

Project ini sudah dilengkapi `vercel.json` dan menggunakan `base: './'` di `vite.config.js` agar folder `dist/` berjalan langsung di **Vercel**, **Netlify**, maupun **GitHub Pages**.

### Opsi A — Vercel (Direkomendasikan)
1. Push folder project ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repository Anda.
3. Pengaturan otomatis terdeteksi:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy** — selesai!

### Opsi B — Netlify
1. Buka [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** (via GitHub), **atau** drag-and-drop folder `dist/` hasil `npm run build` ke **Netlify Drop**.
2. Build command: `npm run build`, Publish directory: `dist`.

---

## Struktur Folder

```text
syahrizal-portfolio/
├── public/
│   ├── assets/              # Ganti SVG placeholder dengan foto final di sini
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AboutTimeline.jsx
│   │   ├── ClientMarquee.jsx
│   │   ├── FooterContact.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioGrid.jsx
│   │   └── ProjectModal.jsx
│   ├── data/
│   │   └── portfolioData.js # Sumber data tunggal (edit di sini)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```
