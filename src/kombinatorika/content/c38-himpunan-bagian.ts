import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { IdPotonganHB } from '../lib/himpunan-bagian.js'

/**
 * Lesson ketigapuluh delapan proyek belajar-matematika -- node kom.C38
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): banyaknya himpunan bagian = 2ⁿ. Rezim
 * PS + PM, risiko_lolos_prosedural ⚠, aktivitas menghitung, arketipe SP.
 * Instrumen DRAG tuntas (batas 12, dua klaim) / NUM / STRUK. Prasyarat
 * C03, C09 [wajib]; C15 [memperkuat].
 *
 * X8 (pangkat) sudah dijembatani di C31. X14 (notasi himpunan dasar)
 * dijembatani satu kalimat di paragraf #1 -- ∅ dan himpunan itu sendiri.
 */
export const lessonC38 = {
  title: 'Banyaknya Himpunan Bagian: n Keputusan Biner',
  judulLatihan: 'Latihan: Masuk atau Tidak',

  peraga: {
    label: 'Peraga: Satu Huruf, Dua Kali Lipat',
    pemicu: 'Berapa banyak himpunan bagian dari {a, b, c, d}, termasuk himpunan kosong ∅ dan {a, b, c, d} sendiri?',
    opsiTebakan: [8, 10, 15, 16],
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Dari sebuah himpunan, kita boleh mengambil anggota mana saja, berapa pun banyaknya.',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Himpunan bagian dari {a, b, c} adalah kumpulan apa pun yang dibentuk dari anggota-anggotanya — termasuk ∅ (tidak mengambil apa-apa) dan {a, b, c} sendiri (mengambil semuanya). Keduanya sering dilupakan karena "bukan bagian sungguhan", padahal definisinya tidak mengecualikan mereka. Kamu mungkin sudah hafal jawabannya: 2ⁿ. Yang barusan terjadi adalah alasannya.',
    'Alasannya adalah C03 dalam bentuknya yang paling murni. Membentuk sebuah himpunan bagian berarti memutuskan, untuk setiap anggota, satu dari dua hal: masuk atau tidak. Itu n keputusan, masing-masing dengan 2 pilihan, apa pun keputusan sebelumnya. Aturan perkalian: 2 × 2 × … × 2 = 2ⁿ. Setiap huruf yang kamu tambahkan tadi adalah satu keputusan lagi, dan karena itu kartunya berlipat dua. Dan setiap rangkaian keputusan memberi himpunan bagian yang berbeda — pemasangan (C18) antara saklar dan himpunan.',
    'Peraga di bawah menunjukkan fakta kedua dalam gambar yang sama. Nyalakan saklar, dan lihat himpunan bagiannya disorot di daftar lengkap. Daftar itu dikelompokkan menurut ukuran — dan cacah tiap kelompok adalah satu baris segitiga Pascal (C20). Jadi jumlah satu baris Pascal juga 2ⁿ: bukan fakta kedua yang harus dihafal, melainkan fakta yang sama dilihat dari samping.',
  ] as const,

  description:
    'Tebak dulu banyak himpunan bagian, lalu tambahkan huruf satu per satu dan lihat kartunya berlipat dua. Setelah itu nyalakan saklar dan lihat himpunan bagian dikelompokkan menurut ukuran, turunkan 2ⁿ dari n keputusan biner, uji dua klaim dengan satu mesin, lalu hitung varian yang tidak bisa dihafal.',

  potongan: [
    { id: 'pola', teks: 'Untuk n = 1, 2, 3 didapat 2, 4, 8 himpunan bagian, jadi polanya pasti 2ⁿ.' },
    { id: 'kali', teks: 'Menurut aturan perkalian (C03), banyak rangkaian keputusan adalah 2 × 2 × … × 2 = 2ⁿ.' },
    { id: 'keputusan', teks: 'Membentuk himpunan bagian = membuat n keputusan: untuk tiap anggota, masuk atau tidak.' },
    { id: 'tambah', teks: 'Tiap anggota menyumbang 2 himpunan bagian, jadi totalnya 2 + 2 + … + 2 = 2n.' },
    { id: 'satu-satu', teks: 'Tiap rangkaian keputusan memberi himpunan bagian berbeda, dan tiap himpunan bagian berasal dari tepat satu rangkaian — termasuk "tidak semua" (∅) dan "masuk semua".' },
    { id: 'dua', teks: 'Tiap keputusan punya 2 pilihan, apa pun keputusan sebelumnya.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganHB>[],

  numPrompt: 'Ada berapa himpunan bagian dari {1, 2, …, 10} yang banyak anggotanya GENAP (termasuk ∅)?',
  numTarget: 512,
  umpanBalikNum: (x: number): string | null =>
    x === 1024
      ? 'Itu SEMUA himpunan bagian. Yang diminta hanya yang ukurannya genap.'
      : x === 252
        ? 'Itu hanya yang berukuran 5 — dan 5 bahkan ganjil. Genap: 0, 2, 4, 6, 8, 10.'
        : x === 511 || x === 513
          ? 'Hampir. Hitung ulang dengan hati-hati — atau cari argumen yang tidak perlu menjumlah.'
          : 'Petunjuk: putuskan anggota 1 sampai 9 sesukamu. Untuk anggota 10, berapa pilihan yang tersisa supaya ukurannya genap?',

  explanation:
    '512 = 2⁹. Putuskan sembilan anggota pertama dengan bebas — 2⁹ cara — lalu anggota ke-10 dipaksa: masuk kalau sejauh ini ganjil, tidak kalau sudah genap. Satu pilihan, bukan dua. Kalau 2ⁿ hanya dihafal, varian ini macet; kalau 2ⁿ dipahami sebagai n keputusan biner, varian ini hanya berarti "keputusan terakhir tidak bebas". Cara lain, lewat peraga: jumlahkan kelompok berukuran genap di baris Pascal — 1 + 45 + 210 + 210 + 45 + 1 = 512 — separuh dari 1024. Bahwa yang genap dan yang ganjil sama banyak juga bisa dilihat dari teorema binomial (C22): (1 − 1)¹⁰ = 0 adalah jumlah baris itu dengan tanda berselang-seling.',
} as const
