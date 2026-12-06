import type { TripelSimetri } from '../lib/simetri.js'

/**
 * Lesson keempatpuluh proyek belajar-matematika -- node kom.C40 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), node penutup lingkaran: C(n,2) sebagai satu objek yang
 * empat jalan temukan. Rezim PM, aktivitas menafsirkan, arketipe SP + PB.
 * Instrumen COCOK / DRAG tuntas / MANIP / NUM. Prasyarat C14, C15, C18
 * [wajib]; C22 [memperkuat]; geo.G07 [luar/wajib]; geo.G01 [luar/memperkuat].
 *
 * geo.G07 (diagonal segi-n) dijembatani di paragraf #3: diagonal = semua
 * ruas dikurangi n sisi. Korpus: rantai geometri tiba di bilangan yang
 * sama tanpa tahu ia sedang mencacah.
 */
export const lessonC40 = {
  title: 'C(n, 2): Satu Bilangan, Empat Jalan',
  judulLatihan: 'Latihan: Benda yang Sama',

  peraga: {
    label: 'Peraga: Buka Panel Satu per Satu',
    pemicu: 'Ada 5 titik, dan setiap dua titik dihubungkan sebuah ruas. Ada berapa ruas?',
    opsiTebakan: [5, 10, 20, 25],
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Lesson terakhir ini dimulai dari empat soal yang datang dari empat bab yang berbeda.',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Kalau 10 orang saling berjabat tangan sekali, ada berapa jabat tangan? Kalau 10 titik dihubungkan semuanya, ada berapa ruas? Berapa bilangan ketiga di baris 10 segitiga Pascal? Berapa koefisien x² pada (1 + x)¹⁰? Empat soal, dari empat bab yang berbeda — dan keempatnya 45, persis seperti keempat panel tadi yang semuanya sama. Lesson terakhir ini menanyakan mengapa.',
    'Jawabannya: keempatnya menghitung benda yang sama. Satu jabat tangan adalah satu pasangan orang; satu ruas adalah satu pasangan titik (C14). Entri C(n, 2) di segitiga Pascal adalah cacah himpunan bagian berukuran 2 (C20, C38). Koefisien x² di (1 + x)ⁿ adalah cacah cara memilih 2 kurung yang menyumbang x (C22). Setiap kali, yang dipilih adalah 2 dari n, tanpa urutan. n(n − 1)/2 dan C(n, 2) bukan dua rumus; yang pertama adalah cara menghitung yang kedua (C15, C18).',
    'Geometri sudah menemukan bilangan ini sendiri. Rumus banyak diagonal segi-n, n(n − 3)/2, biasa dihafal sebagai fakta geometri: dari setiap titik ada n − 3 diagonal (bukan ke dirinya sendiri, bukan ke dua tetangganya), dan setiap diagonal terhitung dua kali. Tapi diagonal hanyalah ruas penghubung yang bukan sisi: C(n, 2) − n. Dua jalan yang tiba di bilangan yang sama tanpa saling tahu — itu bukan kebetulan, itu tanda bahwa keduanya sedang mencacah benda yang sama.',
  ] as const,

  description:
    'Tebak dulu banyak ruas, lalu buka panel lain satu per satu dan geser n untuk melihat keempatnya berubah bersama. Setelah itu cocokkan situasi dengan bentuknya, uji apakah keempatnya selalu sama, cari n yang memberi 45, lalu hitung diagonal segi-n yang terlalu besar untuk digambar.',

  tripel: [
    { id: '15', notasiA: 'jabat tangan di antara 6 orang', notasiB: 'koefisien x² pada (1 + x)⁶', verbal: '15' },
    { id: '10', notasiA: 'ruas yang menghubungkan 5 titik', notasiB: 'C(5, 2) di baris 5 segitiga Pascal', verbal: '10' },
    { id: '28', notasiA: 'pertandingan 8 tim, tiap dua tim bertemu sekali', notasiB: '8 · 7 / 2', verbal: '28' },
    { id: '9', notasiA: 'diagonal segienam', notasiB: 'C(6, 2) − 6', verbal: '9' },
    { id: '21', notasiA: 'himpunan bagian berukuran 2 dari 7 benda', notasiB: 'C(7, 5)', verbal: '21' },
  ] as const satisfies readonly TripelSimetri[],

  targetManip: 45,

  // Segi-20: di luar jangkauan penggeser peraga (n ≤ 12), supaya jawabannya
  // tidak bisa dibaca dari panel 1.
  numPrompt: 'Ada berapa diagonal pada segi-20?',
  numTarget: 170,
  umpanBalikNum: (x: number): string | null =>
    x === 190
      ? 'Itu SEMUA ruas antara 20 titik, C(20, 2) — termasuk 20 sisi. Diagonal adalah sisanya.'
      : x === 340
        ? 'Itu 20 · 17: setiap diagonal terhitung dua kali, sekali dari tiap ujungnya.'
        : x === 17
          ? 'Itu diagonal dari SATU titik. Ada 20 titik.'
          : x === 210
            ? 'Itu C(20, 2) + 20. Sisi dikurangkan, bukan ditambahkan.'
            : null,

  explanation:
    '170 = C(20, 2) − 20 = 190 − 20. Lewat jalan geometri: 20 · 17 / 2 = 170 — dari tiap titik 17 diagonal, setiap diagonal terhitung dua kali. Dua cara, satu jawaban, karena keduanya mencacah ruas. Ini lesson terakhir rantai kombinatorika, dan isinya kembali ke awal: mendaftar, mengenali pengulangan, membagi dengan banyak urutan. Rumus yang kamu bawa pulang sebaiknya bukan n(n − 1)/2, melainkan pertanyaan di baliknya — "benda apa yang sedang kuhitung, dan apakah ini benda yang sama dengan yang lain?"',
} as const
