# TuangCerita — Website Multi-Halaman Kafe Kerja 24 Jam

Website statis lengkap untuk **TuangCerita**, kafe tempat kerja yang tenang bergaya industrial hangat di Jalan Villa Mutiara Pluit, Tangerang Kota, Banten. Dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework dan tanpa proses build.

## Fitur Utama
- **8 halaman lengkap:** Beranda (`index.html`), Menu (`menu.html`), Tentang (`tentang.html`), Galeri (`galeri.html`), Acara (`acara.html`), Reservasi (`reservasi.html`), Kontak (`kontak.html`), dan 404 (`404.html`).
- **Papan Menu & Keranjang WhatsApp:** 24 item menu dalam 4 kategori (`Kopi`, `Non-kopi`, `Makanan`, `Camilan`), filter tab, pencarian instan, keranjang tersimpan di `localStorage` (aman `try/catch`), serta pengiriman pesanan terformat rapi ke `wa.me/6289681936591`.
- **Mode Terang & Gelap:** Otomatis mengikuti perangkat dengan pengalih manual yang tersimpan di `localStorage`.
- **Aksesibilitas & SEO:** Kontras AA, navigasi keyboard pada drawer mobile, carousel ulasan, accordion FAQ, dan lightbox galeri (`Esc` + panah kiri/kanan), serta JSON-LD `CafeOrCoffeeShop`, `robots.txt`, dan `sitemap.xml`.
- **Satu Sumber Data:** Seluruh informasi bisnis dan daftar menu berada di `js/config.js` dan `js/menu-data.js`.

## Struktur Folder
```text
tuangcerita/
├── index.html
├── menu.html
├── tentang.html
├── galeri.html
├── acara.html
├── reservasi.html
├── kontak.html
├── 404.html
├── css/
│   ├── base.css
│   ├── components.css
│   └── pages.css
├── js/
│   ├── config.js
│   ├── menu-data.js
│   ├── cart.js
│   ├── ui.js
│   └── forms.js
├── assets/
│   ├── img/
│   └── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Cara Menjalankan Lokal
1. Buka folder `tuangcerita/` dengan VS Code (gunakan ekstensi **Live Server**), atau
2. Jalankan server statis lewat terminal:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Cara Deploy
- **GitHub Pages:** Unggah isi folder `tuangcerita/` ke repositori GitHub, lalu aktifkan **Settings → Pages → Deploy from branch (`main` / root)**.
- **Netlify:** Seret folder `tuangcerita/` ke **Netlify Drop** atau hubungkan repositori GitHub tanpa perintah build (*Build command* dikosongkan, *Publish directory* `.`).
- **Vercel:** Impor repositori GitHub dengan *Framework Preset* `Other`, tanpa perintah build.

## Bagian yang Diganti untuk Klien Asli
1. `js/config.js` — nama kafe, alamat, nomor WhatsApp (`62...`), Instagram, email, cerita, tim barista, promo, acara, ulasan, FAQ, dan domain `siteUrl`.
2. `js/menu-data.js` — daftar item menu, deskripsi, harga Rupiah, label, dan penanda `featured: true` (6 item beranda).
3. `assets/img/` — ganti file foto `.jpg` dengan dokumentasi asli kafe sesuai nama file yang dirujuk di `js/config.js` dan `index.html` / `tentang.html` / `reservasi.html`.
4. `robots.txt`, `sitemap.xml`, dan blok JSON-LD di `index.html` — ganti `tuangcerita.example` dengan domain resmi.
