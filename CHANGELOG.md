# Changelog

Semua perubahan penting pada proyek belajar-matematika dicatat di file ini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
- Kerangka situs keluarga `belajar-*` (Astro v7, React islands, TypeScript strict, Tailwind v4, i18n `/id/` + `/en/`, mode gelap, progres di localStorage), diadaptasi dari belajar-sql tanpa bagian khusus SQL (playground, glosarium, sql.js).
- **Unit 1 — Mencacah Dasar** (C01–C08 rantai kombinatorika, 8 lesson × ID/EN): mencacah sistematis, diagram pohon, aturan perkalian, aturan penjumlahan, struktur soal (kali atau tambah), dengan/tanpa pengembalian, batasan, dan komplemen. Logika, komponen peraga, dan teks dibawa dari riset-prototype (PR #64, #66) dengan struktur folder yang sama di `src/kombinatorika/`.
- Unit 2–5 (C09–C40) tercantum di kurikulum sebagai "Segera Hadir", tanpa tautan ke halaman yang belum ada.
- Lencana unit diturunkan dari kurikulum (hanya unit yang sudah dibuka), bukan dari daftar jumlah lesson yang disinkronkan manual.
- Branding sendiri: favicon dan og-image ungu dengan ikon pohon pilihan (satu akar, tiga daun), ilustrasi beranda pohon 2 × 3 = 6.
- `KaTeX` untuk notasi matematika; aturan CSS global `overflow-wrap: break-word` dan gulir horizontal untuk rumus display yang lebar (temuan audit layar HP).
- CI (typecheck, unit test, build, e2e) dan `vercel.json` dengan security headers.
- Live di [belajar-matematika.disinauni.my.id](https://belajar-matematika.disinauni.my.id): `homepage` di `package.json`, badge Deploy, dan section Deployment README sekarang menunjuk ke domain itu.

### Fixed
- Judul tab beranda versi Indonesia tergandakan ("Belajar Matematika | Belajar Matematika") karena layout selalu menambahkan nama situs di belakang judul halaman, padahal judul beranda sudah berupa nama situs itu sendiri. Nama situs sekarang hanya ditambahkan bila belum ada di judul.
