---
trigger: always_on
---

# Aturan Desain & Teknis — Cinetix

Sumber gaya visual: @DESIGN.md (referensi Netflix). Baca DESIGN.md sebelum
membuat atau mengubah UI apa pun. Jika aturan ini berbeda dengan DESIGN.md,
ikuti aturan ini.

## Identitas
- Nama situs: Cinetix (informasi film yang sedang dan akan tayang di bioskop).
- Jangan memakai logo, nama, atau aset merek Netflix. Logo Cinetix cukup
  teks "CINETIX" tebal berwarna merah #e50914.
- Semua teks antarmuka dalam bahasa Indonesia.

## Stack
- React + Vite (JavaScript/JSX), React Router (react-router-dom), Tailwind CSS v4.
- Tanpa library UI lain (MUI, Bootstrap, daisyUI, framer-motion, dll.).
- Tanpa TypeScript.

## Token visual (dari DESIGN.md)
- Latar halaman: #000000. Dilarang latar terang atau abu-abu.
- Teks utama #ffffff, teks sekunder #b3b3b3, placeholder #808080,
  border #5a5a5a, permukaan #2d2d2d.
- Aksen TUNGGAL: merah #e50914, hanya untuk logo, CTA utama, dan indikator
  aktif. Dilarang aksen berwarna jenuh lain.
- Kartu fitur: background linear-gradient(149deg, #192247, #210e17), radius 16px.
- Tombol dan input: radius 4px, tombol berisi solid (tanpa outline).
- Dilarang box-shadow. Kedalaman dibuat dengan gradient dan lapisan gelap.
- Font tunggal: Netflix Sans tidak tersedia, pakai Inter (bobot 400/500/700/900).
- Lebar maksimum konten 1280px, jarak antar section 48px, padding kartu 24px.

## Aturan teknis
- Komponen di src/components/, halaman di src/pages/, data di src/data/.
- Class Tailwind tidak boleh dibuat dinamis dari string (mis. `bg-${warna}`).
- Gunakan elemen semantik dan atribut aksesibilitas (alt, aria-label,
  aria-current pada link aktif, focus-visible ring).
- Tidak ada console.log, import, atau variabel yang tidak terpakai.
- Jangan mengubah package.json secara manual; paket baru hanya lewat
  perintah npm yang diminta persetujuan.

## Media (poster dan trailer)
- Poster dan backdrop film berasal dari TMDB (https://image.tmdb.org/t/p/).
  Poster: ukuran w500; backdrop: ukuran w1280. Jika poster_path kosong,
  tampilkan placeholder bg-feature-card dengan judul film.
- Trailer ditampilkan lewat iframe YouTube dengan domain
  youtube-nocookie.com, di dalam modal. Iframe hanya dirender saat modal
  terbuka, supaya video berhenti saat ditutup.
- API key hanya dibaca dari import.meta.env.VITE_TMDB_API_KEY. Dilarang
  menulis API key langsung di kode.
- Wajib mencantumkan atribusi TMDB di Footer dan halaman Tentang:
  "Produk ini menggunakan API TMDB tetapi tidak didukung atau disertifikasi oleh TMDB."
- Gaya gambar mengikuti DESIGN.md: poster vertikal bersih tanpa bingkai,
  backdrop redup dengan gradient menuju hitam, tanpa box-shadow.
