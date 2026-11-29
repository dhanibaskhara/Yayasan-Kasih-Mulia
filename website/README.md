# Website Yayasan Kasih Mulia – Kedhaton Parahita

Website statis multi-halaman. Source berada di folder ini dan di-deploy ke GitHub Pages melalui GitHub Actions.

## Halaman
- `index.html` — Beranda
- `tentang.html` — Tentang Yayasan & Transparansi
- `program.html` — Program Rawatan
- `keluarga.html` — Informasi untuk Keluarga
- `adiksi.html` — Memahami Adiksi
- `edukasi.html` — Materi Edukasi
- `pelatihan.html` — Pelatihan Konselor
- `lowongan.html` — Lowongan Kerja
- `galeri.html` — Galeri Kegiatan
- `konsultasi.html` — Konsultasi & Kontak
- `donasi.html` — Informasi Donasi

## Teknologi
- HTML, CSS, JavaScript tanpa bundler/build step.
- Tailwind CSS dan Google Fonts melalui CDN.
- GSAP + ScrollTrigger untuk animasi kata pada heading beranda.
- Motion untuk entrance dan hover kartu.
- Lenis untuk smooth scrolling.
- `css/style.css` — design system dan responsive styling.
- `js/layout.js` — header/footer dan navigasi bersama.
- `js/site-motion.js` — progressive motion enhancement.

Library animasi dimuat dengan versi yang dikunci. Konten tetap dapat dibaca ketika animasi tidak tersedia atau pengunjung mengaktifkan reduced motion.

## Pemeriksaan sebelum publikasi
- Pastikan rekening, nama penerima, alamat, nomor telepon, dan email layanan masih aktif.
- Verifikasi klaim legalitas, akreditasi, kemitraan, sejarah, dan informasi layanan dengan dokumen resmi.
- Pastikan izin publikasi foto dan video tersedia.
- Form konsultasi saat ini membuka WhatsApp dengan pesan yang sudah diisi; website tidak menyimpan data konsultasi.
- Donasi saat ini menggunakan transfer manual; halaman belum terhubung ke payment gateway.
- Gambar dan logo masih merujuk pada media eksternal website lama; pindahkan ke aset lokal setelah file sumber dan izinnya tersedia.

## Preview dan deployment
Perubahan UI/UX dikerjakan di branch terpisah. Workflow GitHub Pages menerbitkan branch `main`; gabungkan perubahan setelah preview dan pemeriksaan selesai.
