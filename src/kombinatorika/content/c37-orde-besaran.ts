import type { ButirEst } from '../components/LedakanExercise.js'
import { CACAH } from '../lib/garis-log.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketigapuluh tujuh proyek belajar-matematika -- node kom.C37
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): cacah yang terlalu besar untuk didaftar
 * -- orde besaran. Rezim PM, aktivitas mengestimasi (TUGAS UTAMA, seperti
 * C32), arketipe PE + AK. Instrumen EST / PG / NUM. Prasyarat C31, C11
 * [wajib].
 *
 * Keputusan 2026-12-02: X8 (pangkat) sudah dijembatani di C31; diulang
 * singkat di paragraf #2. mat.N09 [memperkuat] tidak dibutuhkan.
 */
const log = (id: string) => CACAH.find((c) => c.id === id)!.log10

export const lessonC37 = {
  title: 'Orde Besaran: Jawaban yang Tepat untuk Pertanyaan yang Tepat',
  judulLatihan: 'Latihan: Seberapa Besar, Bukan Berapa Persis',

  peraga: {
    label: 'Peraga: Letakkan 20!',
    pemicu: 'Ada 20! cara mengurutkan 20 kota. Di garis bilangan berpenanda ini, di mana letak 20!?',
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Bilangan raksasa sulit dirasakan besarnya hanya dari angka-angkanya.',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Sebuah dek 52 kartu dikocok. Ada berapa urutan yang mungkin? 52!, yaitu 80.658.175.170.943.878.571.660.636.856.403.766.975.289.505.440.883.277.824.000.000.000.000. Bilangan itu benar, dan hampir tidak berguna: tidak ada yang bisa merasakan besarnya dengan membaca angka-angkanya. "Sekitar 8 × 10⁶⁷" justru memberi tahu lebih banyak: kira-kira delapan diikuti 67 angka nol.',
    'Ingat dari C31: 10ᵏ adalah 1 diikuti k angka nol, jadi pangkatnya mengukur PANJANG bilangan. Garis bilangan tadi memakai pangkat itu sebagai jarak, dan karena itulah atom dalam sebutir garam dan 20! bisa muat di satu garis. Orde besaran sebuah bilangan adalah pangkat 10 terbesar yang tidak melebihinya. Untuk membandingkan dua bilangan raksasa, bandingkan ordenya, bukan banyak angka yang kebetulan tertulis — "2⁶⁴" tampak lebih kecil dari "20!" di kertas, padahal ia lebih besar.',
    'Estimasi bukan "hitung dulu lalu bulatkan". Ia jawaban tersendiri untuk pertanyaan "seberapa besar?", dan ia berguna justru SEBELUM menghitung: kalau perhitungan eksakmu kelak jatuh jauh dari ordenya, salah satunya keliru. Di garis bilangan tadi, pilih cacah lain dan lihat di mana ia mendarat.',
  ] as const,

  description:
    'Tebak dulu di mana 20! jatuh, lalu letakkan di garis bilangan logaritmik berpenanda dan coba cacah lain. Setelah itu perkirakan berapa angka nolnya, bedakan banyak angka dari pangkat, lalu periksa hitungan eksak terhadap estimasimu.',

  butirEst: [
    { prompt: 'Cara mengocok 52 kartu: 52!. Kira-kira 10 pangkat berapa? (Petunjuk: 52 faktor, separuhnya lebih dari 26.)', log10: log('f52') },
    { prompt: 'Tangan poker: memilih 5 kartu dari 52, C(52, 5). Kira-kira 10 pangkat berapa? Jangan hitung persis — perkirakan.', log10: log('poker') },
  ] as const satisfies readonly ButirEst[],

  pgPrompt: '52! ditulis lengkap memiliki 68 angka. Mana yang paling tepat?',
  pgOpsi: [
    { id: '68', teks: '52! ≈ 8 × 10⁶⁸ — 68 angka berarti pangkat 68', benar: false },
    { id: '67', teks: '52! ≈ 8 × 10⁶⁷ — bilangan 68 angka dimulai dari 10⁶⁷', benar: true },
    { id: '69', teks: '52! ≈ 8 × 10⁶⁹ — dibulatkan ke atas supaya aman', benar: false },
    { id: '52', teks: '52! ≈ 10⁵² — satu pangkat untuk tiap kartu', benar: false },
  ] as const satisfies readonly OpsiPG[],

  numPrompt: 'Sekarang hitung persis: berapa banyak tangan poker 5 kartu dari 52 kartu, C(52, 5)?',
  numTarget: 2598960,
  umpanBalikNum: (x: number): string | null =>
    x === 311875200
      ? 'Itu 52 × 51 × 50 × 49 × 48: urutan kartu. Dalam satu tangan, urutan tidak penting — bagi dengan 5!. Perhatikan juga: 3 × 10⁸ dua orde di atas estimasimu.'
      : x > 0 && Math.abs(Math.floor(Math.log10(x)) - 6) >= 2
        ? `Bilanganmu berorde ${Math.floor(Math.log10(x))}, jauh dari estimasimu yang lolos (orde 6). Salah satunya keliru — dan estimasi yang lolos lebih murah untuk dipercaya.`
        : null,

  explanation:
    'C(52, 5) = 2.598.960 — orde 6, persis seperti estimasi yang kamu buat sebelum menghitung. Itulah fungsi orde besaran yang paling murah: pemeriksaan kewajaran. 52! ≈ 8 × 10⁶⁷ berada di antara banyaknya molekul air di segelas air dan banyaknya atom di alam semesta — dan setiap kali dek kartu dikocok dengan sungguh-sungguh, hampir pasti urutan itu belum pernah muncul dalam sejarah. "Sekitar 10⁶⁷" bukan jawaban malas; untuk pertanyaan "seberapa besar?", itu jawaban yang tepat.',
} as const
