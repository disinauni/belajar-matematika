import { lessonC01 } from './c01-kemeja-celana.js'
import type { Kategori } from '../lib/types.js'
import type { LangkahStruk } from '../lib/struk-langkah.js'

/**
 * Lesson ketiga proyek belajar-matematika -- node kom.C03 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C02 [wajib], C01 [wajib]. kategoriAwal dipakai ulang dari
 * lessonC01 (satu sumber kebenaran); kategoriTambahan menambah SATU opsi
 * warna kemeja (Hijau) -- skenario "PRED" korpus: "kalau warna ketiga
 * ditambahkan, daunnya jadi berapa?"
 */
export const lessonC03 = {
  title: 'Aturan Perkalian: Pilihan Berturut-turut yang Saling Bebas',
  judulLatihan: 'Latihan: Prediksi, Perkalian, dan Menyusun Langkah',
  kategoriAwal: lessonC01.kategori,
  kategoriTambahan: [
    { label: 'Kemeja', options: ['Merah', 'Biru', 'Hijau'] },
    { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
  ] as const satisfies readonly Kategori[],

  pembuka: [
    'Di C01 kamu membuktikan ada 6 kombinasi kemeja-celana lewat daftar. Di C02 kamu membuktikan angka yang sama lewat pohon: 2 cabang, tiap cabang punya 3 daun. Sekarang, langkah terakhir: jalan pintas untuk mendapatkan 6 itu TANPA menulis satu daftar atau menumbuhkan satu pohon pun.',
    'Kalau tiap cabang kemeja punya jumlah daun yang SAMA (3, karena celananya sama untuk kemeja manapun), kamu tidak perlu menghitung daun satu-satu. Cukup kalikan: banyaknya pilihan kemeja (2) dengan banyaknya pilihan celana (3) — 2 × 3 = 6. Coba klik tombol "Ringkas" di bawah daftar recap: kamu akan melihat daftar 6 barisnya "runtuh" jadi satu perkalian, di layar, bukan cuma diceritakan.',
    'Tapi jalan pintas ini punya SYARAT, dan syaratnya harus dipahami sekarang, bukan nanti: banyaknya pilihan di langkah kedua (celana) harus SAMA PERSIS, berapa pun kemeja yang dipilih duluan. Kalau, misalnya, kemeja Hijau ternyata cuma cocok dipakai dengan 2 dari 3 celana (bukan 3), maka 2 × 3 = 6 itu SALAH — kamu harus kembali menghitung daun satu-satu, karena cabang-cabangnya sudah tidak seragam lagi. Simpan syarat ini baik-baik: ia akan diuji lagi nanti.',
    'Satu peringatan lagi: aturan perkalian BUKAN "kalikan saja semua angka yang kamu lihat di soal". Ia cuma berlaku untuk banyaknya pilihan pada langkah-langkah yang benar-benar bebas satu sama lain. Angka-angka lain dalam soal (harga, jarak, umur, apa saja) tidak otomatis ikut dikalikan cuma karena soalnya tentang kombinatorika.',
  ] as const,

  description:
    'Klik "Ringkas" pada daftar recap untuk melihat 6 kombinasi berubah jadi satu perkalian. Lalu, sebelum sistem menumbuhkan pohonnya, coba prediksi: kalau kemeja punya satu warna tambahan (Hijau), jadi berapa total kombinasinya sekarang? Jawab dulu, baru sistem akan membuktikannya.',

  predPrompt:
    'Bayangkan kamu menambah satu warna kemeja lagi: Hijau. Sekarang ada 3 pilihan kemeja (Merah, Biru, Hijau) dan tetap 3 pilihan celana. Berapa total kombinasi kemeja-celana sekarang? Tuliskan angkanya SEBELUM melihat pohon atau daftarnya.',

  strukScenario:
    'Bayangkan sebuah kedai sarapan. Kamu pertama-tama memilih salah satu dari 2 jenis roti, lalu memilih salah satu dari 3 jenis topping, dan terakhir memilih salah satu dari 2 jenis minuman. Susun kembali urutan langkah pemilihan itu sesuai ceritanya.',

  strukLangkah: [
    { id: 'roti', label: 'Pilih roti (2 pilihan)' },
    { id: 'topping', label: 'Pilih topping (3 pilihan)' },
    { id: 'minuman', label: 'Pilih minuman (2 pilihan)' },
  ] as const satisfies readonly LangkahStruk[],

  hints: [
    'Jangan hitung daun satu-satu dulu — lihat berapa cabang di level pertama, dan berapa cabang di level kedua (dari SETIAP cabang pertama, karena seragam).',
    'Kalikan banyaknya pilihan tiap langkah: banyaknya pilihan kemeja SEKARANG (bukan yang lama) dikali banyaknya pilihan celana.',
    'Kemeja sekarang punya 3 pilihan (Merah, Biru, Hijau). Celana tetap 3. Berapa 3 × 3?',
  ] as const,

  explanation:
    'Aturan perkalian bukan trik hafalan — ia jalan pintas yang sah SELAMA satu syarat dipenuhi: banyaknya pilihan di setiap langkah tidak berubah, tidak peduli apa yang dipilih di langkah-langkah sebelumnya. Begitu syarat itu kamu langgar (satu langkah kehilangan sebagian pilihannya tergantung langkah sebelumnya, atau dua langkah ternyata memilih dari himpunan yang sama tanpa pengembalian), 2 × 3 tidak lagi menjawab pertanyaan yang sama — dan menghitung daun satu-satu menjadi satu-satunya cara yang tetap benar. Simpan ingatan ini: nanti kamu akan bertemu soal-soal di mana syarat ini dilanggar dengan diam-diam, dan mengenali pelanggaran itu jauh lebih penting daripada mengingat rumus "kalikan saja". Latihan menyusun langkah yang baru kamu selesaikan juga bukan sekadar variasi — ia melatih kamu memecah SATU keputusan besar (memilih menu sarapan) menjadi rangkaian langkah-langkah bebas berurutan, persis kerangka berpikir yang membuat aturan perkalian masuk akal sejak awal.',
} as const
