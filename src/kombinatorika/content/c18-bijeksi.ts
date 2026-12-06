import type { OpsiAturan } from '../components/UjiAturanExercise.js'
import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { IdPotonganBijeksi } from '../lib/bijeksi.js'

/**
 * Lesson kedelapanbelas proyek belajar-matematika -- node kom.C18 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), anggota kedua Zona Transisi ZT-C3. Prasyarat C17
 * [wajib], C15 [memperkuat]; geo.G09 [luar] -- dijembatani RINGAN
 * (keputusan 2026-12-02): C15 sudah memasangkan himpunan dengan
 * komplemennya, jadi yang ditambahkan hanya kosakata "satu-satu" dan
 * "pada" di paragraf #2.
 *
 * Rezim TR: PS->AX, aktivitas mengkonstruksi; objek jawabannya SEBUAH
 * PEMETAAN. Instrumen MANIP / DRAG (tuntas) / STRUK / inti BEBAS
 * (sah_dengan_utang, tak dinilai otomatis -- presedan C14/C17).
 *
 * Domain MANIP sengaja kecil (4 orang, panitia 1 vs kelompok 3 -- 4 × 4
 * objek) supaya garis bisa digambar tangan; domain DRAG mencakup
 * seluruh 2<=n<=6, 1<=k<n (15 kasus).
 */

const NAMA = ['Ana', 'Budi', 'Cinta', 'Dedi'] as const

export const lessonC18 = {
  title: 'Argumen Bijektif: Memasangkan, Bukan Menghitung',
  judulLatihan: 'Latihan: Pasangkan, Jangan Hitung',

  peraga: {
    label: 'Peraga: Penonton dan Kursi',
    pemicu: 'Di sebuah ruangan, penonton dan kursi tersebar tak beraturan. Tanpa menghitung: mana yang lebih banyak?',
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Dua kumpulan benda bisa dibandingkan tanpa menghitung satu pun.',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan terjadi adalah pemasangan: tidak ada yang dihitung, setiap penonton hanya dipasangkan dengan satu kursi. Di C17 kita membuktikan dua cacah sama karena keduanya mencacah himpunan yang sama. Sekarang situasinya lain: dua himpunan yang BERBEDA — misalnya panitia 1 orang dari Ana, Budi, Cinta, Dedi, dan kelompok 3 orang dari mereka. Cara membuktikan keduanya sama banyak sama seperti di ruangan tadi: pasangkan.',
    'Sebuah pemasangan membuktikan "sama banyak" kalau memenuhi dua syarat, dan keduanya tadi terlihat di ruangan. SATU-SATU: tidak ada dua objek kiri yang menabrak di objek kanan yang sama (tidak ada dua penonton di satu kursi). PADA: tidak ada objek kanan yang tersisa tanpa pasangan (tidak ada kursi kosong). Kalau hanya satu-satu, kamu baru tahu kiri tidak lebih banyak dari kanan; kalau hanya pada, kamu baru tahu sebaliknya. Dua-duanya sekaligus — barulah sama banyak. (Kamu sudah melakukannya di C15 tanpa namanya: memasangkan himpunan dengan komplemennya.)',
    'Yang kamu serahkan di lesson ini bukan sebuah bilangan, tapi sebuah ATURAN pemasangan. Dan aturan itu tidak harus "alami". Pemasangan yang kelihatan aneh tetap sah selama satu-satu dan pada; sebaliknya pemasangan yang kelihatan rapi bisa saja menabrak di kasus yang tidak kamu coba. Karena itu aturannya diserahkan ke mesin, yang menjalankannya di semua kasus kecil sekaligus.',
  ] as const,

  description:
    'Tebak dulu di peraga dan suruh penontonnya duduk. Lalu tarik garis sampai setiap panitia punya tepat satu pasangan, pilih aturan yang bisa dijalankan mesin untuk semua n, susun pernyataan buktinya, dan jelaskan kenapa aturan itu berlaku untuk n berapa pun.',

  nama: NAMA,
  k: 1,

  aturan: [
    { id: 'tambah-pertama', teks: 'Tambahkan orang-orang pertama dalam daftar (Ana, Budi, …) yang belum ada, sampai ukurannya n−k' },
    { id: 'komplemen-ana-budi', teks: 'Ambil orang-orang yang TIDAK terpilih — tapi kalau Ana ada di situ dan Budi tidak, ganti Ana dengan Budi' },
    { id: 'komplemen', teks: 'Ambil orang-orang yang TIDAK terpilih' },
    { id: 'geser-komplemen', teks: 'Geser setiap orang terpilih ke orang berikutnya dalam daftar (yang terakhir kembali ke Ana), lalu ambil orang-orang yang tidak terpilih' },
  ] as const satisfies readonly OpsiAturan[],

  potongan: [
    { id: 'setiap', teks: 'Untuk setiap himpunan k orang di kiri,' },
    { id: 'aturan', teks: 'aturan "ambil yang tidak terpilih" memberinya tepat satu himpunan n−k orang di kanan.' },
    { id: 'tak-tabrak', teks: 'Dua himpunan kiri yang berbeda tidak pernah mendapat pasangan yang sama (satu-satu).' },
    { id: 'tak-sisa', teks: 'Setiap himpunan kanan adalah pasangan dari suatu himpunan kiri (pada).' },
    { id: 'simpul', teks: 'Jadi kedua kolom sama banyak: C(n,k) = C(n,n−k).' },
    { id: 'contoh', teks: 'Untuk n = 4 dan n = 5 cacahnya sudah dicek sama.' },
    { id: 'cukup-tabrak', teks: 'Karena tidak ada yang menabrak, itu sudah cukup untuk menyimpulkan sama banyak.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganBijeksi>[],

  bebasPrompt:
    'Untuk n berapa pun, kenapa aturan "ambil yang tidak terpilih" tidak pernah menabrak dan tidak pernah menyisakan? Jelaskan tanpa menyebut n tertentu.',

  explanation:
    'Argumen bijektif tidak menghitung apa pun: ia menunjukkan sebuah aturan, lalu menunjukkan aturan itu satu-satu (dua himpunan berbeda punya komplemen berbeda — karena dari komplemennya kamu bisa merebut kembali himpunan asalnya) dan pada (setiap himpunan n−k orang adalah komplemen dari himpunan k orang yang tersisa). Pemeriksaan mesin menangkap aturan yang gagal dengan cepat — "tambahkan orang pertama" menabrak sudah di n = 3 — tapi lolos di 15 kasus belum berarti lolos untuk semua n; yang membuat aturan komplemen berlaku umum adalah alasan "bisa direbut kembali" tadi. Dan aturan "geser lalu komplemen" yang tidak alami itu juga lolos: alami bukan syarat.',
} as const
