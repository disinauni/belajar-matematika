import type { ButirEst } from '../components/LedakanExercise.js'
import { log10Fungsi } from '../lib/ledakan.js'

/**
 * Lesson ketigapuluh dua proyek belajar-matematika -- node kom.C32
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): cacah sebagai ukuran ruang pencarian
 * sebuah algoritma. Rezim PM, aktivitas mengestimasi (TUGAS UTAMA),
 * arketipe AK + PE. Instrumen EST / PRED / NUM. Prasyarat C31, C11
 * [wajib]; C03 [memperkuat].
 *
 * Korpus mencatat node ini sebagai kandidat edge lintas-produk ke
 * belajar-cpp/belajar-python (kompleksitas kasar, pemangkasan) --
 * dicatat, tidak diklaim; lesson tidak merujuk kurikulum itu.
 */
const log10C = (n: number, k: number) => {
  let s = 0
  for (let i = 0; i < k; i++) s += Math.log10(n - i) - Math.log10(i + 1)
  return s
}

export const lessonC32 = {
  title: 'Ruang Pencarian: Banyaknya Kemungkinan Bukan Banyaknya Langkah',
  judulLatihan: 'Latihan: Ruang yang Tidak Perlu Dijelajahi',

  peraga: {
    label: 'Peraga: Apa yang Terbuang Saat Memangkas?',
    pemicu: 'Komputer bisa memeriksa SETIAP urutan kegiatan, atau memangkas: begitu sebuah urutan melanggar aturan di awal, seluruh kelanjutannya dibuang tanpa diperiksa. Apakah ada jadwal sah yang ikut terbuang?',
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Ada beberapa kegiatan rumah untuk dijadwalkan, dengan aturan mana yang harus lebih dulu.',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Aturannya: belanja sebelum memasak, mencuci baju sebelum menjemur, menyapu sebelum mengepel. Cara paling lugas mencari semua jadwal yang sah: bangkitkan SETIAP urutan (n! dari C11), lalu periksa aturannya satu per satu. Cara ini disebut "brute force" — dan ia tidak salah. Ia selalu menemukan semua jawaban. Masalahnya hanya satu: harganya.',
    'Banyaknya kemungkinan itu disebut ukuran RUANG PENCARIAN. C31 sudah memperlihatkan bahwa ruang itu bisa meledak. Tapi algoritma yang baik tidak wajib berjalan di seluruh ruangnya. Kalau kita menyusun jadwal dari depan, begitu "memasak" dicoba sebelum "belanja", tidak ada gunanya melengkapi urutan itu — semua kelanjutannya pasti melanggar. Seluruh cabang itu dipangkas tanpa pernah dibangkitkan, dan tidak ada jawaban yang hilang, karena yang dibuang adalah cabang yang PASTI kosong. Itulah sebabnya kedua kolom tadi selalu menemukan jadwal sah yang sama.',
    'Untuk memutuskan apakah sebuah pencarian layak, kita jarang butuh angka persis. Ordenya sudah cukup: seribu, sejuta, atau semiliar-miliar? Latih dirimu menebak orde sebuah ruang pencarian hanya dari deskripsi masalahnya.',
  ] as const,

  description:
    'Tebak dulu apakah memangkas membuang jawaban, lalu bandingkan "periksa semua" dengan "pangkas" sampai n terbesar. Setelah itu perkirakan orde ruang pencarian dari deskripsi, tebak berapa kali lipat pekerjaan bertambah, lalu hitung.',

  butirEst: [
    { prompt: 'Menyusun urutan tampil 12 peserta lomba. Berapa orde banyaknya urutan? (sekitar 10 pangkat berapa)', log10: log10Fungsi('nf', 12) },
    { prompt: 'Memilih tim 5 orang dari 40 siswa (urutan tidak penting). Berapa orde banyaknya tim?', log10: log10C(40, 5) },
  ] as const satisfies readonly ButirEst[],

  predDari: 8,
  predKe: 10,

  numPrompt: 'Berapa urutan yang diperiksa strategi "periksa semua" untuk 10 kegiatan?',
  numTarget: 3628800,
  umpanBalikNum: (x: number): string | null =>
    x === 113400
      ? 'Itu banyaknya jadwal SAH. "Periksa semua" memeriksa setiap urutan, sah atau tidak.'
      : x === 1024 || x === 100
        ? 'Itu pangkat, bukan faktorial — susunan 10 kegiatan berbeda adalah 10!.'
        : x === 40320
          ? 'Itu 8!. Dari 8 ke 10 dikalikan 9 lalu 10.'
          : null,

  explanation:
    '10! = 3.628.800 urutan diperiksa, untuk menemukan 113.400 jadwal sah — yang juga ditemukan strategi pangkas dengan sekitar sepersepuluh pemeriksaan. Tiga hal untuk dibawa: (1) ukuran ruang pencarian adalah batas ATAS pekerjaan, bukan pekerjaannya; (2) brute force tidak salah, hanya mahal — dan kadang ia satu-satunya cara memastikan; (3) memangkas pun tidak lolos dari C31: pangkas juga bertambah berkali-kali lipat setiap n naik, hanya lebih lambat. Pemangkasan menggeser batas, ia tidak menghapusnya.',
} as const
