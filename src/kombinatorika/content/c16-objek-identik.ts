import { hitungFaktorial } from '../lib/faktorial.js'
import { hitungSusunanIdentik } from '../lib/objek-identik.js'
import type { ChipPembagi } from '../lib/objek-identik.js'

/**
 * Lesson keenambelas proyek belajar-matematika -- node kom.C16 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), node TERAKHIR Segmen B. Prasyarat C14 [wajib], C09
 * [wajib], C11 [wajib]; mat.N03 [luar/memperkuat -- pecahan ekuivalen:
 * membagi yang sama besar] -- tak disurfacekan dengan nama node.
 *
 * Rezim PS + PM, ⚠ risiko_lolos_prosedural, aktivitas menghitung.
 * Instrumen NUM / STRUK / MANIP (literal korpus). Korpus: "rumus
 * multinomial dapat dihafal utuh; yang membedakan adalah STRUK" -- jadi,
 * presedan C07/C11/C13, gerbang pertama STRUK, lalu NUM, lalu MANIP.
 * DRAG tuntas yang korpus sebut "layak ditambahkan" (tapi tidak dicantumkan
 * karena V6) tidak dipasang; peraga sudah mengenumerasi kelompok sungguhan
 * untuk kata pendek.
 *
 * Kata NUM sengaja punya huruf kembar TIGA (KAKAK: K×3, A×2): miskonsepsi
 * "bagi dengan cacah" memberi 120/(3×2) = 20, bukan 10. Untuk kata yang
 * kembarnya cuma dua-dua, miskonsepsi itu tak terdeteksi (2 = 2!) --
 * peraga memperlihatkan persis itu lewat AABB vs AAAB.
 */

const KATA_STRUK = 'KAKATUA'
const KATA_NUM = 'KAKAK'

export const lessonC16 = {
  title: 'Permutasi dengan Objek Identik',
  judulLatihan: 'Latihan: Satu Faktorial untuk Setiap Huruf Kembar',

  peraga: {
    label: 'Peraga: Huruf Kembar',
    kataAwal: 'AAAB',
    pemicu: 'Beri angka kecil pada setiap A di kata AAAB: A₁, A₂, A₃. Sekarang ada 24 susunan yang berbeda. Kalau angka kecilnya dihapus, tinggal berapa susunan yang berbeda?',
    opsiTebakan: [3, 4, 6, 8, 12, 24],
  },

  /** Pengait di atas latihan (#86): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Di sebuah kata dengan huruf kembar, menukar dua huruf yang sama tidak mengubah apa pun yang terbaca.',

  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan terjadi adalah keputusan C09 lagi: begitu angka kecilnya dihapus, A₁A₂A₃B dan A₃A₁A₂B terbaca sama persis, AAAB. Kartunya tidak hilang; semua susunan yang kini terbaca sama berkumpul di satu lajur.',
    'Lalu pembagiannya persis C14: setiap lajur berisi susunan yang hanya berbeda dalam cara menukar salinan-salinan huruf yang sama. Dua salinan A bisa ditukar dengan 2! cara; tiga salinan dengan 3! = 6 cara — BUKAN 3. Itulah kenapa setiap lajur AAAB berisi 6, dan 24 susunan tinggal 4.',
    'Kalau ada dua huruf yang kembar, misalnya AABB, salinan A hanya bertukar dengan sesama A dan salinan B dengan sesama B. Banyak cara menukar keduanya adalah 2! × 2! — hasil kali, satu faktorial untuk setiap kelompok. Jadi rumus ini bukan benda baru: ia C14 yang dijalankan sekali untuk setiap huruf kembar.',
    'Satu peringatan halus. Untuk AABB, membagi dengan "banyaknya" (2 × 2) dan dengan faktorialnya (2! × 2!) memberi angka yang sama, karena 2 = 2!. Itulah kenapa kesalahan ini bisa bertahan lama tanpa ketahuan — sampai muncul tiga huruf kembar, seperti AAAB tadi. Dan "identik" di sini berarti benar-benar tak bisa dibedakan dalam soal itu, bukan sekadar "mirip".',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu matikan saklar salinan dan lihat kartu yang terbaca sama berkumpul di satu lajur; setelah itu coba kata lain. Lalu susun pembaginya sendiri, hitung satu kata, dan ubah sebuah kata sampai banyak susunannya tepat 60.',

  pilihanKata: ['AAB', 'AAAB', 'AABB', 'ABC'] as const,

  kataStruk: KATA_STRUK,
  bankStruk: [
    { id: '2f', nilai: 2, faktorial: true },
    { id: '3f', nilai: 3, faktorial: true },
    { id: '5f', nilai: 5, faktorial: true },
    { id: '7f', nilai: 7, faktorial: true },
    { id: '2', nilai: 2, faktorial: false },
    { id: '3', nilai: 3, faktorial: false },
  ] as const satisfies readonly ChipPembagi[],

  numPrompt: `Ada berapa susunan huruf yang berbeda dari kata ${KATA_NUM}?`,
  numTarget: hitungSusunanIdentik(KATA_NUM), // 10

  manipKataAwal: 'KUCING',
  manipTarget: 60,

  explanation: `Permutasi dengan objek identik adalah C14 yang dijalankan berulang: susun dulu semua salinan seolah berbeda (n!), lalu untuk setiap huruf kembar, bagi dengan banyak cara menukar salinannya — faktorial dari banyaknya, bukan banyaknya itu sendiri. Untuk ${KATA_STRUK}, itu ${hitungFaktorial(7)} ÷ (2! × 3!) = ${hitungSusunanIdentik(KATA_STRUK)}. Untuk ${KATA_NUM}, jawaban yang benar ${hitungSusunanIdentik(KATA_NUM)}; membagi dengan 3 × 2 memberi 20, dan membagi sekali dengan 5! memberi 1 — dua angka yang terdengar wajar tapi salah. Dengan ini Segmen B selesai: sejak C09 kamu memutuskan apa yang "dianggap sama", dan sejak C14 kamu tahu kenapa membagi itu sah — karena kelompok-kelompoknya sama besar.`,
} as const
