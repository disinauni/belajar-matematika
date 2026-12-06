import type { OpsiKriteria } from '../components/UjiBelahExercise.js'
import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { IdPotonganPascal } from '../lib/pascal.js'
import { barisPascal } from '../lib/pascal.js'

/**
 * Lesson keduapuluh proyek belajar-matematika -- node kom.C20 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): rekurensi Pascal. Rezim AX + PM, aktivitas
 * membuktikan. Instrumen STRUK / DRAG (tuntas, batas 10) / NUM -- "murah".
 *
 * Prasyarat C17 [wajib]; [salah-satu:jalur-pascal] = C14 (argumen
 * kombinatorial) ATAU mat.N20 (aljabar faktorial). Keputusan 2026-12-02:
 * jalur kombinatorial diambil, mat.N20 dihindari (C21 nanti yang
 * mempertemukan kedua jalur). geo.G15 [luar/wajib -- rantai deduktif]
 * dijembatani RINGAN: paragraf #3 dan instruksi STRUK menuntut alasan per
 * langkah. geo.G13 muncul lagi sebagai miskonsepsi #1 ("polanya jelas") --
 * dirujuk balik ke C17 dan dijadikan pengecoh STRUK. mat.N24 [memperkuat]
 * tidak dibutuhkan.
 */

const NAMA = ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka', 'Fajar'] as const
const BARIS_6 = barisPascal(6)

export const lessonC20 = {
  title: 'Rekurensi Pascal: Teorema, Bukan Pola',
  judulLatihan: 'Latihan: Belah, Periksa, Jumlahkan',

  peraga: {
    label: 'Peraga: Belah Satu Entri',
    pemicu: 'Dari Ana, Budi, Cinta, Dedi, dan Eka bisa dibentuk 10 tim berisi 2 orang. Berapa tim yang memuat Eka?',
    opsiTebakan: [2, 3, 4, 5, 6],
  },

  /** Pengait di atas latihan (#90): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Segitiga Pascal punya pola yang terkenal. Tapi pola yang kelihatan jelas belum tentu benar.',

  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan kamu lakukan adalah bukti lesson ini, untuk satu entri: C(5,2) = C(4,1) + C(4,2). Tandai satu benda, di sini Eka. Setiap himpunan k benda dari n MEMUAT benda itu atau TIDAK. Yang memuatnya: sisanya k−1 benda dari n−1 lainnya — C(n−1,k−1). Yang tidak memuatnya: semua k bendanya dari n−1 lainnya — C(n−1,k). Dua kasus itu lepas (tak ada himpunan yang memuat sekaligus tidak memuat) dan menutupi (setiap himpunan pasti salah satunya) — dan HANYA karena itu kita boleh menjumlahkannya. Ini C04 yang dipakai diam-diam.',
    'Tulis C(n,k) untuk n = 0, 1, 2, … dalam baris-baris, dan muncul segitiga di bawah: setiap entri adalah jumlah dua entri tepat di atasnya. Godaannya: "polanya jelas, jadi pasti benar." Itu persis kesalahan yang kita bongkar di C17 — melihat beberapa baris cocok adalah memeriksa, bukan membuktikan. Pembelahan tadilah yang menjadikan pola itu TEOREMA: C(n,k) = C(n−1,k−1) + C(n−1,k). Klik entri lain di segitiga untuk melihat pembelahannya.',
    'Bukti yang baik adalah rantai: setiap langkah punya alasan, dan alasannya disebut. "Karena lepas dan menutupi, aturan penjumlahan berlaku" adalah langkah dengan alasan; "dijumlahkan saja" bukan. Satu catatan lagi: baris dan posisi di segitiga dihitung mulai 0 — entri paling kiri baris n adalah C(n,0) = 1 — dan kalau kamu menghitung mulai 1, setiap entri akan meleset satu tempat.',
  ] as const,

  description:
    'Tebak dulu di peraga dan belah tim-timnya menurut Eka, lalu buka entri lain di segitiga. Setelah itu susun buktinya langkah demi langkah, uji pembelahan mana yang sah, lalu pakai rekurensinya.',

  nama: NAMA,

  potongan: [
    { id: 'tandai', teks: 'Tandai satu benda tertentu dari n benda — misalnya yang terakhir.' },
    { id: 'memuat', teks: 'Himpunan yang memuat benda itu: tinggal memilih k−1 benda dari n−1 sisanya, jadi ada C(n−1,k−1).' },
    { id: 'tidak', teks: 'Himpunan yang tidak memuat benda itu: semua k bendanya dipilih dari n−1 sisanya, jadi ada C(n−1,k).' },
    { id: 'lepas', teks: 'Setiap himpunan masuk tepat satu dari dua kasus itu — kasusnya lepas dan menutupi.' },
    { id: 'simpul', teks: 'Karena itu, menurut aturan penjumlahan, C(n,k) = C(n−1,k−1) + C(n−1,k).' },
    { id: 'pola', teks: 'Di setiap baris yang sudah ditulis, setiap entri memang jumlah dua entri di atasnya.' },
    { id: 'tanpa-lepas', teks: 'Jumlahkan saja kedua cacah — memeriksa tumpang-tindih tidak perlu karena rumusnya sudah cocok.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganPascal>[],

  kriteria: [
    { id: 'terakhir-pertama', teks: 'Memuat benda terakhir  /  memuat benda pertama' },
    { id: 'keduanya', teks: 'Memuat benda pertama DAN terakhir  /  tidak memuat keduanya' },
    { id: 'terakhir', teks: 'Memuat benda terakhir  /  tidak memuat benda terakhir' },
  ] as const satisfies readonly OpsiKriteria[],

  numPrompt: `Baris 6 segitiga Pascal adalah ${BARIS_6.join('  ')}. Tanpa menulis daftar apa pun, berapa C(7,2) — entri baris 7 di posisi 2 (keduanya dihitung mulai 0)?`,
  numN: 7,
  numK: 2,

  explanation:
    'Bukti ini tidak pernah memakai angka segitiga yang sudah ditulis — ia berlaku untuk n berapa pun, termasuk baris yang belum pernah ditulis siapa pun. Kuncinya ada di satu langkah yang mudah dilompati: kedua kasus lepas dan menutupi. Pembelahan "memuat terakhir / memuat pertama" gagal di dua arah sekaligus — ada himpunan yang terhitung dua kali dan ada yang terlewat — dan menjumlahkannya akan memberi bilangan yang salah dengan tenang, seperti di C19. Rekurensi juga bukan sekadar cara menghitung yang lebih lambat: C(7,2) = 6 + 15 = 21 didapat dari baris 6 tanpa daftar, dan alasannya adalah bukti tadi.',
} as const
