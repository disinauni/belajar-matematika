import type { OpsiCaraPanitia } from '../components/DaftarGandaExercise.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import type { SoalPanitia } from '../lib/cacah-berlebih.js'
import { hitungKombinasi } from '../lib/kelas-susunan.js'

/**
 * Lesson kesembilanbelas proyek belajar-matematika -- node kom.C19 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), penutup Zona Transisi ZT-C3. Prasyarat C14, C16,
 * C17 [semua wajib]; tak ada prasyarat luar.
 *
 * Rezim TR: PS->AX ⚠ -- "⚠ istimewa": risiko lolos prosedural di sini
 * adalah ISI yang diajarkan, bukan sifat node. "Kalau satu node saja dari
 * cabang ini harus dipertahankan saat ruang lingkup dipotong, node ini."
 * Instrumen STRUK (gerbang pertama, presedan node ⚠) / DRAG (tuntas,
 * selisih per objek) / PG berpasangan / inti BEBAS (sah_dengan_utang,
 * tak dinilai -- presedan C14/C17/C18).
 *
 * Soal "minimal satu perempuan" dipilih karena penyelesaian berlebihnya
 * adalah yang paling alami ditulis, dan bilangannya wajar: 18 untuk 15
 * (kecil), 108 untuk 85 (PG). Panitia dengan j perempuan terhitung j kali --
 * sebaran itu diverifikasi di test (63×1, 21×2, 1×3 untuk soal PG).
 *
 * "Wajar" di sini syarat yang diperiksa, bukan kesan: cacah berlebih
 * w·C(n-1,k-1) harus LEBIH KECIL dari semua panitia C(n,k), yaitu w·k < n.
 * Draf pertama (3P3L, k=2) memberi 15 = C(6,2) -- persis jumlah SEMUA
 * panitia termasuk yang tanpa perempuan, sebuah alarm yang meruntuhkan isi
 * node. Dikoreksi saat verifikasi browser; dikunci di test.
 */

const NAMA = ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka', 'Fajar', 'Gilang'] as const
export const SOAL_C19: SoalPanitia = { n: 7, perempuan: [0, 2, 4], k: 2 }

