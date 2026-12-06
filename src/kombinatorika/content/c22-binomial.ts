import type { OpsiAsal } from '../components/PilihKurungExercise.js'
import type { HasilIsianSym } from '../components/IsianSymExercise.js'
import { periksaNumBinomial, periksaSymBinomial } from '../lib/binomial.js'
import { hitungKombinasi } from '../lib/kelas-susunan.js'

/**
 * Lesson keduapuluh dua proyek belajar-matematika -- node kom.C22 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): teorema binomial sebagai pencacahan suku. Rezim
 * PS + AX ⚠, aktivitas menghitung. Instrumen STRUK (gerbang pertama, node
 * ⚠) / SYM (domain a, b ∈ ℝ) / NUM.
 *
 * Prasyarat luar mat.N20 dan X8 [luar/wajib] tidak dijembatani (keputusan
 * 2026-12-02: alat) -- utang di README; prosa mengandaikan siswa tahu
 * a·a = a². Miskonsepsi #2 korpus, (a+b)² = a² + b² ("ilusi linearitas,
 * wujud keempat"), dikenali SYM secara khusus. Miskonsepsi #4 (suku
 * dihitung mulai k = 1) dikenali NUM.
 */

const N_STRUK = 4
const K_STRUK = 2
const N_NUM = 7
const K_NUM = 2

