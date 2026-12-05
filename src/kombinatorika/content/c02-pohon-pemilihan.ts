import { lessonC01 } from './c01-kemeja-celana.js'

/**
 * Lesson kedua proyek belajar-matematika -- node kom.C02 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C01 [wajib]. Skenario TETAP kemeja+celana (kontinuitas dengan
 * C01) -- kategori diimpor langsung dari c01-kemeja-celana.ts, satu sumber
 * kebenaran, bukan diduplikasi.
 */
export const lessonC02 = {
  title: 'Diagram Pohon sebagai Catatan Proses Pemilihan',
  judulLatihan: 'Latihan: Pohon dan Daftar Bersamaan',
  kategori: lessonC01.kategori,

  peraga: {
    label: 'Peraga: Pohon yang Tumbuh',
    pemicu: 'Setiap kali kamu memilih, satu garis cabang tumbuh. Kalau semua 6 pasangan sudah ada, berapa garis cabang yang tergambar di pohonnya?',
  },

  pembuka: [
    'Di lesson sebelumnya kamu sudah membuktikan ada 6 kombinasi kemeja-celana, dengan mendaftar satu per satu. Sekarang: cara yang sama, dengan gambar yang berbeda.',
    'Bayangkan setiap kali kamu MEMILIH, kamu menggambar satu cabang. Pertama kamu pilih kemeja: ada 2 pilihan, jadi 2 cabang keluar dari titik awal. Dari SETIAP cabang kemeja itu, kamu pilih lagi celananya: 3 pilihan, jadi 3 cabang baru keluar dari setiap cabang kemeja. Titik paling ujung, tempat tidak ada lagi keputusan yang tersisa untuk diambil, itu yang disebut DAUN — satu daun = satu hasil lengkap.',
    'Perhatikan baik-baik: 2 cabang di level pertama BUKAN berarti 2 hasil. 2 cabang kemeja itu baru separuh keputusan. Hasil lengkap ada di daun, dan daunnya ada 6 — sama seperti daftar di lesson sebelumnya, cuma digambar beda.',
    'Pohon ini bukan gambar untuk MENUNJUKKAN hasil yang sudah kamu tahu — pohon ini adalah catatan PROSES kamu mengambil keputusan, selangkah demi selangkah, sampai keputusan habis. Setiap kali kamu menambah satu baris ke daftar, perhatikan pohon di sebelahnya: cabang dan daun baru muncul mengikuti pilihanmu, bukan sudah ada dari awal menunggu diisi.',
    'Satu hal lagi yang perlu diluruskan: pada soal ini, kita memilih kemeja dulu baru celana, cuma karena begitu kalimat soalnya ditulis. Kalau kamu memilih celana dulu baru kemeja, pohonnya akan terlihat berbeda bentuknya (levelnya tertukar) — tapi daun yang dihasilkan tetap 6 hasil yang sama persis. Urutan level pohon itu pilihan cara menggambar, bukan aturan wajib yang melekat pada soalnya.',
  ] as const,

  description:
    'Tebak dulu, lalu pilih dari lemari seperti sebelumnya dan klik "Tambah ke Daftar" — kali ini perhatikan pohon tumbuh bersamaan dengan daftar di bawahnya. Keduanya mencatat hal yang sama, cuma dengan gambar berbeda. Kalau sudah yakin lengkap, klik "Aku Yakin Sudah Lengkap!", lalu selesaikan latihan mencocokkan daun dengan pasangannya.',

  hints: [
    'Di pohon, hitung ada berapa CABANG di level pertama (setelah titik awal) — itu jumlah pilihan kemeja, bukan jumlah hasil.',
    'Hasil lengkap ada di DAUN, bukan di cabang. Berapa daun yang sudah tumbuh sejauh ini?',
    'Kalau daftar menunjukkan lubang, cabang yang bersangkutan di pohon juga belum lengkap — coba cocokkan posisinya.',
  ] as const,

  explanation:
    'Dua panel yang baru kamu isi mencatat OBJEK YANG SAMA PERSIS — daftar 6 baris dan pohon dengan 6 daun bukan dua fakta berbeda yang kebetulan cocok, keduanya satu fakta yang sama digambar dengan dua cara. Cabang menandai KEPUTUSAN (kemeja apa, lalu celana apa); daun menandai HASIL (satu pasangan lengkap). Bedanya penting: nanti kamu akan bertemu soal yang jumlah cabangnya di tiap level TIDAK sama untuk tiap cabang di atasnya — pohon akan terlihat "berat sebelah", dan menghitung daun jadi satu-satunya cara yang tetap benar, sementara mengalikan-begitu-saja jadi jebakan. Simpan pertanyaan itu untuk nanti. Untuk sekarang, bawa satu insight ini ke langkah berikutnya: begitu polanya SERAGAM di setiap cabang (seperti soal ini), menghitung daun satu-satu mulai terasa berlebihan — dan rasa "berlebihan" itu sendiri adalah alasan kenapa perkalian akan masuk akal, bukan sebagai aturan yang dihafal, tapi sebagai jalan pintas yang kamu TEMUKAN sendiri.',
} as const
