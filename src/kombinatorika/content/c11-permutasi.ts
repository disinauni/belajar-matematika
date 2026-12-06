import { hitungFaktorial } from '../lib/faktorial.js'
import { generateSemuaSusunan } from '../lib/susunan.js'

/**
 * Lesson kesebelas proyek belajar-matematika -- node kom.C11 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * node KETIGA Segmen B. Prasyarat C10 [wajib], C06 [wajib], C03 [wajib] --
 * tanpa edge eksternal.
 *
 * Rezim PS, Aktivitas menghitung, Arketipe SP, ⚠ risiko_lolos_prosedural:
 * true -- TAPI korpus mengonfirmasi C11 LOLOS validasi V7-nya sendiri
 * (17/18 node ⚠ lolos, hanya C06 gagal). Catatan korpus sendiri: "Satu
 * tombol kalkulator menguasai node ini sepenuhnya; instrumen yang
 * membedakan adalah STRUK, bukan NUM." -- karena itu urutan gerbang di
 * PermutasiExercise.tsx adalah STRUK->NUM->DRAG, bukan urutan literal
 * penyebutan korpus, mengikuti presedan PembatasanExercise.tsx (kom.C07).
 *
 * Framing C10->C11 SENGAJA netral: pointer maju C10 sendiri eksplisit ke
 * C14 (bukan C11), jadi prosa di sini TIDAK membingkai "rumus yang C10
 * sembunyikan" -- cukup memakai C10 sebagai prasyarat struktural (urutan
 * SELALU penting + SEMUA benda dipakai).
 */

const N_STRUK = 5
const N_NUM = 7 // persis angka yang dikutip miskonsepsi #3 korpus ("7! ditebak ratusan")
const N_DRAG = 6

const TARGET_NUM = hitungFaktorial(N_NUM) // 5040
const TARGET_DRAG = generateSemuaSusunan(N_DRAG, N_DRAG).length // 720, dihitung via enumerasi (bukan hitungFaktorial) agar konten sendiri tak diam-diam bergantung satu sumber angka

export const lessonC11 = {
  title: 'Permutasi n Objek Berbeda = n!',
  judulLatihan: 'Latihan: Turunkan Sendiri, Prediksi, Uji Tuntas',

  peraga: {
    label: 'Peraga: Empat Kursi',
    pemicu: 'Ana, Budi, Cinta, dan Dedi akan duduk berderet di 4 kursi. Ada berapa cara mereka duduk?',
    opsiTebakan: [4, 8, 12, 16, 24],
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Empat teman dan empat kursi berderet. Siapa yang duduk paling kiri, dan siapa di sebelahnya?',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan kamu lihat adalah aturan perkalian yang sudah kamu kenal, diterapkan pada pilihan yang MENYUSUT setiap kali satu kursi terisi: kursi pertama punya 4 pilihan, kursi kedua tinggal 3 (satu orang sudah duduk), lalu 2, lalu 1. Setiap kursi baru memecah setiap titik menjadi sebanyak orang yang masih berdiri. Kalikan semuanya, itulah 4! = 24. Jadi n! bukan rumus terpisah untuk dihafal.',
    'Hati-hati satu jebakan sederhana: n! BUKAN "n dikali n". Itu dua hal yang sangat berbeda — n dikali n cuma dua faktor yang sama, sedangkan n! adalah n faktor yang MENURUN satu-satu sampai 1 (n × (n−1) × (n−2) × ... × 1).',
    'Faktorial tumbuh jauh lebih cepat dari dugaan. Kalau 7 benda berbeda disusun berurutan, menurutmu ada berapa banyak susunan? Puluhan? Ratusan? Ribuan? Simpan tebakanmu di kepala — latihan prediksi di bawah akan mengujinya.',
    'Faktorial bukan "operasi baru yang butuh alasan tersendiri" seperti penjumlahan atau perkalian yang kamu pelajari terpisah dulu. Ia HASIL PENCACAHAN — sesuatu yang bisa kamu bangun sendiri langkah demi langkah, persis seperti barusan. Lesson sebelumnya menetapkan KAPAN urutan itu penting; di sini urutan SELALU penting dan SEMUA benda dipakai.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu dudukkan orang satu per satu dan lihat titik-titik caranya bercabang. Setelah itu turunkan sendiri urutan pilihan yang menyusut, prediksi angkanya, dan buktikan lewat uji tuntas.',

  strukN: N_STRUK,

  numPrompt: `Ada berapa cara menyusun ${N_NUM} benda berbeda secara berurutan?`,
  numTarget: TARGET_NUM,

  dragN: N_DRAG,

  explanation:
    `Faktorial bukan operasi baru yang butuh alasan tersendiri — ia hasil pencacahan langsung: pilihan yang menyusut satu-satu, dikalikan. Itulah yang barusan kamu turunkan sendiri (bukan sekadar disebutkan), dan itulah yang mesin barusan buktikan lewat uji tuntas — membangkitkan SELURUH ${N_DRAG}! = ${TARGET_DRAG} susunan dan mencocokkan cacahnya dengan tebakanmu, bukan sekadar mempercayai rumus begitu saja. Soal rasa besaran: ${N_NUM}! = ${TARGET_NUM} — BUKAN "ratusan" seperti yang sering ditebak orang. Faktorial tumbuh jauh lebih cepat dari intuisi biasa, karena setiap benda baru mengalikan, bukan menambah, seluruh kemungkinan yang sudah ada.`,
} as const
