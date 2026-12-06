import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { KolomJalur } from '../components/PapanStrategi.js'
import { langkahJalur } from '../lib/strategi.js'
import type { IdPotonganJalur } from '../lib/strategi.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson keduapuluh delapan proyek belajar-matematika -- node kom.C28
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): memilih strategi -- langsung, komplemen,
 * atau per kasus. Rezim PM, aktivitas memodelkan. Instrumen STRUK / PG /
 * PRED (urutan literal korpus). Prasyarat C08, C05, C23, C07 [wajib] --
 * ketiga jalur memakai C08 (komplemen), C04/C05 (per kasus), dan C23
 * (inklusi-eksklusi sebagai jalur "langsung" atas gabungan).
 */
export const lessonC28 = {
  title: 'Memilih Strategi: Tiga Jalan ke Bilangan yang Sama',
  judulLatihan: 'Latihan: Jalur Mana yang Paling Murah?',

  peraga: {
    label: 'Peraga: Satu Soal, Tiga Jalur',
    pemicu: 'Berapa kode 4 digit (0000 sampai 9999) yang memuat minimal satu angka 7? Ketiga jalur di bawah benar semua. Jalur mana yang paling sedikit langkahnya?',
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Satu soal bisa diselesaikan lewat beberapa jalur yang sama-sama benar.',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Kamu punya tiga alat untuk soal ini, dan masing-masing berasal dari bab yang berbeda. Per kasus (C04/C05): pecah menurut banyaknya angka 7 — tepat satu, dua, tiga, empat. Komplemen (C08): semua kode dikurangi kode tanpa angka 7. Inklusi–eksklusi (C23): gabungan "digit pertama 7", "digit kedua 7", dan seterusnya.',
    'Ketiganya benar. Pertanyaannya bukan "rumus mana yang benar untuk soal ini", melainkan "jalur mana yang paling murah". Dan jawabannya ditentukan oleh STRUKTUR soal, bukan oleh bab tempat soal itu muncul — juga bukan oleh alat mana yang paling baru kamu pelajari.',
    'Ada satu hal lagi yang diberikan papan ini: ketiga jalur WAJIB bertemu di bilangan yang sama. Itu C17 — mencacah himpunan yang sama dengan dua cara harus memberi hasil yang sama. Di cabang ini tidak ada kunci jawaban di belakang buku; mengerjakan soal dengan dua jalur lalu membandingkan adalah satu-satunya cara memeriksa diri sendiri.',
  ] as const,

  description:
    'Tebak dulu jalur yang paling murah, lalu jalankan ketiganya dan bandingkan langkahnya. Setelah itu susun satu jalur tanpa mencampurnya, pilih jalur termurah untuk soal baru, lalu tebak dan uji kapan komplemen justru lebih mahal.',

  papan: [
    { id: 'per-kasus', judul: 'Per kasus', langkah: langkahJalur('per-kasus', 1, 4) },
    { id: 'komplemen', judul: 'Komplemen', langkah: langkahJalur('komplemen', 1, 4) },
    { id: 'inklusi-eksklusi', judul: 'Inklusi–eksklusi', langkah: langkahJalur('inklusi-eksklusi', 1, 4) },
  ] as const satisfies readonly KolomJalur[],

  potongan: [
    { id: 'k-semua', teks: 'Semua kode 4 digit: 10⁴ = 10.000.' },
    { id: 'k-tanpa', teks: 'Kode tanpa angka 7 sama sekali: tiap digit punya 9 pilihan, 9⁴ = 6.561.' },
    { id: 'k-kurang', teks: 'Kode yang memuat 7 adalah sisanya: 10.000 − 6.561 = 3.439.' },
    { id: 'p-pecah', teks: 'Hitung kode dengan TEPAT j angka 7, untuk j = 1, 2, 3, 4: C(4,j) × 9^(4−j).' },
    { id: 'p-lepas', teks: 'Kasus "tepat j" saling lepas dan bersama-sama menutupi semua kode yang memuat 7.' },
    { id: 'p-jumlah', teks: 'Jumlahkan: 2.916 + 486 + 36 + 1 = 3.439.' },
    { id: 'ie-tunggal', teks: 'Jumlahkan kode dengan digit ke-i bernilai 7, untuk keempat i: 4 × 1.000.' },
    { id: 'ie-pasangan', teks: 'Kurangi kode yang dua digit tertentunya 7: C(4,2) × 100 = 600.' },
    { id: 'ie-sisa', teks: 'Tambah irisan tiga (4 × 10), kurangi irisan empat (1): 4.000 − 600 + 40 − 1 = 3.439.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganJalur>[],

  pgPrompt: 'Soal baru: berapa kode 4 digit yang memuat TEPAT satu angka 7? Jalur mana yang paling sedikit kasusnya?',
  pgOpsi: [
    { id: 'per-kasus', teks: 'Per kasus — soalnya sudah SATU kasus: C(4,1) × 9³', benar: true },
    { id: 'komplemen', teks: 'Komplemen — 10⁴ dikurangi kode yang bukan "tepat satu"', benar: false },
    { id: 'ie', teks: 'Inklusi–eksklusi — soalnya tentang angka 7 di beberapa posisi', benar: false },
    { id: 'sama', teks: 'Sama saja — ketiganya jalur yang benar', benar: false },
  ] as const satisfies readonly OpsiPG[],

  predPrompt:
    'Soal lain: kode 4 digit dengan MINIMAL TIGA angka 7. Menurutmu jalur komplemen akan lebih pendek atau lebih panjang daripada per kasus?',
  predJalur: [
    { id: 'pred-per-kasus', judul: 'Per kasus', langkah: langkahJalur('per-kasus', 3, 4) },
    { id: 'pred-komplemen', judul: 'Komplemen', langkah: langkahJalur('komplemen', 3, 4) },
  ] as const satisfies readonly KolomJalur[],

  explanation:
    'Komplemen menang ketika sisi yang TIDAK diminta sederhana ("tanpa angka 7" adalah satu hasil kali), dan kalah ketika sisi itu lebih ruwet daripada yang diminta. Per kasus menang ketika kasusnya sedikit. Inklusi–eksklusi berguna ketika syaratnya berbentuk "atau" dan irisannya mudah dihitung. Memilih bukan soal hafalan bab; ia soal melihat struktur: berapa kasus di tiap sisi, dan mana yang irisannya mudah. Dan apa pun pilihanmu, jalankan jalur kedua kalau bisa — dua jalur yang bertemu adalah pemeriksaan terbaik yang kamu punya.',
} as const
