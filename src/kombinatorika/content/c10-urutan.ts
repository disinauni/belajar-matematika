import { generateSemuaSusunan, kelompokkanUrutan } from '../lib/susunan.js'
import { hitungTanpaPengembalian } from '../lib/pengambilan.js'
import type { PasanganUrutan } from '../lib/susunan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson kesepuluh proyek belajar-matematika -- node kom.C10 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * node KEDUA Segmen B, anggota KEDUA Zona Transisi ZT-C2. Prasyarat C09
 * [wajib], C01 [wajib]; mat.N23 [luar/wajib, tak disurfacekan ke siswa
 * dengan nama node -- presedan C07/C08/C09].
 *
 * Korpus eksplisit: "C09 dan C10 menetapkan relasi 'dianggap sama'-nya,
 * C14 mencacah kelasnya dengan membagi ukuran kelas." C10 TIDAK BOLEH
 * menyinggung rumus pembagian (k!) -- itu domain C14. Nol PRED/NUM/STRUK/
 * DRAG/BEBAS -- hanya COCOK/MANIP/PG, tag biaya cuma "Murah" (bukan
 * "sangat diagnostik" seperti C09).
 */

// Pasangan A/C pakai hitungTanpaPengembalian (P(n,r), sudah dipakai narasi
// "urutan penting" di c09-identitas.ts) -- pasangan B/D pakai kelompokkanUrutan
// (kuosien aktual, BUKAN rumus P(n,r)/r!) untuk cacah tak-berurutan, konsisten
// disiplin "formalisasi kombinasi ditunda ke C14/C15" (presedan c09-identitas.ts).
const CACAH_PELARI = hitungTanpaPengembalian({ n: 3, k: 3 }) // 6, urutan penting

const NAMA_ANAK = ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka']
const CACAH_PIKET = kelompokkanUrutan(generateSemuaSusunan(5, 3), NAMA_ANAK, false).length // 10, urutan tidak penting

const CACAH_KETUA_WAKIL = hitungTanpaPengembalian({ n: 4, k: 2 }) // 12, urutan penting (peran beda)

const NAMA_JENIS_APEL = ['Fuji', 'Gala', 'Anna', 'Rome', 'Manalagi']
const CACAH_APEL_KERANJANG = kelompokkanUrutan(generateSemuaSusunan(5, 3), NAMA_JENIS_APEL, false).length // 10, urutan tidak penting

export const cocokPasangan: readonly PasanganUrutan[] = [
  {
    id: 'lari-finish',
    situasi: '3 pelari (Ana, Budi, Cinta) finish di posisi juara 1, 2, dan 3 pada sebuah lomba lari.',
    verdict: `Urutan penting → ${CACAH_PELARI} cara`,
  },
  {
    id: 'piket-bersama',
    situasi: '3 dari 5 anak berbeda (Ana, Budi, Cinta, Dedi, Eka) dipilih untuk piket kebersihan bersama (tidak ada peran khusus).',
    verdict: `Urutan tidak penting → ${CACAH_PIKET} cara`,
  },
  {
    // Jebakan kata "dipilih" -- naif menyarankan tak-urut (miskonsepsi #1),
    // padahal URUT karena dua peran (Ketua/Wakil) berbeda.
    id: 'ketua-wakil',
    situasi: 'Dari 4 kandidat berbeda (Ana, Budi, Cinta, Dedi), dipilih 2 untuk menjadi Ketua dan Wakil Ketua (peran berbeda).',
    verdict: `Urutan penting → ${CACAH_KETUA_WAKIL} cara`,
  },
  {
    // Jebakan kata "disusun" -- naif menyarankan urut (miskonsepsi #1),
    // padahal TAK URUT karena keranjang tak membedakan posisi isinya.
    // Nilai SAMA dengan pasangan piket-bersama (10) -- SENGAJA, presedan
    // C09 (pasangan A/C sama-sama 6): matching by id, bukan angka tampilan,
    // menghukum shortcut tebak-angka.
    id: 'apel-keranjang',
    situasi: '3 buah apel dari 5 jenis berbeda disusun dalam satu keranjang (keranjang tidak membedakan posisi buah di dalamnya).',
    verdict: `Urutan tidak penting → ${CACAH_APEL_KERANJANG} cara`,
  },
] as const satisfies readonly PasanganUrutan[]

const NAMA_KANDIDAT = ['Ana', 'Budi', 'Cinta', 'Dedi']
const CACAH_NOMOR_TELEPON = hitungTanpaPengembalian({ n: 4, k: 3 }) // 24, urutan penting
const CACAH_TIM = kelompokkanUrutan(generateSemuaSusunan(4, 3), NAMA_KANDIDAT, false).length // 4, urutan tidak penting

