import type { SituasiPercabangan } from '../lib/percabangan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson kelima proyek belajar-matematika -- node kom.C05 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C03 [wajib], C04 [wajib]; mat.N22 [luar/wajib]. Korpus
 * menyebut ini "⚠ paling murni di seluruh korpus" -- salah pilih operasi
 * tetap menghasilkan angka wajar, nol sinyal kesalahan.
 *
 * Urutan PG1 (dan->kali benar) SEBELUM PG2 (atau->tambah benar) SENGAJA:
 * supaya refleks "tambah selalu benar" yang baru dibentuk STRUK langsung
 * dipatahkan lagi di PG1, bukan malah dikuatkan lebih dulu -- jangan
 * ditukar "demi simetri".
 */
export const lessonC05 = {
  title: 'Kapan Dikali, Kapan Ditambah — Struktur Soal, Bukan Kata Kunci',
  judulLatihan: 'Latihan: Pilih Struktur, Pilihan Ganda, Refleksi',

  situasi: {
    teks: 'Sebuah kafe menyediakan dua paket sarapan. Paket A punya 3 pilihan menu. Paket B punya 4 pilihan menu. Setiap pelanggan memilih SATU paket, lalu SATU menu dari paket itu. Berapa banyak pilihan pesanan yang mungkin?',
    labelKasus: ['Paket A', 'Paket B'],
    opsiPerKasus: [
      ['Nasi goreng', 'Bubur ayam', 'Roti bakar'],
      ['Teh', 'Kopi', 'Susu', 'Air putih'],
    ],
    benar: 'berkasus',
  } as const satisfies SituasiPercabangan,

  peraga: {
    label: 'Peraga: Kasir Kafe',
  },

  pembuka: [
    'Sejauh ini kamu punya dua alat: aturan perkalian (C03, untuk langkah berturut-turut yang saling bebas) dan aturan penjumlahan (C04, untuk kasus yang saling lepas). Pertanyaan yang belum dijawab: kalau bertemu soal baru, bagaimana kamu TAHU alat mana yang dipakai?',
    'Ada jalan pintas yang sering diajarkan: kalau soalnya pakai kata "dan", kalikan; kalau pakai kata "atau", tambahkan. Jalan pintas ini BENAR cukup sering sehingga terasa bisa diandalkan. Tapi ia bukan aturan sesungguhnya — ia cuma korelasi yang kebetulan sering cocok, dan soal yang dirancang untuk membedakan pemahaman sungguhan akan membuatnya gagal persis.',
    'Ada satu hal lagi yang mudah terlewat: sebuah soal tidak selalu punya SATU operasi. Bayangkan situasi yang berlapis — kamu pertama memilih salah satu dari beberapa KASUS, dan DI DALAM SETIAP kasus itu, ternyata masih ada langkah-langkah berurutan lagi yang harus dipilih. Soal seperti itu butuh penjumlahan DAN perkalian sekaligus, bukan salah satu.',
    'Di bawah ini ada satu situasi yang bisa digambar jadi DUA pohon: satu menafsirkannya sebagai langkah berurutan (kali), satu sebagai kasus (tambah). Tebak dulu, lalu buka keduanya satu per satu. Perhatikan baik-baik: yang benar BUKAN pohon dengan cacah daun yang lebih besar. Kamu harus membaca daunnya satu per satu dan bertanya: apakah bacaan itu masuk akal sebagai satu pesanan sungguhan?',
    'Terakhir, ini yang membuat lesson ini beda dari semua yang sebelumnya: kalau kamu salah pilih operasi di sini, jawabanmu akan tetap berupa angka yang terdengar wajar. Tidak akan ada lonceng peringatan otomatis. Satu-satunya cara memastikan diri sendiri adalah memeriksa strukturnya, bukan menerima begitu saja angka yang keluar.',
  ] as const,

  description:
    'Tebak dulu berapa pilihan pesanannya, lalu buka dua tafsiran situasi kafe itu satu per satu: berurutan dan berkasus. Pilih tafsiran yang benar-benar sesuai situasinya (bukan yang cacah daunnya lebih besar). Setelah itu, kerjakan dua soal pilihan ganda, lalu tuliskan alasanmu sendiri.',

  pg1Prompt:
    'Sebuah kafe menyediakan 2 pilihan roti DAN 3 pilihan isi. Setiap sandwich terdiri dari satu roti dan satu isi. Berapa banyak jenis sandwich berbeda yang bisa dibuat?',
  pg1Opsi: [
    { id: 'benar', teks: '6', benar: true },
    { id: 'salah-tambah', teks: '5', benar: false },
    { id: 'salah-roti', teks: '2', benar: false },
    { id: 'salah-isi', teks: '3', benar: false },
  ] as const satisfies readonly OpsiPG[],

  pg2Prompt:
    'Sebuah kafe menyediakan paket roti (2 pilihan) ATAU paket isi-saja (3 pilihan) — pelanggan memilih SATU dari kedua jenis paket itu. Berapa banyak pilihan paket yang mungkin?',
  pg2Opsi: [
    { id: 'benar', teks: '5', benar: true },
    { id: 'salah-kali', teks: '6', benar: false },
    { id: 'salah-roti', teks: '2', benar: false },
    { id: 'salah-isi', teks: '3', benar: false },
  ] as const satisfies readonly OpsiPG[],

  refleksiPrompt:
    'Tuliskan dengan kata-katamu sendiri: mengapa situasi kafe di atas (Paket A / Paket B) berkasus, bukan berurutan? Coba jelaskan lewat perilaku pelanggan sungguhan — bisakah satu pesanan sekaligus "dari Paket A" dan "dari Paket B"? — bukan cuma lewat kata "paket" atau "menu" dalam soalnya.',

  hints: [
    'Bisakah satu pelanggan memesan sekaligus dari Paket A dan Paket B dalam satu pesanan? Kalau tidak bisa, itu tanda kasus, bukan langkah berurutan.',
    'Baca satu daun dari pohon "Berurutan" dengan lantang. Apakah kalimatnya masuk akal sebagai satu pesanan sungguhan, atau malah kontradiktif?',
  ] as const,

  explanation:
    'Tafsiran "Berkasus" benar karena memilih paket dan memilih menu BUKAN dua langkah berturut-turut yang bebas — begitu pelanggan memilih Paket A, pilihan menunya TERBATAS pada menu Paket A saja, bukan gabungan keduanya. Itulah sebabnya jawabannya 3+4=7, bukan 3×4=12: setiap daun di pohon "Berurutan" yang berbunyi "Paket A: ... + Paket B: ..." sebenarnya menggambarkan pesanan yang tidak mungkin ada. Perhatikan juga: soal pilihan ganda tadi kata-katanya nyaris identik, tapi satu butuh perkalian (karena roti dan isi benar-benar dipilih berurutan, bebas satu sama lain) dan satu butuh penjumlahan (karena kedua paket saling eksklusif) — heuristik "dan=kali, atau=tambah" kebetulan cocok pada kedua soal itu, tapi kecocokan itu bukan alasan sebenarnya; alasan sebenarnya selalu ada di struktur situasinya. Satu catatan jujur soal langkah refleksi terakhir: sistem ini TIDAK memeriksa apakah alasan yang kamu tulis benar-benar tepat — itu sesuatu yang cuma bisa dinilai manusia. Selesainya langkah itu cuma menandakan kamu sudah menuliskan sesuatu, bukan bukti bahwa penalaranmu sudah teruji. Latihan menulis alasan itu sendiri tetap bernilai, terlepas dari siapa yang membacanya nanti.',
} as const
