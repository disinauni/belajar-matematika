import type { Pembatasan } from '../lib/pembatasan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketujuh proyek belajar-matematika -- node kom.C07 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C03 [wajib], C06 [wajib]; C02 [memperkuat]. Node ini MENUTUP
 * Segmen A (C01-C08) dan menepati janji C03 sendiri: edge
 * [membatasi-validitas] C03->C07, waktu_pengungkapan "di node yang sama,
 * bukan ditunda" -- janji itu sudah tertulis di explanation C03, dan
 * ditepati di sini.
 *
 * Skenario PG (angka 3-digit tidak dimulai 0, distraktor "kalikan lalu
 * bagi 10") BUKAN karangan -- itu contoh ilustratif LITERAL miskonsepsi
 * #3 korpus sendiri.
 */
export const lessonC07 = {
  title: 'Batasan yang Mengubah Banyaknya Pilihan di Langkah Berikutnya',
  judulLatihan: 'Latihan: Saklar Urutan, Susun, Prediksi, Pilihan Ganda, Potong Cabang',

  pembatasan: {
    orang: ['Ani', 'Budi', 'Cici'],
    kursi: ['Kiri', 'Tengah', 'Kanan'],
    orangTerlarang: 'Ani',
    kursiTerlarang: 'Kanan',
  } as const satisfies Pembatasan,

  manipUrutanKursi: ['Kiri', 'Kanan', 'Tengah'] as const,

  pembuka: [
    'Bayangkan kamu menghitung dengan cara ini: "anggap saja tidak ada batasan, hitung semuanya, lalu kurangi yang melanggar aturan di akhir." Cara ini KADANG memberi jawaban yang benar, dan kadang tidak — dan yang membuatnya berbahaya, kamu tidak akan tahu kamu sedang berada di kasus yang mana sampai kamu sudah tahu jawabannya lewat cara lain.',
    'Ingat peringatan di C03: aturan perkalian cuma berlaku kalau banyaknya pilihan di setiap langkah TIDAK berubah, apa pun yang dipilih di langkah sebelumnya. Batasan bisa melanggar syarat itu diam-diam — kalau langkah yang PALING DIBATASI tidak diisi lebih dulu, langkah-langkah sesudahnya bisa punya jumlah pilihan yang berbeda-beda tergantung jalur, dan aturan perkalian tidak lagi berlaku begitu saja. Lesson ini adalah saat peringatan itu terjadi sungguhan — bukan diceritakan, tapi ditunjukkan lewat pohonnya sendiri.',
    'Ada satu teknik yang sering diajarkan untuk soal "angka tidak boleh dimulai 0": kalikan semua posisi seolah bebas, lalu bagi 10. Teknik ini TIDAK bisa diandalkan — ia kebetulan cocok untuk sebagian bentuk soal dan gagal untuk yang lain, karena ia tidak benar-benar mengurus DI MANA batasannya berlaku.',
    'Satu catatan jujur: kalau ada LEBIH DARI SATU batasan sekaligus, efeknya TIDAK bisa begitu saja dikalikan bersama — itu soal yang lebih rumit dari yang dibahas di sini. Lesson ini sengaja berhenti di SATU batasan supaya batasnya sendiri bisa dinyatakan jujur, bukan diam-diam dilewati.',
  ] as const,

  description:
    'Coba pindahkan saklar urutan di bawah dan lihat pohonnya berubah — satu urutan membuat setiap cabang seragam, satu lagi tidak (perhatikan cabang/daun putus-putus: itu yang dilarang, tetap terlihat, tidak dihapus). Susun urutan pengisian kursimu sendiri, prediksi, kerjakan pilihan ganda, lalu potong sendiri cabang yang terlarang pada pohon penuh.',

  strukSeed: 1,

  numPrompt:
    'Berapa banyak angka 4-digit (dari digit 0-9, boleh berulang) yang TIDAK dimulai dengan angka 0?',
  numTarget: 9000,

  pgPrompt:
    'Berapa banyak angka 3-digit (dari digit 0-9, boleh berulang) yang TIDAK dimulai dengan angka 0?',
  pgOpsi: [
    { id: 'benar', teks: '900', benar: true },
    { id: 'salah-lupa-batasan', teks: '1000', benar: false },
    { id: 'salah-bagi-10', teks: '100', benar: false },
    { id: 'salah-generalisasi', teks: '729', benar: false },
  ] as const satisfies readonly OpsiPG[],

  hints: [
    'Isi dulu posisi yang PALING dibatasi (posisi pertama, tidak boleh 0) — baru posisi lainnya, yang tidak dibatasi apa pun.',
    'Kalau posisi pertama diisi duluan, berapa pilihan yang tersisa untuk posisi itu? Berapa pilihan untuk posisi-posisi sesudahnya, apa pun yang dipilih di posisi pertama?',
  ] as const,

  explanation:
    'Mengisi kursi/posisi yang PALING dibatasi terlebih dulu adalah satu-satunya cara yang menjamin cabang tetap seragam di setiap level sesudahnya — begitu itu terjadi, aturan perkalian (C03) kembali berlaku dengan sah. Kalau kamu mengisi posisi yang bebas dulu, sebagian jalur akan berakhir di jalan buntu (Ani terpaksa jadi satu-satunya kandidat untuk kursi yang justru melarangnya) — pohon yang baru kamu potong menunjukkan persis 2 dari 6 cabang itu, dan setelah dipotong, sisanya cocok dengan hitungan 3!−2!=4. Soal pilihan ganda menunjukkan arah yang sama pada angka: "kalikan semua lalu bagi 10" memberi 100 — angka itu SALAH karena dua alasan sekaligus (ia hasil teknik yang keliru, DAN kebetulan persis jumlah yang seharusnya DIKECUALIKAN, bukan yang diminta). Ingat peringatan C03: syarat aturan perkalian akan dilanggar diam-diam suatu saat — ini saat itu terjadi, dan sekarang kamu tahu cara mengenalinya: isi yang paling terbatas duluan.',
} as const
