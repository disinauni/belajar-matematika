import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketigapuluh enam proyek belajar-matematika -- node kom.C36
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): koefisien binomial di dalam sebaran
 * binomial. Rezim PM + ST (satu-satunya ST di rantai ini),
 * risiko_lolos_prosedural ⚠, aktivitas memodelkan. Instrumen PRED-DIST /
 * SYM / PG. Prasyarat C22, C34, C15 [wajib]. PRED dilarang.
 *
 * Keputusan 2026-12-02: S06 (variabilitas sampel) dan S07 (sebaran
 * sebagai objek) DIJEMBATANI di paragraf #3; PRED-DIST dibangun baru.
 */
export const lessonC36 = {
  title: 'Koefisien Binomial di Dalam Sebaran Binomial',
  judulLatihan: 'Latihan: Dari Urutan ke Sebaran',

  peraga: {
    label: 'Peraga: Kumpulkan per Banyak Masuk',
    pemicu: 'Seorang pemain basket melempar 4 tembakan; tiap tembakan masuk (M) atau gagal (G). Dari 16 urutan yang mungkin, berapa yang tepat 2 masuk?',
    opsiTebakan: [2, 4, 6, 8],
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Seorang pemain basket melempar beberapa tembakan, dan kita bertanya berapa yang masuk.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Tiap tembakan masuk dengan peluang p, tak terpengaruh tembakan lain. "Tepat 2 masuk" bukan satu hasil. Ia adalah semua urutan dengan dua M dan dua G yang barusan berkumpul di lajur tengah: MMGG, MGMG, MGGM, GMMG, GMGM, GGMM — enam urutan. Cacah itu C(4, 2), dari C14 dan C16, dan ia sama dengan koefisien di C22.',
    'Setiap urutan itu berpeluang sama: p × p × (1 − p) × (1 − p), dikalikan dalam urutan apa pun. Jadi P(tepat 2 masuk) = 6 × p²(1 − p)². Secara umum, banyak urutan × peluang tiap urutan. Inilah alasan k = n/2 paling mungkin ketika p = ½: bukan karena "yang tengah lebih wajar", melainkan karena di sanalah C(n, k) paling besar.',
    'Satu hal baru: kalau kamu benar-benar menyuruh pemain itu menembak, satu rangkaian tembakan tidak memberi tahu apa-apa tentang peluangnya — bisa 0 masuk, bisa 4. Yang bisa diramalkan adalah pola dari BANYAK rangkaian: berapa bagian yang berakhir dengan 0 masuk, 1 masuk, dan seterusnya. Pola itu disebut sebaran, dan sebaran itulah objeknya — bukan satu hasil. Dua kali mengulang ratusan rangkaian tidak memberi batang yang persis sama (variabilitas), tapi bentuknya bertahan.',
  ] as const,

  description:
    'Tebak dulu berapa urutan yang tepat 2 masuk, lalu kumpulkan ke-16 urutan per banyak masuk. Setelah itu buka batang sebaran menjadi daftar urutannya, prediksi bentuk sebaran sebelum ratusan replikasi dijalankan, tulis rumusnya, lalu bedakan satu urutan dari semua urutan.',

  predN: 6,
  predP: 0.5,
  replikasi: 500,

  pgPrompt: 'Koin adil dilempar 6 kali. Berapa peluang tepat 3 angka?',
  pgOpsi: [
    { id: 'satu', teks: '(½)⁶ = 1/64 — peluang mendapat tiga angka dan tiga gambar', benar: false },
    { id: 'separuh', teks: '3/6 = ½ — tiga dari enam lemparan', benar: false },
    { id: 'rata', teks: '1/7 — ada tujuh kemungkinan banyak angka, 0 sampai 6', benar: false },
    { id: 'benar', teks: '20/64 — C(6,3) = 20 urutan, masing-masing berpeluang 1/64', benar: true },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    '1/64 adalah peluang SATU urutan, misalnya AAAGGG. "Tepat 3 angka" adalah 20 urutan sekaligus, jadi 20/64 — sekitar 31%. Opsi 1/7 mengulang kesalahan C33: tujuh banyak-angka adalah hasil yang sah, tapi tidak berpeluang sama. Dan "5 sukses dari 10" bukan satu hasil, melainkan C(10, 5) = 252 hasil. Seluruh cabang ini masuk ke rumus itu: C(n, k) adalah cacah (C14), simetri tinggi batangnya adalah C15, dan saat p = ½ tingginya adalah baris segitiga Pascal (C20).',
} as const
