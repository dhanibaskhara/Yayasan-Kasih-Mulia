# Website Yayasan Kasih Mulia

Repository untuk pengembangan website Yayasan Kasih Mulia – Kedhaton Parahita.

## Website
- Website acuan: https://www.yayasankasihmulia.org/
- Preview GitHub Pages: https://dhanibaskhara.github.io/Yayasan-Kasih-Mulia/

## Struktur
- `website/` — halaman publik dan aset website.
- `docs/CONTENT-RECAP.md` — inventaris konten dan temuan audit.
- `docs/SITEMAP.md` — struktur navigasi dan rekomendasi SEO.
- `REDIRECTS.md` — catatan redirect untuk hosting/domain.

## Pengembangan
Website menggunakan HTML, CSS, dan JavaScript tanpa proses build. Deployment GitHub Pages berjalan otomatis melalui GitHub Actions saat ada perubahan pada branch `main`.

## Deploy ke Exabytes

Unggah **isi** folder `website/` ke document root domain di Exabytes (biasanya `public_html/` di cPanel). Pastikan `index.html`, `assets/`, `css/`, dan `js/` berada langsung di document root. Halaman statis ini dapat disajikan langsung.

Canonical, Open Graph, sitemap, dan robots.txt memakai `https://www.yayasankasihmulia.org/` untuk produksi. Jika domain produksi berbeda, ganti URL tersebut di metadata dan sitemap. Gunakan [daftar redirect](REDIRECTS.md) untuk meneruskan URL WordPress lama yang berubah.

## Catatan publikasi
Verifikasi informasi legalitas, rekening donasi, alamat, nomor layanan, serta klaim kemitraan sebelum dipromosikan sebagai informasi resmi.
