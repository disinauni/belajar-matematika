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

  pembuka: [
    'n! bukan rumus terpisah untuk dihafal. Ia hasil LANGSUNG dari aturan perkalian yang sudah kamu kenal, diterapkan pada pilihan yang MENYUSUT setiap kali satu kursi terisi: kursi pertama punya n pilihan, kursi kedua punya n−1 (satu sudah terpakai), begitu terus sampai kursi terakhir cuma tersisa 1 pilihan. Kalikan semuanya, itulah n!.',
    'Hati-hati satu jebakan sederhana: n! BUKAN "n dikali n". Itu dua hal yang sangat berbeda — n dikali n cuma dua faktor yang sama, sedangkan n! adalah n faktor yang MENURUN satu-satu sampai 1 (n × (n−1) × (n−2) × ... × 1).',
    'Sebelum melihat jawabannya, coba tebak dulu: kalau ada 7 benda berbeda disusun berurutan, menurutmu ada berapa banyak susunan yang mungkin? Puluhan? Ratusan? Ribuan? Simpan tebakanmu di kepala — latihan prediksi di bawah akan mengujinya.',
    'Faktorial bukan "operasi baru yang butuh alasan tersendiri" seperti penjumlahan atau perkalian yang kamu pelajari terpisah dulu. Ia HASIL PENCACAHAN — sesuatu yang bisa kamu bangun sendiri langkah demi langkah, persis seperti peraga di bawah menunjukkan. Lesson sebelumnya menetapkan KAPAN urutan itu penting. Sekarang: kalau urutan SELALU penting dan SEMUA benda dipakai, ada berapa banyak cara menyusunnya?',
  ] as const,

  description:
    'Coba isi kursi satu per satu di peraga dan lihat cacah pilihan serta hasil kalinya tumbuh hidup. Lalu turunkan sendiri urutan pilihan yang menyusut, prediksi angkanya, dan buktikan lewat uji tuntas.',

  strukN: N_STRUK,

  numPrompt: `Ada berapa cara menyusun ${N_NUM} benda berbeda secara berurutan?`,
  numTarget: TARGET_NUM,

  dragN: N_DRAG,

  explanation:
    `Faktorial bukan operasi baru yang butuh alasan tersendiri — ia hasil pencacahan langsung: pilihan yang menyusut satu-satu, dikalikan. Itulah yang barusan kamu turunkan sendiri (bukan sekadar disebutkan), dan itulah yang mesin barusan buktikan lewat uji tuntas — membangkitkan SELURUH ${N_DRAG}! = ${TARGET_DRAG} susunan dan mencocokkan cacahnya dengan tebakanmu, bukan sekadar mempercayai rumus begitu saja. Soal rasa besaran: ${N_NUM}! = ${TARGET_NUM} — BUKAN "ratusan" seperti yang sering ditebak orang. Faktorial tumbuh jauh lebih cepat dari intuisi biasa, karena setiap benda baru mengalikan, bukan menambah, seluruh kemungkinan yang sudah ada.`,
} as const
