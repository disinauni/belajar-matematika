import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketigapuluh empat proyek belajar-matematika -- node kom.C34
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): peluang sebagai rasio dua cacah. Rezim
 * PS, risiko_lolos_prosedural ⚠ ("rumus paling pendek dan risiko paling
 * tinggi di segmen ini; NUM sepenuhnya buta terhadap kesalahannya").
 * Instrumen NUM / STRUK / PG. Prasyarat C33, C14, C08 [wajib].
 *
 * Keputusan 2026-12-02: S03 sudah dijembatani di C33, diulang satu
 * kalimat di paragraf #1. mat.N11 [memperkuat] tidak dibutuhkan.
 */
export const lessonC34 = {
  title: 'Peluang sebagai Rasio Dua Cacah',
  judulLatihan: 'Latihan: Dua Himpunan, Satu Daftar',

  peraga: {
    label: 'Peraga: Saring dari Daftar yang Sama',
    pemicu: 'Dari 5 siswa — Ana, Bela, Cici (putri), Dodi, Eko (putra) — dipilih 2 secara acak. Berapa peluang keduanya putri?',
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Dua dari lima siswa dipilih secara acak untuk mewakili kelas.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'C33 memberi syaratnya: kalau ruang sampel berpeluang sama, peluang sebuah kejadian = banyak hasil yang memenuhi ÷ banyak semua hasil. Rumus ini sangat pendek — dan justru karena pendek, ia paling sering salah tanpa ketahuan. Sebab hasilnya hampir selalu bilangan antara 0 dan 1 yang tampak wajar, entah cacahnya benar atau tidak.',
    'Penyebutnya: banyak cara memilih 2 dari 5 (C14), yaitu kesepuluh kartu tadi. Pembilangnya: banyak cara memilih 2 dari 3 putri. Yang barusan terjadi adalah hal paling penting dari rumus ini: pembilang bukan daftar baru. Ia adalah daftar penyebut yang SAMA, disaring — ketiga kartunya tadi meluncur keluar dari kesepuluh kartu itu sendiri. Peraga di bawah melakukan hal yang sama untuk kejadian lain.',
    'Kebiasaan yang mencegah hampir semua kesalahan: sebelum menulis angka, NAMAI kedua himpunannya. "Banyak pasangan tak berurut yang keduanya putri, dibagi banyak semua pasangan tak berurut." Kalau dua nama itu berbeda jenis benda di luar syaratnya, rasionya rusak — walau setiap angkanya benar.',
  ] as const,

  description:
    'Tebak dulu peluangnya, lalu saring kesepuluh pasangan menjadi kejadiannya. Setelah itu namai pembilang dan penyebut sebagai dua himpunan, hitung sebuah peluang sebagai pecahan, lalu periksa pekerjaan orang lain.',

  syaratStruk: 'dua-putri' as const,

  numPrompt: 'Kartu bernomor 1 sampai 7 diambil 3 sekaligus secara acak. Berapa peluang ketiganya bernomor ganjil? (tulis sebagai pecahan)',
  numTarget: [4, 35] as const,
  umpanBalikNum: (p: number, q: number): string | null =>
    q === 210
      ? `Penyebut 210 = 7 × 6 × 5 mencacah URUTAN pengambilan, sedangkan pembilang ${p} mencacah kelompok. Dua jenis benda — pilih satu, lalu pakai di keduanya.`
      : q === 35 && p === 24
        ? 'Pembilang 24 = 4 × 3 × 2 mencacah urutan, penyebut 35 = C(7,3) mencacah kelompok. Dua jenis benda.'
        : p === 4 && q === 7
          ? 'Itu peluang SATU kartu ganjil. Yang diambil tiga sekaligus.'
          : null,

  pgPrompt: 'Soal: dari 5 siswa (3 putri, 2 putra) dipilih 2. Peluang keduanya putri? Empat siswa menjawab. Jawaban siapa yang sah?',
  pgOpsi: [
    { id: 'a', teks: 'Wati: 6/10 — ada 3 × 2 = 6 cara memilih dua putri, dari C(5,2) = 10 pasangan', benar: false },
    { id: 'b', teks: 'Yudi: 3/20 — ada C(3,2) = 3 pasangan putri, dari 5 × 4 = 20 urutan', benar: false },
    { id: 'c', teks: 'Sari: 6/20 — ada 3 × 2 = 6 urutan putri-putri, dari 5 × 4 = 20 urutan', benar: true },
    { id: 'd', teks: 'Tono: 2/5 — dua kursi, lima siswa', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Sari menulis 6/20, bukan 3/10 — dan itu sah, karena 6 dan 20 sama-sama mencacah URUTAN. Wati dan Yudi masing-masing punya dua cacah yang benar (6 urutan dan 10 pasangan; 3 pasangan dan 20 urutan), tapi rasionya tidak bermakna: hasilnya 0,6 dan 0,15, dua bilangan yang tampak masuk akal dan sama-sama salah. Untuk kartu: C(4,3)/C(7,3) = 4/35, atau 24/210 dengan urutan di kedua tempat. Itulah sebabnya jawaban angka saja tidak cukup: angka yang benar tidak menunjukkan apakah pembilang dan penyebut mencacah benda yang sama. Itu tugas C35.',
} as const
