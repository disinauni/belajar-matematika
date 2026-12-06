import type { KriteriaDadu } from '../lib/komplemen.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson kedelapan proyek belajar-matematika -- node kom.C08 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C04 [wajib], C03 [wajib]; geo.G20 [luar/memperkuat]; X14
 * [luar/wajib]. Node ini MENUTUP Segmen A (C01-C08) dan adalah yang paling
 * sederhana sejauh ini -- korpus menandainya "Murah", hanya PRED/NUM/PG,
 * nol pohon/MANIP/STRUK.
 *
 * Skenario utama (4 lemparan, cari 1 sisi) BUKAN sembarang -- k=4 adalah
 * titik crossover PERSIS tempat "paling sedikit satu 6" berbalik dari
 * minoritas jadi mayoritas ((5/6)^k<0.5 baru mulai di k>3.8). Edge
 * [analogi] ke geo.G20 (bukti tak-langsung) dan pointer maju ke C24/C35
 * SENGAJA tidak dikutip by-ID ke siswa -- metadata penulis korpus, bukan
 * konten pelajar.
 */
export const lessonC08 = {
  title: "Mencacah Lewat Komplemen ('Paling Sedikit Satu')",
  judulLatihan: 'Latihan: Prediksi, Batang Komplemen, Prediksi Angka, Pilihan Ganda',

  kriteriaUtama: { sisiDadu: 6, banyakLemparan: 4, banyakSisiDicari: 1 } as const satisfies KriteriaDadu,
  banyakLemparanMaks: 10,

  peraga: {
    label: 'Peraga: Semua Hasil Lemparan',
    pemicu: 'Sebuah dadu dilempar 4 kali. Mana yang lebih banyak: hasil yang memuat paling sedikit satu angka 6, atau hasil yang tidak memuat angka 6 sama sekali?',
  },

  /** Pengait di atas latihan (#84): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Sebuah dadu dilempar empat kali. Kamu menang kalau angka 6 muncul paling sedikit sekali.',

  /** Prosa "yang barusan terjadi" (#84), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'Persegi hijau tadi adalah semua hasil tanpa angka 6, dan bentuknya rapi karena setiap lemparan punya 5 pilihan: 5 × 5 × 5 × 5 = 625, cukup satu perkalian. Bentuk L di tepinya adalah hasil yang memuat paling sedikit satu 6. Menghitung L itu langsung berarti menjumlahkan empat kasus: tepat 1 dadu 6, tepat 2, tepat 3, tepat 4. Jauh lebih gampang mengambil semuanya lalu mengurangi perseginya: 1.296 − 625 = 671.',
    'Perhatikan alasannya: kebalikan (komplemen) dipakai BUKAN karena bagiannya kebetulan lebih kecil, melainkan karena ia LEBIH GAMPANG DIHITUNG. "Tidak pernah muncul 6" adalah satu syarat yang menjadi satu perkalian bersih; "muncul paling sedikit sekali" adalah banyak kasus.',
    'Ingkaran (negasi) dari "paling sedikit satu dadu menunjukkan angka 6" itu BUKAN "ada dadu yang tidak menunjukkan angka 6". Ingkarannya adalah "TIDAK ADA dadu yang menunjukkan angka 6" — tidak satupun, sama sekali. Ini kesalahan logika, bukan kesalahan berhitung, dan gampang lolos karena keduanya terdengar mirip.',
    '"Sisanya" cuma bermakna kalau kamu sudah menyatakan sisa dari APA. Semesta (seluruh kemungkinan hasil) harus dihitung dan ditulis dulu — baru "tidak memenuhi" dan "memenuhi" masing-masing punya arti sebagai bagian darinya. Perhatikan batang di bawah: semesta selalu ditampilkan duluan, sebelum pembagian dua bagiannya.',
    'Terakhir, ini mirip satu trik lain yang mungkin sudah kamu temui: membuktikan sesuatu dengan menunjukkan kebalikannya MUSTAHIL (kontradiksi). Di sini BUKAN itu — kebalikannya tidak perlu mustahil, ia cuma perlu LEBIH GAMPANG DICACAH. Tidak ada yang dibantah di sini, cuma dikurangkan.',
  ] as const,

  description:
    'Tebak dulu mana yang lebih banyak, lalu warnai hasil tanpa angka 6 di persegi seluruh hasil. Sesudahnya batang komplemen terbuka: ubah banyak lemparan dan lihat pembagiannya berubah. Lalu prediksi angka untuk skenario baru, dan selesaikan satu soal logika.',

  predPrompt:
    'Sebuah dadu dilempar 4 kali. Menurutmu, bagian mana yang LEBIH KECIL: hasil yang "paling sedikit satu lemparan menunjukkan angka 6", atau hasil yang "tidak ada satupun lemparan menunjukkan angka 6"?',
  predOpsi: [
    { id: 'tidak-memenuhi', teks: 'Tidak ada 6 sama sekali (lebih kecil)', benar: true },
    { id: 'memenuhi', teks: 'Paling sedikit satu 6 (lebih kecil)', benar: false },
  ] as const satisfies readonly OpsiPG[],

  numPrompt:
    'Sebuah dadu dilempar 3 kali. Berapa banyak hasil yang PALING SEDIKIT SATU lemparannya menunjukkan angka genap (2, 4, atau 6)?',
  numTarget: 189,

  pgPrompt: 'Ingkaran (negasi) yang benar dari "paling sedikit satu dadu menunjukkan angka 6" adalah...',
  pgOpsi: [
    { id: 'benar', teks: 'Tidak ada dadu yang menunjukkan angka 6', benar: true },
    { id: 'salah-negasi-sebagian', teks: 'Paling sedikit satu dadu tidak menunjukkan angka 6', benar: false },
    { id: 'salah-palingbanyak', teks: 'Paling banyak satu dadu menunjukkan angka 6', benar: false },
    { id: 'salah-semua', teks: 'Semua dadu menunjukkan angka 6', benar: false },
  ] as const satisfies readonly OpsiPG[],

  hints: [
    'Hitung dulu semesta (seluruh hasil lemparan yang mungkin). Lalu hitung yang TIDAK memenuhi — itu yang lebih gampang, karena cuma satu syarat ("tidak pernah muncul"), bukan banyak kasus ("muncul 1x, 2x, 3x, 4x").',
    'Untuk 4 lemparan dadu: setiap lemparan yang "tidak menunjukkan 6" punya 5 kemungkinan. Kalikan sebanyak lemparannya.',
  ] as const,

  explanation:
    'Batang di atas menunjukkan sesuatu yang mengejutkan: untuk 4 lemparan, "paling sedikit satu 6" (671) sebenarnya LEBIH BESAR dari "tidak ada 6 sama sekali" (625) — kebalikan dari intuisi banyak orang bahwa dapat angka 6 itu "jarang". Tapi perhatikan: kita tetap menghitung lewat komplemen di sini, BUKAN karena hasilnya kebetulan lebih kecil (di skenario ini malah TIDAK), melainkan karena komplemen selalu lebih gampang dihitung — cukup satu pangkat bersih (5⁴), dibanding menjumlah empat kasus terpisah. Jangan sampai tertukar: "lebih gampang dihitung" dan "hasilnya lebih kecil" adalah dua hal yang berbeda, dan soal ini sengaja dirancang supaya keduanya tidak selalu sejalan. Soal pilihan ganda tadi menguji sisi logikanya secara terpisah: ingkaran "paling sedikit satu" adalah "tidak ada satupun" — bukan "ada yang tidak", dan bukan "paling banyak satu". Simpan dua pelajaran ini terpisah: kapan memakai komplemen (soal kecakapan berhitung) dan bagaimana menegasikannya dengan benar (soal logika) — keduanya sering dibutuhkan bersamaan, tapi keduanya bukan hal yang sama.',
} as const
