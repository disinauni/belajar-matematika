import type { ButirEst } from '../components/LedakanExercise.js'
import { log10Fungsi, waktuMikrodetik } from '../lib/ledakan.js'
import type { TripelSimetri } from '../lib/simetri.js'

/**
 * Lesson ketigapuluh satu proyek belajar-matematika -- node kom.C31
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): ledakan kombinatorial, node KONTRAS
 * bertugas ganda -- "satu-satunya tempat cabang ini menjelaskan mengapa
 * dirinya ada". Rezim PM, aktivitas menafsirkan. Instrumen PRED / EST /
 * COCOK. Prasyarat C11 [kontras], C01 [kontras].
 *
 * Keputusan 2026-12-02: X8 (pangkat) adalah inti node (2ⁿ vs n!, skala
 * log) -> DIJEMBATANI di paragraf #2. mat.N30 [memperkuat] tidak
 * dibutuhkan. Waktu di tripel COCOK dihitung dari lib (bukan diketik).
 */
const t = (f: 'nf' | '2n', n: number) => `≈ ${waktuMikrodetik(f, n)}`

export const lessonC31 = {
  title: 'Ledakan Kombinatorial: Mengapa Kita Tidak Sekadar Mendaftar',
  judulLatihan: 'Latihan: Seberapa Besar Itu Besar?',

  peraga: {
    label: 'Peraga: Kapan Lewat Setahun?',
    pemicu: 'Sebuah komputer memeriksa sejuta susunan per detik, jadi satu susunan butuh 1 mikrodetik. Mulai n berapa memeriksa semua n! susunan butuh lebih dari setahun?',
    opsiTebakan: [12, 17, 25, 40],
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Sepanjang cabang ini kita terus mencari cara untuk tidak mendaftar semua kemungkinan. Apakah itu cuma demi kecepatan?',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Di C01 kita mendaftar semua kemungkinan — kemeja dan celana, beberapa lusin pasangan. Lalu sepanjang cabang ini kita terus mencari cara MENGHINDARI mendaftar: aturan perkalian, faktorial, kombinasi, pemasangan. Apakah itu cuma demi kecepatan, sesuatu yang komputer cepat bisa gantikan? Yang barusan kamu lihat menjawab: tidak. Ada masalah yang tidak bisa didaftar, bahkan secara prinsip.',
    'Dua alat untuk melihatnya. Pertama, pangkat: 2ⁿ adalah 2 dikali dirinya n kali — setiap tambahan satu benda menggandakan semuanya. 10ᵏ adalah 1 diikuti k angka nol, jadi "k" mengukur PANJANG bilangan, bukan besarnya secara langsung. Kedua, sumbu logaritmik: setiap garis grafik naik satu langkah berarti dikali 10 (atau 1000), bukan ditambah. Di sumbu biasa, n! menenggelamkan semua kurva lain menjadi garis datar di nol; di sumbu log, kita bisa melihat semuanya — dan melihat bahwa n! melengkung ke atas bahkan dibandingkan 2ⁿ.',
    'Geser n lebih jauh dan perhatikan kolom waktu. Komputer yang memeriksa sejuta susunan per detik menyelesaikan 10! dalam beberapa detik. Untuk 20!, ia butuh puluhan ribu tahun. Komputer seribu kali lebih cepat? Itu hanya memotong tiga angka nol dari bilangan yang punya delapan belas. Masalahnya bukan mesin yang kurang cepat — masalahnya adalah prinsip.',
  ] as const,

  description:
    'Tebak dulu di peraga dan geser n sampai waktunya lewat setahun. Lalu lihat keempat kurva di sumbu biasa dan logaritmik, tebak berapa lama mendaftar 15! dan 20! susunan, perkirakan orde besarnya, lalu putuskan masalah mana yang layak dicoba semua.',

  butirPred: [15, 20],

  butirEst: [
    { prompt: '2²⁰ — himpunan bagian dari 20 benda. Kira-kira 10 pangkat berapa?', log10: log10Fungsi('2n', 20) },
    { prompt: '20! — susunan 20 benda. Kira-kira 10 pangkat berapa?', log10: log10Fungsi('nf', 20) },
  ] as const satisfies readonly ButirEst[],

  tripel: [
    { id: 'b10', notasiA: 'menyusun 10 buku di rak (10!)', notasiB: t('nf', 10), verbal: 'layak — tunggu sebentar' },
    { id: 's30', notasiA: 'semua himpunan bagian dari 30 benda (2³⁰)', notasiB: t('2n', 30), verbal: 'layak — sambil makan siang' },
    { id: 'k20', notasiA: 'semua urutan kunjungan 20 kota (20!)', notasiB: t('nf', 20), verbal: 'tidak layak — lebih lama dari sejarah pertanian' },
    { id: 'k25', notasiA: 'semua urutan kunjungan 25 kota (25!)', notasiB: t('nf', 25), verbal: 'tidak layak — komputer 1000× lebih cepat pun tak menolong' },
  ] as const satisfies readonly TripelSimetri[],

  explanation:
    '2²⁰ sekitar sejuta; 20! sekitar 10¹⁸ — dua belas orde lebih besar, walau keduanya "angka 20 dengan operasi". Itulah sebabnya C01 harus digantikan C03, dan mengapa argumen bijektif C18 bukan kemewahan: untuk banyak soal, satu-satunya cara tahu jawabannya adalah TIDAK mendaftar. Komputer tidak mengubah ini; ia hanya menggeser batasnya beberapa langkah. Setiap rumus dan pemasangan di cabang ini adalah cara mengetahui sesuatu tentang ruang yang terlalu besar untuk dijelajahi.',
} as const
