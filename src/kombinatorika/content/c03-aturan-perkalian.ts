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

  peraga: {
    label: 'Peraga: Kemeja Baru',
  },

  /** Pengait di atas latihan (#82): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Pohon kemeja dan celana dari C02 sudah tumbuh lengkap. Lalu sebuah kemeja baru datang ke lemari.',

  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'Cabang Hijau tadi tumbuh dengan 3 daun, sama seperti cabang Merah dan Biru, karena celananya sama untuk kemeja mana pun. Kalau setiap cabang punya banyak daun yang SAMA, kamu tidak perlu menghitung daun satu-satu: cukup kalikan banyaknya pilihan kemeja dengan banyaknya pilihan celana, 3 × 3 = 9. Klik "Ringkas" untuk melihat daftarnya runtuh menjadi satu perkalian, di layar, bukan cuma diceritakan.',
    'Tapi jalan pintas ini punya SYARAT, dan syaratnya harus dipahami sekarang, bukan nanti: banyaknya pilihan di langkah kedua (celana) harus SAMA PERSIS, apa pun kemeja yang dipilih duluan. Kalau kemeja Hijau ternyata cuma cocok dipakai dengan 2 dari 3 celana, cabangnya hanya punya 2 daun dan 3 × 3 = 9 itu SALAH; kamu harus kembali menghitung daun satu-satu, karena cabang-cabangnya sudah tidak seragam lagi. Simpan syarat ini baik-baik: ia akan diuji lagi nanti.',
    'Satu peringatan lagi: aturan perkalian BUKAN "kalikan saja semua angka yang kamu lihat di soal". Ia cuma berlaku untuk banyaknya pilihan pada langkah-langkah yang benar-benar bebas satu sama lain. Angka-angka lain dalam soal (harga, jarak, umur, apa saja) tidak otomatis ikut dikalikan cuma karena soalnya tentang kombinatorika.',
  ] as const,

  description:
    'Pohon 2 × 3 dari C02 sudah tumbuh di bawah; klik "Ringkas" untuk melihat 6 daunnya berubah jadi satu perkalian. Lalu tebak dulu berapa pasang setelah kemeja Hijau masuk; begitu jawabanmu tepat, cabang barunya tumbuh di pohon yang sama.',

  predPrompt:
    'Satu kemeja Hijau masuk ke lemari, celananya tetap 3. Sekarang ada berapa pasang? Jawab dulu, baru pohonnya tumbuh.',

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
