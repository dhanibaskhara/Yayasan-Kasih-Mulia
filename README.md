# Website Yayasan Kasih Mulia

Website statis HTML, CSS, dan JavaScript. Domain produksi: https://www.yayasankasihmulia.org/.

## Upload ke Exabytes (cPanel)
1. Download ZIP branch main dan extract di komputer.
2. Backup website lama, termasuk .htaccess, di luar document root.
3. Upload seluruh file .html, robots.txt, sitemap.xml, serta folder assets/, css/, js/ langsung ke document root domain (biasanya public_html). Jangan upload folder pembungkus ZIP, .github/, docs/, atau file Markdown.
4. Pastikan index.html berada langsung di document root dan tidak tertimpa index.php atau aturan redirect lama. Periksa konfigurasi .htaccess dan DNS tanpa mengubah MX email.
5. Uji homepage, halaman internal, gambar, dan HTTPS.

Tidak perlu Node.js, database, atau proses build untuk halaman statis. GitHub Pages tetap tersedia sebagai preview melalui workflow yang memublikasikan file publik saja. Metadata canonical dan sitemap memakai domain produksi.

Dokumentasi: docs/ dan REDIRECTS.md. Verifikasi informasi legalitas, rekening donasi, alamat, nomor layanan, dan klaim kemitraan sebelum publikasi.
