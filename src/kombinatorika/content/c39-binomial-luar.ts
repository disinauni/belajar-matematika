import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { IdPotonganSelisih } from '../lib/selisih-binomial.js'

/**
 * Lesson ketigapuluh sembilan proyek belajar-matematika -- node kom.C39
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): koefisien binomial dipakai di luar
 * kombinatorika. Rezim PS + PM, aktivitas menghitung, arketipe SP + AK.
 * Instrumen SYM / NUM / STRUK. Prasyarat C22, C20 [wajib].
 *
 * mat.N20 (substitusi & evaluasi ekspresi) dan X8 dijembatani satu
 * kalimat di paragraf #1. Korpus mencatat utang tersembunyi arah TERBALIK
 * (mat.N39 turunan berdiri di atas teorema binomial) -- temuan terbuka,
 * dokumen rantai #1 tidak diedit; lesson ini tidak mengajarkan turunan.
 */
export const lessonC39 = {
  title: 'Koefisien Binomial di Luar Kombinatorika',
  judulLatihan: 'Latihan: Pascal di Tempat Lain',

  pembuka: [
    'Di C22, koefisien (a + b)ⁿ ternyata adalah C(n, k): banyak cara memilih k kurung yang menyumbang b. Sekarang ganti a dengan x dan b dengan h — sebuah besaran x dan perubahan kecil h. Ekspresi seperti (x + h)³ bisa dievaluasi dengan mensubstitusi bilangan untuk x dan h; penjabarannya tidak lagi butuh menghitung ulang koefisien: x³ + 3x²h + 3xh² + h³, baris 3 segitiga Pascal, dikelompokkan menurut pangkat h.',
    'Pengelompokan itu penting karena satu pertanyaan muncul berulang di matematika lanjut: kalau x berubah sedikit, sebesar h, berapa besar perubahan x³? Selisihnya (x + h)³ − x³ = 3x²h + 3xh² + h³, dan rata-rata perubahannya per satuan h adalah selisih itu dibagi h. Pembagian itu sah hanya kalau h ≠ 0 — di h = 0 ekspresinya menjadi 0/0, tak bermakna.',
    'Peraga di bawah mengecilkan h sepuluh kali setiap langkah. Perhatikan suku-sukunya: suku berpangkat h¹ mengecil sepuluh kali, h² seratus kali, h³ seribu kali. Itulah mengapa suku-suku berpangkat tinggi "terasa boleh dibuang". Tapi "terasa kecil" bukan alasan — untuk h berapa pun yang bukan nol, mereka masih ada. Lesson ini meminta alasannya.',
  ] as const,

  description:
    'Kecilkan h dan lihat suku mana yang runtuh lebih cepat, jabarkan sebuah hasil bagi selisih dengan syarat h ≠ 0, hitung satu koefisien, lalu susun alasan mengapa sisa suku menghilang.',

  numPrompt: 'Pada penjabaran (x + h)⁷, berapa koefisien suku x⁴h³?',
  numTarget: 35,
  umpanBalikNum: (x: number): string | null =>
    x === 21
      ? 'Itu C(7, 2) atau C(7, 5): suku x⁵h² atau x²h⁵. Suku x⁴h³ memilih h dari 3 kurung.'
      : x === 7
        ? 'Itu koefisien suku x⁶h (h dari satu kurung saja).'
        : x === 3 || x === 4
          ? 'Itu pangkatnya, bukan koefisiennya. Ada berapa cara memilih 3 dari 7 kurung untuk menyumbang h?'
          : null,

  potongan: [
    { id: 'buang', teks: 'Suku berpangkat h² dan lebih tinggi dibuang karena sangat kecil.' },
    { id: 'sisa', teks: 'Setiap suku setelah n·xⁿ⁻¹ masih memuat faktor h, jadi untuk x tetap ia menuju 0 ketika h menuju 0.' },
    { id: 'jabar', teks: '(x + h)ⁿ = xⁿ + C(n,1)xⁿ⁻¹h + C(n,2)xⁿ⁻²h² + … + hⁿ (C22).' },
    { id: 'nol', teks: 'Substitusikan h = 0 langsung ke ((x + h)ⁿ − xⁿ)/h.' },
    { id: 'bagi', teks: 'Karena h ≠ 0, setiap suku boleh dibagi h: n·xⁿ⁻¹ + C(n,2)xⁿ⁻²h + … + hⁿ⁻¹.' },
    { id: 'kurang', teks: 'Dikurangi xⁿ, suku pertama hilang; setiap suku yang tersisa memuat h.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganSelisih>[],

  explanation:
    'Suku-suku sisa tidak "dibuang"; masing-masing masih ada untuk setiap h ≠ 0. Yang benar: setiap suku setelah n·xⁿ⁻¹ memuat h sebagai faktor, sehingga ia mendekati 0 ketika h mendekati 0 — itu alasan, dan alasannya datang dari STRUKTUR penjabaran binomial, bukan dari kesan "kecil". Mensubstitusi h = 0 langsung tidak boleh: ekspresi aslinya 0/0. Segitiga Pascal tidak hanya milik bab kombinatorika — ia muncul di mana pun (x + h)ⁿ dijabarkan.',
} as const
