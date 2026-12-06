import { hitungFaktorial, hitungPermutasiR } from '../lib/faktorial.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketigabelas proyek belajar-matematika -- node kom.C13 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * node KELIMA Segmen B. Prasyarat C11 [wajib], C12 [memperkuat], C07
 * [memperkuat] -- tanpa edge eksternal.
 *
 * Rezim PS, Aktivitas menghitung, Arketipe SP, ⚠ risiko_lolos_prosedural.
 * Korpus: "Bersama C11 dan C15, ini tiga node berturut-turut yang
 * seluruhnya bisa dilewati dengan tiga tombol kalkulator" -- karena itu,
 * presedan C07/C11, gerbang dibuka STRUK dulu (bank berisi n..1 penuh,
 * siswa yang memutuskan kapan berhenti), baru NUM, lalu PG.
 *
 * Batas dengan C14 dijaga ketat (miskonsepsi #3: "pembagian dikira punya
 * makna 'membuang urutan' di sini"): pembagian dengan (n-r)! di lesson ini
 * SELALU dibaca sebagai "mencoret ekor hasil kali yang tidak pernah
 * terjadi", tak pernah sebagai membuang urutan. Distraktor n!/(r!(n-r)!)
 * hadir di STRUK fase 2 dan PG justru untuk menandai pembagian itu sebagai
 * jawaban soal LAIN.
 *
 * PG "n<->r tertukar": tukar literal n dan r di n!/(n-r)! tidak terdefinisi
 * untuk r<n (faktorial negatif) -- jadi tak bisa jadi distraktor yang
 * "tetap menghasilkan bilangan wajar" seperti kata korpus. Bentuk tertukar
 * yang wajar dan nyata terjadi adalah r <-> n-r di penyebut (n!/r!), yang
 * sekaligus = P(n, n-r): mengisi n-r kursi, bukan r. Ini dipilih sebagai
 * distraktor tertukar, dengan catatan ini sebagai alasannya.
 */

const NAMA_PERAGA = ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka'] as const
const R_PERAGA_AWAL = 3

const N_STRUK = 7
const R_STRUK = 3

const N_NUM = 8
const R_NUM = 3

const N_PG = 9
const R_PG = 4

export const lessonC13 = {
  title: 'Permutasi r dari n',
  judulLatihan: 'Latihan: Berhenti di r, Hitung, Jangan Tertukar',

  peraga: {
    label: 'Peraga: Kursi Lebih Sedikit',
    pemicu: 'Ada 5 orang, tapi hanya 3 kursi berderet. Ada berapa cara mengisi ketiga kursi itu?',
    opsiTebakan: [10, 15, 20, 60, 120, 125],
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Kali ini orangnya lebih banyak dari kursinya. Sebagian pasti tidak kebagian tempat duduk.',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Aturan perkaliannya sama persis dengan lesson n!: kursi pertama 5 pilihan, kursi kedua 4, kursi ketiga 3. Bedanya cuma satu: kamu BERHENTI saat kursinya habis. Jadi hasil kalinya punya tepat r faktor — tidak lebih, tidak kurang: 5 × 4 × 3 = 60.',
    'Kamu mungkin pernah melihat rumus n!/(n−r)!. Itu bukan benda baru. Ia cuma cara ringkas menulis hasil kali r faktor tadi: n! adalah barisan PENUH seandainya semua orang ikut duduk, dan (n−r)! adalah ekor barisan itu — bagian untuk orang-orang yang tadi tidak kebagian kursi. Membagi dengan (n−r)! berarti mencoret ekor yang tidak pernah terjadi. Bukan "membuang urutan" — urutan di sini tetap penting dari awal sampai akhir.',
    'Satu jebakan yang licin: kalau n dan r tertukar tempatnya di rumus, hasilnya sering tetap bilangan wajar, jadi tidak ada alarm yang berbunyi. Pegangan paling aman bukan menghafal rumus, tapi memeriksa: apakah faktornya ada r buah, dan dimulai dari n?',
    'Dan kalau r sama dengan n? Bukan kasus khusus. Ekornya kosong, penyebutnya 0! — yang di lesson sebelumnya sudah kamu turunkan sendiri sama dengan 1. Coba tambah kursi di peraga sampai sama dengan banyak orang dan lihat apa yang tersisa di luar barisan.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu isi kursi satu per satu dan lihat orang yang tidak kebagian kursi tetap terlihat; setelah itu banyak kursi bisa diubah. Lalu tulis hasil kalinya sendiri (dan berhenti di waktu yang tepat), hitung satu soal, dan pilih jawaban yang tidak tertipu rumus yang tertukar.',

  namaPeraga: NAMA_PERAGA,
  rPeragaAwal: R_PERAGA_AWAL,

  strukN: N_STRUK,
  strukR: R_STRUK,

  numPrompt: `Ada ${N_NUM} pelari dalam satu final. Medali emas, perak, dan perunggu diberikan ke tiga pelari berbeda. Ada berapa kemungkinan susunan peraih medalinya?`,
  numTarget: hitungPermutasiR(N_NUM, R_NUM), // 336

  pgPrompt: `Sebuah klub punya ${N_PG} anggota. Mereka memilih ketua, wakil ketua, sekretaris, dan bendahara — empat jabatan berbeda, satu orang paling banyak satu jabatan. Ada berapa cara?`,
  pgOpsi: [
    {
      id: 'benar',
      teks: `${N_PG} × 8 × 7 × 6 = ${hitungPermutasiR(N_PG, R_PG)}`,
      benar: true,
    },
    {
      // r <-> n-r tertukar di penyebut: 9!/4! = 9×8×7×6×5 = P(9,5), lima jabatan
      id: 'salah-tertukar',
      teks: `${N_PG}! ÷ ${R_PG}! = ${hitungFaktorial(N_PG) / hitungFaktorial(R_PG)}`,
      benar: false,
    },
    {
      // kontaminasi C14: membagi lagi dengan r! seolah urutan jabatan tak penting
      id: 'salah-c14',
      teks: `${N_PG}! ÷ (${R_PG}! × ${N_PG - R_PG}!) = ${hitungFaktorial(N_PG) / (hitungFaktorial(R_PG) * hitungFaktorial(N_PG - R_PG))}`,
      benar: false,
    },
    {
      // dengan pengembalian (C06): satu orang boleh rangkap jabatan
      id: 'salah-pengembalian',
      teks: `${N_PG} × ${N_PG} × ${N_PG} × ${N_PG} = ${N_PG ** R_PG}`,
      benar: false,
    },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    `Permutasi r dari n bukan rumus baru — ia aturan perkalian yang sama dengan n!, hanya berhenti setelah r kursi. Itu sebabnya pemeriksaan paling jujur adalah menghitung faktornya: harus ada tepat r, mulai dari n dan turun satu-satu. Bentuk n!/(n−r)! menulis hal yang sama: pembilangnya barisan penuh, penyebutnya ekor untuk orang yang tidak dapat kursi, dan keduanya saling coret. Jawaban ${hitungFaktorial(N_PG) / hitungFaktorial(R_PG)} di soal klub adalah jawaban yang benar — untuk LIMA jabatan, bukan empat: menukar r dan n−r diam-diam mengubah soalnya. Jawaban ${hitungFaktorial(N_PG) / (hitungFaktorial(R_PG) * hitungFaktorial(N_PG - R_PG))} juga jawaban benar untuk soal lain: memilih empat pengurus TANPA jabatan, ketika urutan tidak penting. Pembagian macam itu punya alasannya sendiri, dan alasan itu adalah pokok lesson berikutnya.`,
} as const
