import type { Pengambilan } from '../lib/pengambilan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson keenam proyek belajar-matematika -- node kom.C06 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C03 [wajib]; X3 [luar/wajib]. Korpus menyebut spesifikasi asli
 * node ini (NUM, PG, MANIP) sebagai SATU-SATUNYA dari 40 node yang GAGAL
 * memenuhi aturan validasi V7 korpus sendiri (tidak satu instrumen pun
 * berkuantifikasi) -- implementasi ini mengikuti perbaikan yang
 * korpus usulkan sendiri: instrumen DRAG(cakupan:tuntas) ditambahkan,
 * digabung ke KesetaraanExercise bersama MANIP.
 *
 * Skenario PG (kunci loker 3 digit, 10^3 vs 10x9x8) BUKAN karangan --
 * itu contoh ilustratif LITERAL yang dipakai korpus sendiri untuk
 * miskonsepsi #3.
 */
export const lessonC06 = {
  title: 'Pemilihan dengan Pengembalian vs Tanpa Pengembalian',
  judulLatihan: 'Latihan: Saklar, Prediksi, Pilihan Ganda, Kesetaraan',

  pengambilanUtama: { n: 4, k: 2 } as const satisfies Pengambilan,

  peraga: {
    label: 'Peraga: Ambil dari Kotak',
    pemicu: 'Kotak berisi 4 bola bernomor. Kamu mengambil 2 kali, satu per satu, tanpa mengembalikan bolanya. Ada berapa urutan pengambilan yang mungkin?',
  },

  pembuka: [
    'Di C03 kamu menemukan aturan perkalian untuk langkah-langkah berturut-turut yang BEBAS satu sama lain — jumlah pilihan di setiap langkah tidak berubah, apa pun yang dipilih sebelumnya. Sekarang: bagaimana kalau langkahnya TIDAK bebas, karena setiap kali kamu mengambil sesuatu, ia benar-benar hilang dari yang tersisa?',
    '"Tanpa pengembalian" BUKAN berarti "kurangi satu di setiap langkah, tanpa kecuali". Yang benar: setiap kali kamu mengambil sesuatu, ia hilang dari HIMPUNAN TEMPAT KAMU MENGAMBIL. Coba sendiri di peraga di bawah: ambil bola dari kotak. Kalau bolanya tidak dikembalikan, bola itu benar-benar hilang dari kotak, dan pengambilan kedua hanya bisa memilih dari yang tersisa. Itu bukan aturan abstrak, tapi akibat langsung dari bola pertama yang sudah diambil dan belum dikembalikan.',
    'Ini juga meluruskan sesuatu yang mirip pelajaran sebelumnya (C05): kata-kata seperti "diambil sekaligus" atau "diambil satu per satu" TIDAK menentukan sendiri apakah situasinya dengan atau tanpa pengembalian — keduanya bisa memodelkan situasi yang persis sama. Yang menentukan adalah strukturnya: apakah sesuatu yang sudah diambil bisa terambil lagi atau tidak, bukan cara soal itu dikalimatkan.',
    'Satu lagi yang penting: nᵏ (dengan pengembalian) dan n(n−1)…(n−k+1) (tanpa pengembalian) BUKAN "beda sedikit". Untuk kunci loker 3 digit dari 0-9, dengan pengembalian ada 10³=1000 kombinasi, tanpa pengembalian cuma 10·9·8=720 — beda 280, dan celah itu makin lebar kalau n atau k membesar.',
    'Terakhir, satu pengamatan jujur: memang benar bahwa pengembalian biasanya menghasilkan angka LEBIH BESAR (untuk pengambilan lebih dari satu kali). Tapi itu AKIBAT, bukan DEFINISI. Kalau kamu mengira "pengembalian = angka lebih besar" adalah ATURANNYA, kamu akan kesulitan di soal yang dirancang khusus untuk menguji pemahaman sungguhan, bukan sekadar pola yang kebetulan sering benar.',
  ] as const,

  description:
    'Tebak dulu, lalu ambil bola sendiri dari kotak dan lihat pohonnya tumbuh dari urutan yang kamu dapat; balik saklarnya untuk membandingkan dengan pengembalian. Setelah itu, prediksi hasil untuk skenario baru, kerjakan satu soal pilihan ganda, lalu coba cari nilai n yang membuat kedua cara menghasilkan angka sama — dan uji kesimpulanmu secara menyeluruh.',

  numPrompt:
    'Bayangkan kotak berisi 5 bola bernomor, dan kamu mengambil 3 kali TANPA pengembalian (satu per satu, tanpa mengembalikan). Berapa banyak urutan pengambilan yang mungkin?',
  numTarget: 60,

  pgPrompt:
    'Sebuah kunci loker terdiri dari 3 digit angka (0-9), dan digitnya BOLEH berulang (misalnya "1-1-2" adalah kunci yang sah). Berapa banyak kombinasi kunci yang mungkin?',
  pgOpsi: [
    { id: 'benar', teks: '1000', benar: true },
    { id: 'salah-tanpa-pengembalian', teks: '720', benar: false },
    { id: 'salah-tambah', teks: '30', benar: false },
    { id: 'salah-sebagian', teks: '100', benar: false },
  ] as const satisfies readonly OpsiPG[],

  kesetaraanK: 2,
  kesetaraanBatasN: 8,

  hints: [
    'Untuk soal prediksi: pengambilan pertama ada 5 pilihan. Pengambilan kedua, satu bola sudah hilang — berapa pilihan tersisa? Begitu juga pengambilan ketiga.',
    'Untuk kunci loker: digit BOLEH berulang, jadi setiap posisi punya 10 pilihan penuh, tidak berkurang.',
  ] as const,

  explanation:
    'Kotak kedua di peraga di atas bukan himpunan baru — ia himpunan YANG SAMA, di momen setelah satu bola diambil (kalau saklarnya "Jangan Kembalikan"). Itulah inti "tanpa pengembalian": bukan aturan "kurangi satu setiap langkah", melainkan konsekuensi dari mengambil sesuatu dari himpunan yang sama berulang kali tanpa mengembalikannya. Soal kunci loker menunjukkan arah sebaliknya: meski soalnya tentang "3 digit", digit BOLEH berulang, jadi ini justru kasus DENGAN pengembalian — kata-kata "kunci", "digit", "diambil" tidak menentukan modelnya, strukturnya yang menentukan (persis tema C05). Bagian terakhir — mencari n yang membuat nᵏ dan n(n−1)…(n−k+1) sama — tidak mungkin berhasil untuk k≥2, dan uji tuntas yang baru kamu jalankan (n=1 sampai 8) membuktikan itu lewat pemeriksaan langsung, bukan cuma diklaim. Catatan jujur: uji tuntas itu membuktikan klaimnya untuk 8 nilai n yang benar-benar diperiksa — itu keputusan lewat enumerasi, bukan otomatis bukti untuk SEMUA n. Kebetulan, untuk pertidaksamaan spesifik ini, argumen aljabar sederhana (nᵏ selalu punya k faktor bernilai n, sedangkan n(n−1)…(n−k+1) punya faktor yang lebih kecil begitu k≥2) memang meluaskannya ke semua n — tapi itu jenis jaminan yang berbeda dari "sudah dicoba dan tidak ada yang sama".',
} as const
