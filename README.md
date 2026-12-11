# Breadmittens — Roti & Kue Panggang Hangat Setiap Hari

Website statis untuk **Breadmittens** yang siap di-host di **GitHub Pages** tanpa server/backend (seluruh keranjang, status pesanan, favorit, ulasan, dan panel CMS admin berjalan di browser menggunakan `localStorage` & `sessionStorage`).

## Struktur Folder

```text
.
├── .nojekyll
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   ├── app.js
│   ├── sound.js
│   └── ui-polish.js
└── assets/
    └── images/
        └── products/
            ├── bm-001.png
            └── ... (bm-019.png)
```

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `breadmittens`).
2. Upload **semua file dan folder** di dalam folder ini ke branch `main` (pastikan file `.nojekyll` ikut ter-upload).
3. Buka **Settings → Pages** di repository GitHub kamu.
4. Pada bagian **Build and deployment**:
   - **Source**: pilih `Deploy from a branch`
   - **Branch**: pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit, lalu buka URL `https://<username-github>.github.io/<nama-repo>/`.