export const lessonC22 = {
  title: 'Teorema Binomial: Koefisien sebagai Cacah',
  judulLatihan: 'Latihan: Koefisien Itu Mencacah Apa?',

  peraga: {
    label: 'Peraga: Delapan Kartu, Empat Lajur',
    pemicu: 'Setiap kartu di bawah adalah satu suku jabaran (a+b)(a+b)(a+b) sebelum apa pun digabungkan; warna huruf menunjukkan kurung asalnya. Kalau suku sejenis dikumpulkan, berapa koefisien a²b?',
    opsiTebakan: [1, 2, 3, 4],
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Apa yang sebenarnya terjadi saat (a+b) dikalikan dengan dirinya sendiri?',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan kamu lihat: setiap suku hasil kali lahir dari satu keputusan per kurung, ambil a atau ambil b. Tiga kurung, dua pilihan masing-masing — 2 × 2 × 2 = 8 suku, persis aturan perkalian C03. Suku "aba" berarti: a dari kurung pertama, b dari kurung kedua, a dari kurung ketiga.',
    'Lalu suku sejenis berkumpul. "aab", "aba", dan "baa" semuanya a²b — jadi koefisien a²b adalah 3, karena lajurnya berisi TIGA kartu. Dan berapa banyak suku dengan tepat k huruf b? Sebanyak cara memilih k kurung (dari n) yang menyumbang b: C(n,k). Itulah teorema binomial: koefisien a^(n−k) b^k di (a+b)ⁿ adalah C(n,k) — bukan karena ia "ada di segitiga Pascal", tetapi karena ia MENCACAH sesuatu. Bahwa angkanya sama dengan segitiga adalah akibat, bukan sebab.',
    'Dua hal kecil yang sering tergelincir. Pertama, (a+b)² BUKAN a² + b²: jabarannya punya empat suku — aa, ab, ba, bb — dan dua yang di tengah tidak hilang. Kedua, di setiap suku pangkat a dan b selalu berjumlah n: kalau b naik satu, a turun satu. Dan sukunya diberi nomor mulai k = 0 (a pangkat n, tanpa b) — seperti baris dan posisi di segitiga. Peraga di bawah memperlihatkan hal yang sama untuk n lain.',
  ] as const,

  description:
    'Tebak dulu di peraga dan kumpulkan kartu sukunya, lalu lihat 2ⁿ suku untuk n lain. Setelah itu temukan sendiri setiap suku yang menyusun satu koefisien, tulis jabaran (a+b)⁴, lalu hitung satu koefisien tanpa menjabarkan.',

  strukN: N_STRUK,
  strukK: K_STRUK,

  opsiAsal: [
    {
      id: 'pascal',
      teks: `Angka di baris ${N_STRUK} segitiga Pascal, posisi ${K_STRUK}`,
      benar: false,
      pesan: `Angkanya memang ${hitungKombinasi(N_STRUK, K_STRUK)} — tapi itu tempat kamu bisa MENEMUKAN angkanya, bukan ASAL-nya. Lihat daftar yang baru kamu buat: apa yang sebenarnya dihitung?`,
    },
    { id: 'pangkat', teks: 'Hasil kali pangkat a dan pangkat b ditambah dua', benar: false, pesan: 'Kebetulan 2 × 2 + 2 = 6, tapi coba a³b di (a+b)⁴: 3 × 1 + 2 = 5, padahal koefisiennya 4.' },
    { id: 'cara-pilih', teks: `Banyak cara memilih ${K_STRUK} kurung dari ${N_STRUK} yang menyumbang b — C(${N_STRUK},${K_STRUK})`, benar: true },
    { id: 'jumlah', teks: `Banyak kurung ditambah pangkat b: ${N_STRUK} + ${K_STRUK}`, benar: false, pesan: 'Kebetulan 4 + 2 = 6. Untuk a³b: 4 + 1 = 5, padahal koefisiennya 4.' },
  ] as const satisfies readonly OpsiAsal[],

  symPrompt: 'Tulis jabaran lengkap (a+b)⁴ sebagai jumlah suku-suku — tanpa tanda kurung yang dipangkatkan. Mesin memeriksanya di banyak pasangan bilangan real a, b.',

  periksaSym: (input: string): HasilIsianSym => {
    const { status, hasil } = periksaSymBinomial(input, 4)
    const pesan: Record<typeof status, string> = {
      benar: 'Setara dengan (a+b)⁴ di setiap titik yang diperiksa, dan sudah berupa jumlah suku.',
      'belum-dijabarkan': 'Nilainya memang sama dengan (a+b)⁴ — tapi masih ada kurung berisi penjumlahan. Jabarkan sampai tiap suku hanya perkalian a dan b.',
      'ilusi-linear': 'a⁴ + b⁴ hanya memuat dua dari enam belas suku: aaaa dan bbbb. Suku-suku campuran seperti aabb tidak hilang — justru merekalah sebagian besar jabarannya.',
      'tidak-setara': 'Belum setara dengan (a+b)⁴. Periksa koefisiennya: berapa banyak suku dengan tepat k huruf b?',
      'tak-terbaca': `Ekspresinya belum bisa dibaca: ${hasil.detail ?? ''}`,
      'peubah-asing': 'Pakai hanya a dan b.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  numPrompt: `Tanpa menjabarkan: berapa koefisien a⁵b² di (a+b)⁷?`,
  numTarget: hitungKombinasi(N_NUM, K_NUM),
  umpanBalikNum: (x: number): string | null =>
    periksaNumBinomial(x, N_NUM, K_NUM) === 'geser-satu'
      ? 'Itu koefisien suku tetangga — mungkin pangkat b-nya meleset satu, atau suku dihitung mulai 1. Suku a⁵b² mengambil b dari berapa kurung?'
      : null,

  explanation:
    'Koefisien a⁵b² di (a+b)⁷ adalah banyak cara memilih 2 kurung (dari 7) yang menyumbang b: C(7,2) = 21. Tidak perlu segitiga, tidak perlu menjabarkan — cukup bertanya apa yang dicacah. Itu juga sebabnya (a+b)ⁿ dan segitiga Pascal bukan dua fakta yang harus dihafal terpisah: keduanya mencacah cara memilih k dari n, jadi wajib sama, persis seperti dua cara mencacah di C17. Dan (a+b)² ≠ a² + b² bukan aturan yang perlu diingat, melainkan akibat langsung: suku ab dan ba ada, dan ada dua.',
} as const
