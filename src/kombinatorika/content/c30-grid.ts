import type { TripelSimetri } from '../lib/simetri.js'

/**
 * Lesson ketigapuluh proyek belajar-matematika -- node kom.C30 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): jalur pada grid = memilih posisi langkah. Rezim PM,
 * risiko_lolos_prosedural ⚠, aktivitas menerjemahkan-representasi.
 * Instrumen MANIP / DRAG tuntas / COCOK / NUM. Prasyarat C14, C16, C18
 * [wajib].
 *
 * Keputusan 2026-12-02: mat.N23 (bidang koordinat & pasangan terurut)
 * DIJEMBATANI di paragraf #1 -- titik (x, y), x ke kanan, y ke atas,
 * dan setiap langkah menambah satu pada salah satu koordinat. Korpus:
 * node ini tempat C16, C20, dan mat.N23 bertemu, "bahwa ketiganya benda
 * yang sama adalah isi node".
 */
export const lessonC30 = {
  title: 'Jalur pada Grid: Memilih di Mana Melangkah ke Kanan',
  judulLatihan: 'Latihan: Satu Jalur, Satu Kata',

  peraga: {
    label: 'Peraga: Jalur dan Katanya',
    pemicu: 'Di grid jalan kota, kamu berangkat dari (0, 0) ke (4, 3) dan hanya boleh melangkah ke Kanan (K) atau ke Atas (A). Ada berapa jalur?',
    opsiTebakan: [12, 20, 35, 49],
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Sebuah grid jalan kota, dan kamu hanya boleh berjalan ke kanan atau ke atas.',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Titik-titik pertemuan di grid dinamai dengan pasangan bilangan (x, y) — x berapa blok ke kanan dari pojok kiri bawah, y berapa blok ke atas. Urutannya penting: (3, 2) dan (2, 3) adalah dua titik berbeda. Melangkah ke Kanan menambah x satu; melangkah ke Atas menambah y satu.',
    'Menjejaki jalur satu per satu cepat membosankan — dan untuk grid 6 × 6 terasa mustahil. Tapi lihat apa yang tertulis saat kamu menggambar tadi: setiap langkah adalah satu huruf, K atau A. Setiap jalur ke (4, 3) menghasilkan kata dengan tepat 4 huruf K dan 3 huruf A, karena kamu harus maju 4 ke kanan dan 3 ke atas. Dan setiap kata seperti itu bisa digambar balik menjadi tepat satu jalur. Itu pemasangan (C18) — antara jalur dan kata dengan huruf kembar (C16).',
    'Jadi cacah jalur = cacah kata = memilih 4 posisi dari 7 untuk huruf K: C(7, 4) = 35. Di peraga di bawah, nyalakan "tulis cacah jalur ke tiap titik" dan lihat angka yang muncul — segitiga Pascal (C20), berbaring miring di atas grid. Setiap titik dicapai dari kiri atau dari bawahnya, persis rekurensi Pascal.',
  ] as const,

  description:
    'Tebak dulu di peraga dan gambar satu jalur sendiri, lalu baca kata jalur-jalur lain. Setelah itu terjemahkan sebuah kata menjadi gambar, uji tuntas pemasangannya, cocokkan titik dengan kata dan entri Pascal, lalu hitung grid yang terlalu besar untuk dijejaki.',

  m: 4,
  n: 3,
  kataManip: 'KAKKAAK',

  tripel: [
    { id: 'p13', notasiA: 'jalur dari (0,0) ke (1, 3)', notasiB: 'kata dengan 1 K dan 3 A', verbal: 'baris 4, entri ke-1: C(4,1) = 4' },
    { id: 'p22', notasiA: 'jalur dari (0,0) ke (2, 2)', notasiB: 'kata dengan 2 K dan 2 A', verbal: 'baris 4, entri ke-2: C(4,2) = 6' },
    { id: 'p23', notasiA: 'jalur dari (0,0) ke (2, 3)', notasiB: 'kata dengan 2 K dan 3 A', verbal: 'baris 5, entri ke-2: C(5,2) = 10' },
    { id: 'p32', notasiA: 'jalur dari (0,0) ke (3, 2)', notasiB: 'kata dengan 3 K dan 2 A', verbal: 'baris 5, entri ke-3: C(5,3) = 10' },
  ] as const satisfies readonly TripelSimetri[],

  numPrompt: 'Grid 6 × 6: dari (0, 0) ke (6, 6), hanya ke kanan atau ke atas. Ada berapa jalur?',
  numTarget: 924,
  umpanBalikNum: (x: number): string | null =>
    x === 4096
      ? 'Itu 2¹²: kata K/A sepanjang 12 tanpa batas. Kata KKKKKKKKKKKK keluar dari grid — harus tepat 6 K dan 6 A.'
      : x === 36 || x === 49
        ? 'Itu banyaknya kotak/titik, bukan jalur.'
        : x === 479001600
          ? 'Itu 12!: semua huruf dianggap berbeda. Keenam K kembar, keenam A kembar.'
          : null,

  explanation:
    'C(12, 6) = 924 jalur — tanpa menjejaki satu pun. Tiga benda yang tampak berbeda ternyata satu: jalur di bidang koordinat, kata dengan huruf kembar, dan entri segitiga Pascal. Dan karena ini pemasangan, bukan rumus, ia bisa dibawa ke soal yang lebih sulit: kalau satu titik grid ditutup, rumusnya tidak berubah — yang berubah adalah strateginya (C28): hitung jalur yang MELEWATI titik itu (ke titik itu × dari titik itu) lalu kurangkan dari semua jalur. Satu hal yang tidak boleh dibawa: kalau jalur boleh mundur, kata tidak lagi berisi tepat m K dan n A, dan seluruh pemasangan runtuh.',
} as const
