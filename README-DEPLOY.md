# Villa Kirana Pacet - Website Statis

Status: DEMO, belum dipublikasikan. Tunggu persetujuan pemilik sebelum deploy.

## Struktur
- index.html (Beranda), tentang.html, fasilitas.html, galeri.html, video.html, lokasi.html
- css/style.css, js/main.js
- assets/img (foto, logo, thumbnail video, og-image)

## Deploy ke GitHub Pages
1. Upload seluruh isi folder ini ke root repository (bukan folder induk).
2. Settings > Pages > Deploy from branch > main / root.
3. Setelah domain final ada, ganti alamat di og:image/og:url dan tambahkan canonical.

## Catatan
- Semua path relatif, tanpa backend dan database.
- Font dimuat dari Google Fonts (Cormorant Garamond, Outfit), dengan fallback serif/sans.
- Pemutar YouTube hanya dimuat saat pengunjung menekan play (youtube-nocookie).