export const lessonC10 = {
  title: 'Urutan Penting vs Urutan Tidak Penting',
  judulLatihan: 'Latihan: Cocokkan, Kelompokkan, Pilihan Ganda Berpasangan',

  peraga: {
    label: 'Peraga: Kelereng di Dua Kantong',
    pemicu: 'Ada 6 cara memasukkan 2 dari 3 kelereng ke kantong Kiri lalu Kanan. Kalau yang penting hanya kelereng MANA yang terambil, bukan kantong mana, tinggal berapa hasil yang berbeda?',
    opsiTebakan: [1, 2, 3, 4, 5, 6],
  },

  /** Pengait di atas latihan (#86): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Merah lalu Biru, atau Biru lalu Merah: di atas kertas itu dua tulisan yang berbeda. Tapi apakah itu dua hasil yang berbeda?',

  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Kartu Merah–Biru dan Biru–Merah tadi tidak hilang; keduanya pindah ke lajur yang sama karena kamu memutuskan urutan tidak penting. Ini keputusan yang sama seperti di lesson sebelumnya, apakah dua hasil dianggap sama. Bedanya, kali ini yang ditukar bukan identitas bendanya, melainkan urutan penulisannya.',
    'Perhatikan arahnya, karena ini jebakan paling merusak di lesson ini: begitu urutan TIDAK penting, cacahnya MENGECIL, dari 6 jadi 3. Tidak pernah membesar. Salah satu kesalahan paling umum adalah mengira "karena urutannya bebas, kalikan saja dengan banyaknya kemungkinan urutan" — itu arah yang terbalik.',
    'Dan kata "disusun" atau "dipilih" di sebuah soal TIDAK menentukan apakah urutan penting. 3 apel dari 5 jenis yang "disusun" dalam satu keranjang — urutannya TIDAK penting, karena keranjang tidak membedakan posisi isinya. Sebaliknya, "dipilih" Ketua dan Wakil Ketua dari 4 kandidat — urutannya JUSTRU penting, karena kedua peran itu berbeda. Kata kunci bisa menipu; yang menentukan adalah APAKAH menukar urutan mengubah hasilnya.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu matikan saklar urutan dan lihat kartu yang cuma beda urutan berkumpul di satu lajur. Setelah itu cocokkan tiap situasi dengan hasilnya, kelompokkan daftar sampai tersisa 10 kelompok, dan selesaikan dua soal pilihan ganda berpasangan.',

  cocokPasangan,

  pg1Prompt: `3 digit terakhir sebuah nomor telepon dibentuk dari 4 digit berbeda (1, 2, 3, 4), tanpa pengulangan. Ada berapa nomor 3-digit berbeda yang mungkin?`,
  pg1Opsi: [
    { id: 'benar', teks: String(CACAH_NOMOR_TELEPON), benar: true },
    // Distraktor 4 = jawaban benar PG-2 (jebakan tertukar).
    { id: 'salah-tertukar', teks: String(CACAH_TIM), benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-1', teks: '1', benar: false },
  ] as const satisfies readonly OpsiPG[],

  pg2Prompt: 'Dari 4 orang berbeda (Ana, Budi, Cinta, Dedi), dipilih TIM beranggota tiga orang untuk sebuah proyek (tidak ada peran/jabatan berbeda dalam tim). Ada berapa tim berbeda yang mungkin?',
  pg2Opsi: [
    { id: 'benar', teks: String(CACAH_TIM), benar: true },
    // Distraktor 24 = jawaban benar PG-1 (jebakan tertukar) -- menyasar
    // langsung miskonsepsi #2: lupa mengempiskan urutan saat urutan tak penting.
    { id: 'salah-tertukar', teks: String(CACAH_NOMOR_TELEPON), benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-1', teks: '1', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    `Perhatikan: kedua soal pilihan ganda barusan punya SETUP FISIK yang identik — 4 kandidat, pilih 3. Yang berubah cuma satu hal: keputusan urutan. Saat posisinya berbeda peran (nomor telepon, digit pertama/kedua/ketiga jelas berbeda posisi), jawabannya ${CACAH_NOMOR_TELEPON}. Saat tak ada peran berbeda (tim, ketiga anggota setara), jawabannya ${CACAH_TIM} — jauh lebih kecil, karena banyak susunan digit/nama yang berbeda urutan penulisannya ternyata mewakili tim yang sama persis. Simpan dua angka ini berdampingan di kepalamu, tanpa buru-buru mencari hubungan rumus di antara keduanya — itu bagian yang akan kamu temui nanti. Untuk sekarang, yang penting: urutan adalah bagian dari "dianggap sama" yang sama seperti benda — keduanya keputusan yang kamu buat SEBELUM menghitung, bukan sesudah.`,
} as const
