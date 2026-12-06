import type { HasilIsianSym } from '../components/IsianSymExercise.js'
import { kaliDicacahOrde, periksaSymIE } from '../lib/inklusi-eksklusi.js'
import type { CacahWilayah } from '../lib/inklusi-eksklusi.js'

/**
 * Lesson keduapuluh tiga proyek belajar-matematika -- node kom.C23 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): inklusi-eksklusi. Rezim PS + PM ⚠, aktivitas
 * menghitung. Instrumen STRUK (gerbang pertama, node ⚠) / SYM ringan /
 * NUM / MANIP. Prasyarat C04, C19 [wajib]; X14 [luar/wajib] dicatat
 * sebagai utang (keputusan 2026-12-02); S01 [memperkuat] tak dibutuhkan.
 *
 * mis.kasus-tidak-lepas -- lahir di C04, muncul di C20, DIBUNUH di sini
 * (korpus §: "tempat harga dari irisan yang diabaikan menjadi terlihat").
 *
 * ⚠ korpus: "rumus dua dan tiga himpunan mudah dihafal, dan NUM tidak
 * membedakan hafalan dari pemahaman sampai himpunannya empat" -- jadi NUM
 * di sini bertanya tentang wilayah di EMPAT himpunan: pola ± sampai
 * irisan-tiga mencacahnya 4 − 6 + 4 = 2 kali (diverifikasi di test).
 */

const NAMA = ['Musik', 'Olahraga', 'Seni'] as const
// Klub 12 / 10 / 8, pasangan 5 / 4 / 3, ketiganya 2 -> gabungan 20 (test).
const WILAYAH_KLUB: CacahWilayah = { 1: 5, 2: 4, 4: 3, 3: 3, 5: 2, 6: 1, 7: 2 }

export const lessonC23 = {
  title: 'Inklusi–Eksklusi: Membuang yang Terhitung Dua Kali',
  judulLatihan: 'Latihan: Setiap Wilayah Tepat Sekali',

  peraga: {
    label: 'Peraga: Berapa Kali Tiap Wilayah Tercacah?',
    pemicu: '12 siswa ikut Musik, 10 Olahraga, 8 Seni. Ketiga suku tunggal sudah menyala: 12 + 10 + 8 = 30, dan angka ×n di tiap wilayah menunjukkan berapa kali wilayah itu sudah tercacah. Berapa siswa yang ikut minimal satu ekskul?',
    opsiTebakan: [18, 20, 24, 30],
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Sebuah kelas punya tiga ekskul, dan sebagian siswa ikut lebih dari satu.',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Menjumlahkan 12 + 10 + 8 = 30 adalah pencacahan berlebih ala C19: siswa yang ikut dua ekskul terhitung dua kali, yang ikut ketiganya terhitung tiga kali. Dan 30 tidak kelihatan aneh.',
    'Perbaikannya bertahap. Kurangi setiap irisan dua himpunan — sekarang siswa yang ikut tepat dua ekskul kembali terhitung sekali. Tapi lihat apa yang terjadi pada siswa yang ikut KETIGANYA: ia ada di ketiga suku tunggal (+3) dan di ketiga suku irisan pasangan (−3). Ia jatuh ke 0 — hilang dari cacahan. Suku +|M∩O∩S| mengembalikannya. Itulah seluruh alasan tanda ±: setiap suku memperbaiki cacah yang salah dari tahap sebelumnya, bukan pola yang dihafal.',
    'Ini juga akhir cerita "atau" dari C04: aturan penjumlahan hanya berlaku untuk kasus yang lepas. Kalau kasusnya beririsan, harga irisannya harus dibayar — dikurangi, lalu dikoreksi lagi. Rumusnya benar tepat ketika setiap wilayah tercacah tepat sekali, seperti yang barusan kamu capai di peraga.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu nyalakan suku demi suku sampai setiap wilayah tercacah tepat sekali. Setelah itu terangkan mengapa irisan-tiga ditambahkan kembali, tulis bentuk umumnya, uji pemahamanmu di empat himpunan, lalu susun Venn-mu sendiri.',

  nama: NAMA,
  wilayah: WILAYAH_KLUB,

  symPrompt:
    'Tulis |A∪B∪C| dengan a = |A|, b = |B|, c = |C|, p = |A∩B|, q = |A∩C|, r = |B∩C|, t = |A∩B∩C|.',

  periksaSym: (input: string): HasilIsianSym => {
    const { status, hasil } = periksaSymIE(input)
    const pesan: Record<typeof status, string> = {
      benar: 'Setara dengan bentuk inklusi–eksklusi untuk setiap nilai a, …, t yang diperiksa.',
      'irisan-tiga-dikurangi': 'Hampir — tapi t bertanda salah. Ingat tabelmu: setelah suku pasangan, wilayah tengah sudah 0. Mengurangi t membuatnya −1.',
      'irisan-tiga-lupa': 'Wilayah tengah masih tercacah 0 kali: setelah p, q, r dikurangi, siswa yang ikut ketiganya hilang. Apa yang mengembalikannya?',
      'atau-eksklusif': 'Itu hanya benar kalau tak ada yang ikut dua ekskul — "atau" dibaca eksklusif. Di soal ini irisannya ada.',
      'tidak-setara': 'Belum setara. Untuk tiap wilayah, hitung berapa kali bentukmu mencacahnya — harus tepat sekali.',
      'tak-terbaca': `Ekspresinya belum bisa dibaca: ${hasil.detail ?? ''}`,
      'peubah-asing': 'Pakai hanya a, b, c, p, q, r, t.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  numPrompt:
    'Sekarang ada EMPAT himpunan A, B, C, D. Dengan pola yang sama — tambah keempat suku tunggal, kurangi keenam irisan pasangan, tambah keempat irisan-tiga — berapa kali seseorang yang ada di KEEMPAT himpunan sudah tercacah?',
  numTarget: kaliDicacahOrde(4, 3), // 4 − 6 + 4 = 2
  umpanBalikNum: (x: number): string | null =>
    x === 1
      ? 'Itu jawaban hafalan: "polanya pasti membereskan". Hitung: ia ada di berapa suku tunggal, berapa irisan pasangan, berapa irisan-tiga?'
      : x === 0
        ? 'Hitung tiap tahap: ia ada di 4 suku tunggal, di C(4,2) irisan pasangan, dan di C(4,3) irisan-tiga.'
        : null,

  targetManip: 10,

  explanation:
    'Di empat himpunan, orang yang ada di keempatnya tercacah 4 − 6 + 4 = 2 kali setelah irisan-tiga — jadi irisan-empat harus DIKURANGI. Siapa pun yang menghafal "+, −, +" berhenti di sini; siapa pun yang menghitung "berapa kali wilayah ini sudah tercacah" tahu persis langkah berikutnya, untuk himpunan sebanyak apa pun. Rumus inklusi–eksklusi bukan pola tanda; ia catatan pembukuan yang menjamin setiap wilayah tercacah tepat sekali — dan karena itu ia selalu sama dengan jumlah wilayahnya, seperti yang kamu lihat di setiap susunan tadi.',
} as const