export const lessonC19 = {
  title: 'Pencacahan Berlebih: Kesalahan yang Tak Terlihat dari Jawabannya',
  judulLatihan: 'Latihan: Siapa yang Terhitung Dua Kali?',

  peraga: {
    label: 'Peraga: Kartu yang Terhitung Dua Kali',
    pemicu: 'Ana dan Cinta perempuan; Budi, Dedi, dan Fajar laki-laki. Kita membentuk panitia 2 orang dengan minimal satu perempuan. Cara cepat: pilih satu perempuan dulu (2 cara), lalu satu orang lagi dari 4 sisanya (4 cara): 2 × 4 = 8. Berapa panitia BERBEDA yang sebenarnya ada?',
    opsiTebakan: [6, 7, 8, 10],
  },

  /** Pengait di atas latihan (#90): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Jawaban yang salah tidak selalu kelihatan salah.',

  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan terjadi bernama pencacahan berlebih. Cara "pilih satu perempuan dulu" diam-diam memberi peran yang tidak ada di soal, yaitu perempuan "yang pertama", sehingga panitia dengan dua perempuan terhitung dua kali. Sekarang soal yang lebih besar, yang dipakai latihan di bawah.',
    'Ana, Cinta, dan Eka perempuan; Budi, Dedi, Fajar, dan Gilang laki-laki. Kita membentuk panitia 2 orang yang memuat minimal satu perempuan. Ada berapa?',
    `Penyelesaian ini terasa sangat masuk akal: "Supaya ada perempuan, pilih dulu satu perempuan — 3 cara. Lalu pilih satu orang lagi dari 6 sisanya — 6 cara. Jadi 3 × 6 = 18." Bilangan 18 tidak kelihatan aneh. Ia bukan pecahan, bukan negatif, tidak lebih besar dari semua panitia yang mungkin (${hitungKombinasi(7, 2)}). Tidak ada alarm yang berbunyi.`,
    'Dan ia salah. Inilah yang membuat pencacahan berlebih berbahaya: ia tidak menghasilkan jawaban yang aneh, ia menghasilkan jawaban yang wajar. Tidak ada tanda apa pun di bilangannya — satu-satunya cara menangkapnya adalah memeriksa daftarnya, objek demi objek, dan bertanya: adakah yang saya hitung lebih dari sekali? "Sudah saya periksa dan hasilnya masuk akal" bukan pemeriksaan.',
    'Satu lagi yang perlu diketahui: dari dua kemungkinan kesalahan — menghitung kurang atau menghitung lebih — yang jauh lebih sering terjadi adalah menghitung LEBIH. Pilih-dulu-lalu-sisanya adalah jebakan klasiknya. Jadi kalau ragu, curigai pencacahan berlebih dulu — dan JANGAN membagi dengan sesuatu sampai hasilnya terasa enak. Pembagian hanya sah kalau kamu bisa menunjukkan setiap objek terhitung tepat sekian kali, seperti di C14.',
  ] as const,

  description:
    'Tebak dulu di peraga dan kumpulkan kartunya per panitia. Lalu lacak penyelesaian 3 × 6 = 18 untuk setiap panitia di soal yang lebih besar, biarkan mesin menuliskan daftar lengkapnya dan menyorot yang ganda, dan kenali pencacahan berlebih di soal yang lebih besar lagi, ketika kamu tidak bisa lagi menulis daftarnya.',

  soal: SOAL_C19,
  nama: NAMA,

  cara: [
    { id: 'perempuan-dulu', teks: 'Pilih satu perempuan dulu, lalu satu orang lagi dari sisanya (3 × 6)' },
    { id: 'komplemen', teks: 'Semua panitia 2 orang, dikurangi panitia yang tanpa perempuan' },
    { id: 'per-kasus', teks: 'Tepat satu perempuan, ditambah tepat dua perempuan' },
  ] as const satisfies readonly OpsiCaraPanitia[],

  pgPrompt:
    'Ada 3 perempuan dan 7 laki-laki; dibentuk panitia 3 orang dengan minimal satu perempuan. Rani menulis: "pilih satu perempuan (3 cara), lalu 2 orang dari 9 sisanya (36 cara) — 108." Sinta menulis: "semua panitia 3 orang (120) dikurangi yang semuanya laki-laki (35) — 85." Dua bilangan, dua-duanya wajar. Mana yang benar?',
  pgOpsi: [
    { id: 'sinta', teks: 'Sinta (85) — cara Rani menghitung panitia dengan dua atau tiga perempuan lebih dari sekali', benar: true },
    { id: 'rani', teks: 'Rani (108) — caranya langsung memastikan ada perempuan', benar: false },
    { id: 'dua-duanya', teks: 'Keduanya benar — dua cara yang berbeda boleh memberi hasil berbeda', benar: false },
    { id: 'bagi-dua', teks: 'Rani, tapi hasilnya harus dibagi 2 karena ada yang dobel: 54', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt:
    'Kenapa cara "pilih satu perempuan dulu" menghitung panitia {Ana, Cinta} dua kali, tapi panitia {Ana, Budi} hanya sekali? Kenapa membagi hasil Rani dengan 2 juga tidak memperbaikinya?',

  explanation:
    'Cara "pilih satu perempuan dulu" diam-diam memberi peran yang tidak ada di soal: perempuan "yang pertama". Panitia dengan satu perempuan hanya punya satu calon untuk peran itu, jadi terhitung sekali; panitia dengan dua perempuan punya dua calon, jadi terhitung dua kali; dengan tiga perempuan, tiga kali. Karena kelipatannya tidak seragam, membagi dengan satu bilangan tidak bisa memperbaikinya — 108 ÷ 2 = 54 juga salah. Yang memperbaikinya adalah cara yang menghitung setiap objek tepat sekali: komplemen (semua dikurangi yang tanpa perempuan) atau kasus-kasus yang lepas (tepat 1, tepat 2, …). Dan pelajaran terbesarnya: bilangan yang wajar bukan bukti. Satu-satunya bukti adalah alasan bahwa setiap objek terhitung tepat sekali.',
} as const
