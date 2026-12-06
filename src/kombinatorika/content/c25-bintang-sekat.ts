import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { HasilIsianSym } from '../components/IsianSymExercise.js'
import { periksaSymBintang } from '../lib/bintang-sekat.js'
import type { IdPotonganBintang } from '../lib/bintang-sekat.js'

/**
 * Lesson keduapuluh lima proyek belajar-matematika -- node kom.C25 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): kombinasi dengan pengulangan, pembuka Segmen D.
 * Rezim PM + AX, risiko_lolos_prosedural ⚠, aktivitas memodelkan.
 * Instrumen STRUK (gerbang pertama) / DRAG tuntas / SYM ringan / MANIP.
 * Prasyarat C14, C10, C09 [wajib]; [salah-satu:jalur-bintang] diambil
 * lewat C18 (pemasangan satu-satu, rezim AX) -- jalur C16 disebut di
 * penjelasan sebagai jalan kedua.
 *
 * ⚠ korpus: "node dengan rumus paling 'sakti' di cabang ini; NUM tidak
 * akan pernah membedakan" -- maka tidak ada NUM sama sekali.
 */
export const lessonC25 = {
  title: 'Bintang dan Sekat: Membagi Benda yang Kembar',
  judulLatihan: 'Latihan: Pemasangan, Bukan Mantra',

  peraga: {
    label: 'Peraga: Satu Deret, Satu Pembagian',
    pemicu: 'Lima permen yang sama persis dibagi ke Ani, Budi, dan Citra; boleh ada yang tidak dapat. Di bawah, ★ adalah permen dan | memisahkan bagian tiap anak. Ada berapa cara membagi?',
    opsiTebakan: [9, 15, 21, 243],
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Lima permen yang sama persis dibagi ke tiga anak, dan boleh ada yang tidak dapat.',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Sebelum mencari rumus, jawab dua pertanyaan dari C09 dan C10. Apakah permennya dapat dibedakan? Tidak — yang penting hanya berapa banyak tiap anak dapat. Apakah anaknya dapat dibedakan? Ya — Ani dapat 3 tidak sama dengan Citra dapat 3. Rumus hari ini hanya berlaku kalau jawabannya persis begitu; kata "boleh berulang" di soal tidak cukup.',
    'Yang barusan kamu pakai adalah PEMASANGAN, seperti di C18. Permen Ani ditulis sebagai bintang, lalu sebuah sekat, lalu permen Budi, sekat, permen Citra. Pembagian (2, 2, 1) menjadi ★★|★★|★; pembagian (0, 5, 0) menjadi |★★★★★|. Sekatnya hanya dibutuhkan DI ANTARA anak-anak — tiga anak, dua sekat, bukan tiga. Dan setiap deret lima bintang dan dua sekat bisa dibaca balik menjadi tepat satu pembagian.',
    'Jadi mencacah pembagian sama dengan mencacah deret. Sebuah deret ditentukan oleh posisi kelima bintangnya di antara 5 + 2 = 7 tempat: C(7, 5) = 21. Untuk k benda ke n anak: k bintang, n − 1 sekat, n + k − 1 tempat, C(n+k−1, k).',
  ] as const,

  description:
    'Tebak dulu di peraga dan geser sekat sampai kamu punya beberapa pembagian. Lalu susun argumen pemasangannya, uji tuntas berapa sekat yang benar, tulis bentuk umumnya, lalu pakai pemasangan itu untuk varian yang rumus hafalan tidak bisa jawab.',

  anak: ['Ani', 'Budi', 'Citra'],
  pembagianAwal: [2, 2, 1],

  potongan: [
    { id: 'tulis', teks: 'Setiap pembagian ditulis sebagai deret: permen anak pertama sebagai bintang, sekat, permen anak kedua, sekat, dan seterusnya.' },
    { id: 'hitung', teks: 'Deret itu selalu memuat k bintang dan n − 1 sekat — sekat hanya ada di antara dua anak.' },
    { id: 'balik', teks: 'Sebaliknya, setiap deret k bintang dan n − 1 sekat dibaca balik menjadi tepat satu pembagian: bintang sebelum sekat pertama milik anak pertama, dan seterusnya.' },
    { id: 'posisi', teks: 'Sebuah deret ditentukan oleh posisi k bintangnya di antara n + k − 1 tempat.' },
    { id: 'simpul', teks: 'Jadi cacah pembagian = cacah deret = C(n+k−1, k).' },
    { id: 'sekat-n', teks: 'Deret itu memakai n sekat, satu untuk tiap anak.' },
    { id: 'kata-kunci', teks: 'Rumus C(n+k−1, k) dipakai karena soalnya menyebut "boleh berulang".' },
    { id: 'urut', teks: 'Permen diberi nomor supaya urutan pembagiannya bisa dicacah.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganBintang>[],

  symPrompt: 'Tulis cacah cara membagi k permen identik ke n anak, dengan faktorial (pakai n, k, dan !).',

  periksaSym: (input: string): HasilIsianSym => {
    const { status, hasil } = periksaSymBintang(input)
    const pesan: Record<typeof status, string> = {
      benar: 'Setara dengan C(n+k−1, k) untuk setiap n dan k yang diperiksa — termasuk k = 0 (satu cara: tak ada yang dapat).',
      tertukar: 'n dan k tertukar: itu C(n+k−1, n). Yang dipilih posisinya adalah k bintang (atau n − 1 sekat) — bukan n.',
      'lupa-minus-satu': 'Itu C(n+k, k): deret dengan n sekat. Berapa sekat yang dibutuhkan untuk memisahkan n anak?',
      'tanpa-ulang': 'Itu C(n, k): memilih k anak yang BERBEDA, masing-masing paling banyak satu permen. Di sini seorang anak boleh dapat banyak.',
      'urutan-penting': 'nᵏ menganggap permennya berbeda (tiap permen memilih anaknya sendiri). Permen di sini kembar — periksa lagi jawaban C09-mu.',
      'tidak-setara': 'Belum setara. Hitung tempatnya: k bintang ditambah berapa sekat?',
      'tak-terbaca': `Ekspresinya belum bisa dibaca: ${hasil.detail ?? ''}`,
      'peubah-asing': 'Pakai hanya n dan k.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  anakManip: ['Ani', 'Budi', 'Citra', 'Dodi'],
  kManip: 7,

  explanation:
    'Rumus C(n+k−1, k) hanyalah ringkasan; yang sebenarnya dipelajari adalah pemasangannya. Karena itu varian "tiap anak minimal satu" bisa dijawab tanpa rumus baru: sekat pindah ke celah di antara bintang, C(k−1, n−1). Jalan lain menuju bilangan yang sama lewat C16: deret bintang & sekat adalah kata dengan k huruf ★ yang kembar dan n − 1 huruf | yang kembar, jadi (n+k−1)! / (k! (n−1)!). Dua jalur, satu bilangan — dan keduanya baru sah setelah dua pertanyaan identitas dijawab: bendanya kembar, penerimanya berbeda.',
} as const
