<div align="center">

  <img src="public/favicon.svg" width="64" height="64" alt="Belajar Matematika Logo" />

  <h1>Belajar Matematika</h1>

  <p>Platform belajar matematika gratis, interaktif, dan bilingual, mulai dari nol prasyarat.</p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
  [![Version](https://img.shields.io/badge/version-v0.1.0--beta.1-orange)](./CHANGELOG.md)
  [![CI](https://github.com/disinauni/belajar-matematika/actions/workflows/ci.yml/badge.svg)](https://github.com/disinauni/belajar-matematika/actions/workflows/ci.yml)
  [![Deploy](https://img.shields.io/badge/Live-belajar--matematika.disinauni.my.id-black?logo=vercel)](https://belajar-matematika.disinauni.my.id)
  [![Astro](https://img.shields.io/badge/Astro-v7-FF5D01?logo=astro&logoColor=white)](https://astro.build)
  [![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
  [![Tests](https://img.shields.io/badge/unit%20tests-694%20passing-brightgreen?logo=vitest)](./src/__tests__)
  [![E2E](https://img.shields.io/badge/e2e-17%20passing-brightgreen?logo=playwright)](./src/__tests__/e2e)
  [![KaTeX](https://img.shields.io/badge/KaTeX-math-329894)](https://katex.org)

</div>

---

## Tentang Project

**Belajar Matematika** adalah jalur belajar mandiri yang dimulai dari **nol prasyarat**: tidak perlu tahu apa pun sebelumnya, dan tidak ada syarat usia atau jenjang sekolah. Situs ini sengaja **bukan** pendamping kurikulum sekolah mana pun; urutan materinya mengikuti graf prasyarat konsep hasil riset kurikulum, sehingga setiap pelajaran hanya memakai apa yang sudah dibangun di pelajaran sebelumnya.

Rilis pertama berisi **satu rantai vertikal utuh: kombinatorika**, dari mendaftar satu per satu (C01) sampai C(n, 2) sebagai penutup lingkaran (C40). Setiap pelajaran dibangun dan diuji dulu di [riset-prototype](https://github.com/disinauni/riset-prototype) sebelum dibawa ke sini, satu unit per rilis.

Beda dari keluarga `belajar-*` lain, situs ini tidak menjalankan kode. Latihannya berupa **peraga interaktif**: menyusun daftar, menumbuhkan pohon pilihan, menggeser saklar, memangkas cabang, mengelompokkan bilangan ke diagram Venn. Jawaban diperiksa lewat strukturnya, bukan cuma angka akhirnya, dan semuanya berjalan 100% di browser.

Bagian dari [ekosistem disinauni](https://disinauni.my.id) bersama [Belajar C++](https://github.com/disinauni/belajar-cpp), [Belajar Python](https://github.com/disinauni/belajar-python), [Belajar SQL](https://github.com/disinauni/belajar-sql), [Belajar Golang](https://github.com/disinauni/belajar-golang), [Belajar Rust](https://github.com/disinauni/belajar-rust), [Belajar Fisika](https://github.com/disinauni/belajar-fisika), [Belajar Logika](https://github.com/disinauni/belajar-logika), dan [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma).

---

## Fitur

- **Tebak dulu, baru coba**: di C01–C40 (Unit 1 sampai Unit 5) peraga dibuka sebagai panggung. Pelajar menebak sebuah angka, kontrolnya baru terbuka sesudah itu, lalu hasilnya dibandingkan dengan tebakannya
- **Peraga interaktif**: daftar terurut dengan penanda lubang, pohon pilihan yang tumbuh mengikuti pilihanmu, saklar dengan/tanpa pengembalian, batang komplemen, pemangkasan cabang terlarang
- **Pemeriksaan yang jujur**: umpan balik hanya melaporkan *berapa* yang kurang, bukan *yang mana*, supaya verifikasi tetap milikmu; setiap pelajaran menyebut batas klaimnya sendiri
- **Bilingual**: seluruh pelajaran tersedia dalam Bahasa Indonesia dan English, dijaga oleh tipe `Terjemahan<T>` sehingga angka jawaban tidak bisa berubah diam-diam saat menerjemahkan
- **Gratis**: tanpa akun, tanpa iklan; progres tersimpan di browser (localStorage)
- **Mobile-friendly**: diaudit di layar 390 px, mode terang dan gelap
- **Dark mode**, **progress tracking**, dan lencana per unit

---

## Kurikulum

| Unit | Topik | Node | Lessons | Status |
|------|-------|------|:-------:|--------|
| 1 | Mencacah Dasar | C01–C08 | 8 | ✅ Tersedia |
| 2 | Susunan & Faktorial | C09–C16 | 8 | ✅ Tersedia |
| 3 | Kombinasi & Binomial | C17–C24 | 8 | ✅ Tersedia |
| 4 | Strategi Mencacah | C25–C32 | 8 | ✅ Tersedia |
| 5 | Mencacah untuk Peluang | C33–C40 | 8 | ✅ Tersedia |

**40 lessons tersedia** (Unit 1–5, rantai kombinatorika lengkap) · ~15-20 jam belajar

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | [Astro v7](https://astro.build) + React islands |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Notasi matematika | [KaTeX](https://katex.org) |
| Konten | MDX bilingual (frontmatter + satu island lesson per halaman) |
| Unit Testing | Vitest + jsdom |
| E2E Testing | Playwright |
| Deployment | Vercel (static) |

---

## Memulai Development

### Prerequisites

- Node.js 22+

### Instalasi

```bash
git clone https://github.com/disinauni/belajar-matematika.git
cd belajar-matematika
npm install
npm run dev
```

Buka **http://localhost:4321** di browser.

### Scripts

```bash
npm run dev        # Development server (localhost:4321)
npm run build      # Production build (static)
npm run preview    # Preview production build
npm run typecheck  # TypeScript type checking
npm test           # Unit tests (vitest)
npm run test:e2e   # E2E tests (playwright) — auto-start dev server (lokal) / preview build (CI)
```

---

## Struktur Project

```
belajar-matematika/
├── public/
│   ├── images/               # Ilustrasi SVG (pohon pilihan di beranda)
│   ├── favicon.svg
│   ├── og-default.svg
│   └── og-default.png        # Versi PNG untuk social preview
├── src/
│   ├── __tests__/
│   │   ├── kombinatorika/    # Unit tests logika peraga (dibawa dari riset-prototype)
│   │   ├── lib/              # Unit tests — progress, i18n
│   │   └── e2e/              # E2E smoke tests (Playwright)
│   ├── kombinatorika/        # Rantai kombinatorika, satu sumber dengan riset-prototype
│   │   ├── lib/              # Logika headless: kombinasi, pohon, himpunan, komplemen, dst
│   │   ├── components/       # Komponen React peraga & latihan
│   │   ├── content/          # Teks lesson Indonesia (sumber kebenaran) + en/ (terjemahan)
│   │   └── lessons/          # LessonC01..C40: island yang dipasang di halaman MDX
│   ├── content/
│   │   ├── lessons-id/       # Halaman lesson Bahasa Indonesia (MDX: frontmatter + island)
│   │   └── lessons-en/       # Halaman lesson English
│   ├── components/           # Layout, navigasi, toggle tema & bahasa
│   ├── layouts/              # BaseLayout, PageLayout, LessonLayout
│   ├── lib/                  # i18n, progress, curriculum
│   ├── pages/[lang]/         # /id/* dan /en/* — beranda, kurikulum, lesson, progres, tentang
│   ├── styles/               # global.css
│   └── types/
├── vitest.config.ts
├── playwright.config.ts
└── tailwind.config.ts
```

### Menambah lesson

Lesson **tidak ditulis langsung di sini**. Alurnya:

1. Bangun dan uji lesson di [riset-prototype](https://github.com/disinauni/riset-prototype) (`peraga-daftar-diskret/`), termasuk terjemahan `src/content/en/` yang wajib `satisfies Terjemahan<typeof lessonCNN>`.
2. Salin berkas `lib/`, `components/`, `content/` (beserta `en/`), dan `LessonCNN.tsx` ke `src/kombinatorika/`, dengan struktur folder yang sama.
3. Tambah dua halaman MDX (`lessons-id/` dan `lessons-en/`) berisi frontmatter dan satu baris island:

```mdx
---
title: "Judul dari lessonCNN.title"
unit: 2
lesson: 9
description: "Deskripsi singkat"
objectives:
  - "Tujuan pembelajaran"
estimatedTime: 25
node: "kom.C09"
---

import { LessonC09 } from '@/kombinatorika/lessons/LessonC09'

<LessonC09 client:load lang="id" />
```

4. Daftarkan lesson di `src/lib/curriculum.ts` dan buka unitnya (`isAvailable: true`).

---

## Deployment

Live di **[belajar-matematika.disinauni.my.id](https://belajar-matematika.disinauni.my.id)**. Setiap push ke `main` akan trigger deployment otomatis via Vercel.

Project ini fully static (tidak ada server/SSR, semua pemeriksaan latihan berjalan client-side), dan tidak ada environment variable atau secret yang perlu diset. `vercel.json` sudah menyiapkan cache immutable untuk aset build dan security headers (CSP, X-Frame-Options, dll).

---

## Lisensi

Dirilis di bawah [MIT License](./LICENSE). Bebas digunakan, dimodifikasi, dan didistribusikan.

---

<div align="center">
  <sub>Dibuat dengan ❤️ untuk pelajar Indonesia &middot; <a href="https://belajar-matematika.disinauni.my.id">belajar-matematika.disinauni.my.id</a> &middot; bagian dari <a href="https://disinauni.my.id">disinauni</a></sub>
</div>
