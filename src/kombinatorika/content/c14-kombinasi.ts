import { hitungFaktorial, hitungPermutasiR } from '../lib/faktorial.js'
import { hitungKombinasi } from '../lib/kelas-susunan.js'
import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'

/**
 * Lesson keempatbelas proyek belajar-matematika -- node kom.C14 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), node KEENAM Segmen B dan anggota penutup Zona Transisi
 * ZT-C2 (bobot desain tertinggi di rantai ini). Prasyarat C13 [wajib], C10
 * [wajib], C09 [wajib]; mat.N07 [luar/wajib -- pembagian kuotitif].
 *
 * Rezim TR: PS->PM, aktivitas membuktikan, Arketipe SP; PB. Instrumen DRAG
 * (tuntas), STRUK, MANIP, dan inti BEBAS (status_validasi:
 * sah_dengan_utang). Urutan gerbang mengikuti urutan literal korpus
 * (presedan C12): DRAG -> STRUK -> MANIP -> BEBAS, didahului gerbang
 * pembagian di peraga.
 *
 * Keputusan pemilik proyek 2026-12-02 ("ikuti korpus + jembatan"): BEBAS
 * dipasang tak dinilai otomatis (presedan C05), dan utang mat.N07 dibayar
 * DI TEMPAT -- paragraf pembuka #3 + GerbangPembagian membaca pembagian
 * sebagai "berapa blok berisi k! yang muat", bukan "dibagi rata".
 *
 * Peraga melanjutkan C13 (benda berbeda, kursi berurutan) dengan satu
 * keputusan C10 yang dibalik: urutan tidak penting.
 */

const NAMA_PERAGA = ['Apel', 'Jeruk', 'Mangga', 'Pisang'] as const
const K_PERAGA = 3

const TARGET_MANIP = 35

export const lessonC14 = {
  title: 'Kombinasi: Dibagi k! karena Setiap Himpunan Tercacah k! Kali',
  judulLatihan: 'Latihan: Ukur Dulu, Baru Bagi',

  peraga: {
    label: 'Peraga: Mangkuk Rujak',
    pemicu: 'Ada 24 cara menaruh 3 dari 4 buah di tiga tempat berurutan. Kalau ketiganya cuma dimasukkan ke satu mangkuk rujak, dan urutan masuknya tidak penting, tinggal berapa rujak yang berbeda?',
    opsiTebakan: [3, 4, 6, 8, 12, 24],
  },

  /** Pengait di atas latihan (#86): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Tempat berurutan sudah kamu hitung di lesson sebelumnya. Sekarang buahnya cuma masuk ke satu mangkuk rujak, dan mangkuk tidak peduli buah mana yang masuk duluan.',

  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Lajur-lajur tadi semuanya sama panjang: 6 kartu. Itu bukan kebetulan. Satu himpunan berisi 3 buah bisa disusun dalam 3 × 2 × 1 = 6 urutan, dan setiap susunan di daftar masuk ke tepat satu lajur, yaitu lajur buah yang dipakainya. Jadi daftar 24 susunan terpecah rata ke lajur-lajur berisi 6.',
    'Kamu mungkin pernah dengar "bagi saja dengan k! untuk membuang urutan". Itu bukan alasan, itu mantra. Pembagian hanya sah kalau setiap kelompok berukuran SAMA PERSIS, seperti lajur-lajur tadi, dan itu sendiri butuh alasan. Kalau satu kelompok berisi 6 dan yang lain 4, membagi dengan 6 akan memberi jawaban yang salah (atau bahkan tidak bulat).',
    '"24 ÷ 6" bisa dibaca dua cara: "24 dibagi rata ke 6 orang, tiap orang dapat berapa?" atau "berapa kelompok berisi 6 yang muat dalam 24?". Di sini hanya bacaan KEDUA yang masuk akal, dan itulah yang barusan kamu lihat: 24 kartu menjadi lajur-lajur berisi 6, lalu lajurnya dihitung. Banyak lajur itulah banyak himpunan.',
    'Jangan tertukar arah: dari susunan ke himpunan kita MEMBAGI, karena setiap himpunan muncul berkali-kali di daftar susunan. Dan yang membagi adalah k!, bukan n! — yang diacak urutannya hanya k benda yang terpilih, bukan semua n.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu matikan saklar urutan dan hitung lajurnya. Setelah itu nyatakan ukuran setiap kelompok, uji klaim ukuran itu secara tuntas, susun argumennya, cari pasangan (n, k) dengan target tertentu, dan jelaskan dengan kata-katamu sendiri.',

  namaPeraga: NAMA_PERAGA,
  kPeraga: K_PERAGA,
  jumlahSusunanPeraga: hitungPermutasiR(NAMA_PERAGA.length, K_PERAGA), // 24
  ukuranKelompokPeraga: hitungFaktorial(K_PERAGA), // 6

  dragMinimalPasangan: 3,

  strukSeed: 3,
  potonganArgumen: [
    { id: 'susun-k', teks: 'Ambil satu himpunan berisi k benda. Benda-benda itu bisa disusun dalam tepat k! urutan berbeda.' },
    { id: 'partisi', teks: 'Setiap susunan di daftar termasuk ke tepat satu himpunan: himpunan benda yang dipakainya.' },
    { id: 'sama-besar', teks: 'Maka setiap kelompok berisi tepat k! susunan — semuanya sama besar.' },
    { id: 'total', teks: 'Jadi cacah susunan = cacah himpunan × k!.' },
    { id: 'bagi', teks: 'Cacah himpunan = cacah susunan ÷ k!, yaitu berapa blok berisi k! yang muat.' },
    { id: 'mantra', teks: 'Bagi dengan k! untuk membuang urutan.' },
    { id: 'bagi-n', teks: 'Bagi dengan n!, karena ada n benda yang bisa diurutkan.' },
    { id: 'kali-k', teks: 'Kalikan dengan k!, karena setiap himpunan punya k! urutan.' },
  ] as const satisfies readonly PotonganArgumen[],

  manipTarget: TARGET_MANIP,

  bebasPrompt:
    'Dengan kata-katamu sendiri: kenapa membagi dengan k! itu SAH di sini? Apa yang harus benar tentang kelompok-kelompoknya, dan kenapa itu memang benar?',

  explanation: `Kombinasi bukan "permutasi tanpa urutan" yang didapat dengan mantra. Ia pencacahan atas benda yang berbeda: himpunan, bukan susunan. Jalannya: setiap himpunan k benda muncul di daftar susunan tepat k! kali (karena k benda bisa disusun k! cara), setiap susunan masuk ke tepat satu himpunan, jadi daftar susunan terpecah rata ke blok-blok berukuran k!. Menghitung bloknya — berapa k! yang muat dalam P(n,k) — memberi banyak himpunan. Itu sebabnya pembagiannya SELALU bulat: bukan kebetulan, tapi karena blok-bloknya sama besar. Uji tuntas tadi memeriksa klaim ukuran itu di setiap kelompok, bukan cuma beberapa. Dan target ${TARGET_MANIP} tercapai oleh dua pasangan berbeda, (7, 3) dan (7, 4): memilih 3 buah yang ikut sama dengan memilih 4 yang tinggal. Itu pokok lesson berikutnya. Untuk pembanding, ${hitungKombinasi(9, 4)} di soal klub lesson sebelumnya adalah persis C(9,4): empat pengurus tanpa jabatan.`,
} as const
