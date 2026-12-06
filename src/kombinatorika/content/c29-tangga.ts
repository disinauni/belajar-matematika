import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { HasilIsianSym } from '../components/IsianSymExercise.js'
import { periksaSymTangga } from '../lib/tangga.js'
import type { IdPotonganTangga } from '../lib/tangga.js'

/**
 * Lesson keduapuluh sembilan proyek belajar-matematika -- node kom.C29
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): rekursi sebagai alat cacah. Rezim PM + PS,
 * aktivitas memodelkan. Instrumen PRED / STRUK / SYM / NUM. Prasyarat C12,
 * C04, C03 [wajib]; mat.N24 [memperkuat] tidak dibutuhkan.
 *
 * Korpus: geo.G13 (pola terlihat != terbukti) untuk keempat kalinya, "di
 * bahan yang paling meyakinkan" -- STRUK punya pengecoh 'pola', dan SYM
 * menandai ekspresi yang cocok di awal lalu gagal ('cocok-sebagian').
 */
export const lessonC29 = {
  title: 'Rekursi: Mencacah Tangga dari Langkah Terakhirnya',
  judulLatihan: 'Latihan: Dari Langkah Terakhir',

  peraga: {
    label: 'Peraga: Naiki Sendiri',
    pemicu: 'Tangga ini punya 4 anak tangga. Sekali melangkah kamu boleh naik 1 atau 2 anak tangga. Ada berapa cara sampai ke atas?',
    opsiTebakan: [4, 5, 6, 8],
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Sebuah tangga bisa dinaiki satu atau dua anak tangga sekali melangkah.',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Untuk n kecil, jalurnya bisa didaftar seperti barusan: n = 1 satu cara, n = 2 dua cara (1+1, 2), n = 3 tiga cara, n = 4 lima cara. Tapi mendaftar tidak bertahan lama — dan C12 sudah menunjukkan cara lain: definisikan jawaban untuk n lewat jawaban untuk yang lebih kecil.',
    'Tabel di peraga di bawah berbunyi 1, 2, 3, 5, 8. Banyak orang langsung melihat polanya: "tiap suku jumlah dua sebelumnya." Pola itu kebetulan benar — tapi melihatnya BELUM membuktikannya. Barisan yang dimulai 1, 2, 3 bisa saja berlanjut 4, 5, 6. Lima baris tabel cocok dengan banyak aturan; hanya alasan yang memilih satu.',
    'Alasannya datang dari langkah TERAKHIR, dan koleksimu tadi sudah terbelah menurutnya. Setiap jalur ke anak tangga n berakhir dengan langkah 1 atau langkah 2 — tidak keduanya, dan tidak ada pilihan lain (C04: dua kasus yang lepas dan menutupi). Jalur yang berakhir dengan langkah 1 adalah jalur ke n − 1 ditambah satu langkah; yang berakhir dengan langkah 2 adalah jalur ke n − 2 ditambah satu langkah. Klik sebuah baris tabel: dua baris di atasnya tersorot, dan daftar jalurnya terbelah dua warna persis sebesar itu.',
  ] as const,

  description:
    'Tebak dulu di peraga dan kumpulkan sendiri semua jalur ke puncak. Lalu lihat daftar jalurnya terbelah menurut langkah terakhir, tebak baris berikutnya sebelum tabelnya lanjut, turunkan hubungan rekursifnya, tulis, lalu hitung.',

  predPrompt: 'Tabel berhenti di n = 5 (8 cara). Sebelum dilanjutkan: ada berapa cara menaiki 6 anak tangga?',
  umpanBalikPred: (x: number): string | null =>
    x === 8 ? 'Itu T(5). Indeksnya bergeser satu — 6 anak tangga, bukan 5.' : x === 10 || x === 11 ? 'Barisannya tidak naik dengan selisih tetap. Coba bagi jalur ke 6 menurut langkah terakhirnya.' : null,

  potongan: [
    { id: 'terakhir', teks: 'Setiap jalur ke anak tangga n berakhir dengan langkah 1 atau langkah 2.' },
    { id: 'kasus1', teks: 'Jalur yang berakhir dengan langkah 1 adalah jalur ke n − 1 lalu satu langkah: ada T(n−1) buah.' },
    { id: 'kasus2', teks: 'Jalur yang berakhir dengan langkah 2 adalah jalur ke n − 2 lalu satu langkah: ada T(n−2) buah.' },
    { id: 'lepas', teks: 'Tak ada jalur yang berakhir dengan keduanya, dan tak ada jalur di luar keduanya — kasusnya lepas dan menutupi.' },
    { id: 'jumlah', teks: 'Dengan aturan penjumlahan: T(n) = T(n−1) + T(n−2).' },
    { id: 'basis', teks: 'Hubungan ini butuh dua titik awal yang dihitung langsung: T(1) = 1 dan T(2) = 2.' },
    { id: 'pola', teks: 'Tabel 1, 2, 3, 5, 8 menunjukkan tiap suku jumlah dua suku sebelumnya, jadi hubungannya terbukti.' },
    { id: 'kali', teks: 'Kedua kasus terjadi berurutan, jadi cacahnya dikalikan: T(n) = T(n−1) × T(n−2).' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganTangga>[],

  symPrompt: 'Tulis T(n) untuk n ≥ 3 dengan a = T(n−1) dan b = T(n−2). (Boleh memakai n.)',

  periksaSym: (input: string): HasilIsianSym => {
    const h = periksaSymTangga(input)
    const pesan: Record<typeof h.status, string> = {
      benar: 'Cocok untuk setiap n dari 3 sampai 15 — termasuk n = 3, tempat basis pertama kali dipakai.',
      'salah-di-basis': `Sudah gagal di n = 3: seharusnya ${h.harap}, bentukmu memberi ${h.dapat}. Cek dengan T(2) = 2 dan T(1) = 1.`,
      'cocok-sebagian': `Cocok di awal, lalu gagal di n = ${h.nGagal} (seharusnya ${h.harap}, bentukmu ${h.dapat}). Itu tanda bentuk yang dibaca dari beberapa baris tabel, bukan yang diturunkan.`,
      'tak-terbaca': `Ekspresinya belum bisa dibaca: ${h.detail ?? ''}`,
      'peubah-asing': `Pakai hanya a, b, dan n (ada: ${h.detail ?? ''}).`,
    }
    return { benar: h.status === 'benar', pesan: pesan[h.status], status: h.status }
  },

  numPrompt: 'Ada berapa cara menaiki 10 anak tangga?',
  numTarget: 89,
  umpanBalikNum: (x: number): string | null => (x === 55 ? 'Itu T(9). Indeksnya bergeser satu — periksa basismu: T(1) = 1, T(2) = 2.' : x === 144 ? 'Itu T(11). Indeksnya bergeser satu.' : null),

  explanation:
    'Hubungan T(n) = T(n−1) + T(n−2) benar bukan karena tabelnya kelihatan begitu, melainkan karena setiap jalur punya tepat satu langkah terakhir. Dan rekursi saja tidak cukup: tanpa basis T(1) = 1, T(2) = 2, aturan yang sama menghasilkan barisan yang bergeser — sumber jawaban 55 atau 144. Satu hal lagi yang jujur: rekursi tidak selalu bisa diubah jadi rumus tertutup yang sederhana. Untuk tangga ini ada rumusnya, tapi ia memuat akar lima — dan cara tercepat menghitung T(10) tetaplah menjalankan rekursinya sepuluh kali.',
} as const
