import { hitungTanpaPengembalian } from '../lib/pengambilan.js'
import type { PasanganIdentitas } from '../lib/identitas.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson kesembilan proyek belajar-matematika -- node kom.C09 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * node PERTAMA Segmen B (C09-C16) dan anggota pertama Zona Transisi ZT-C2.
 * Prasyarat C01 [wajib], C06 [wajib]; geo.G01 [luar/wajib, tak disurfacekan
 * ke siswa dengan nama node -- presedan C07/C08].
 *
 * Catatan struktural korpus (verbatim): "ini node pertama di rantai ini yang
 * jawabannya bukan bilangan melainkan sebuah keputusan". Nol PRED/NUM/STRUK/
 * DRAG/BEBAS -- hanya COCOK/MANIP/PG, node "Murah dan sangat diagnostik".
 * Tree-free KEDUA di repo ini (setelah C08), bukan yang pertama.
 */

// COCOK A dan C sengaja sama-sama bernilai 6 -- matching by id, bukan angka
// tampilan, jadi nol ambiguitas mekanis; menghukum siswa yang shortcut "cari
// kartu bernomor sama" alih-alih bernalar tentang situasinya.
const CACAH_ORANG_DI_KURSI = hitungTanpaPengembalian({ n: 3, k: 3 }) // 6
const CACAH_KELERENG_DI_KANTONG = hitungTanpaPengembalian({ n: 3, k: 2 }) // 6

export const cocokPasangan: readonly PasanganIdentitas[] = [
  {
    id: 'orang-kursi',
    situasi: '3 orang berbeda duduk berjejer di 3 kursi.',
    verdict: `Dapat dibedakan → ${CACAH_ORANG_DI_KURSI} cara duduk`,
  },
  {
    id: 'bola-kotak',
    // Konstanta 1: bola identik + tiap kotak pasti dapat 1 bola -- forced
    // assignment, tak ada susunan yang bisa dibedakan sama sekali. Ini
    // falsifikasi PALING BERSIH atas miskonsepsi #3 ("identik = bagi 2") --
    // bagi 3!, bukan bagi 2.
    situasi: '3 bola identik masuk ke 3 kotak berbeda, 1 bola per kotak.',
    verdict: 'Tidak dapat dibedakan → 1 cara',
  },
  {
    id: 'kelereng-kantong',
    situasi: '2 dari 3 kelereng berwarna beda ditaruh di kantong kiri dan kantong kanan.',
    verdict: `Dapat dibedakan → ${CACAH_KELERENG_DI_KANTONG} cara menaruh`,
  },
  {
    id: 'kado-orang',
    // Konstanta 3, enumerasi tangan: {Ana,Budi} / {Ana,Cinta} / {Budi,Cinta}
    // -- SENGAJA tidak diformalkan sebagai C(3,2); formalisasi kombinasi
    // eksplisit adalah domain C14/C15, ditunda sengaja di sini.
    situasi: '2 kado identik dibagikan ke 2 dari 3 orang berbeda.',
    verdict: 'Objek sama, penerima beda → 3 cara',
  },
] as const satisfies readonly PasanganIdentitas[]

const CACAH_KUNCI_BERBEDA = hitungTanpaPengembalian({ n: 4, k: 4 }) // 24

export const lessonC09 = {
  title: 'Objek Dapat Dibedakan vs Tidak Dapat Dibedakan',
  judulLatihan: 'Latihan: Cocokkan, Cabut Nama, Pilihan Ganda Berpasangan',

  /** Pengait di atas latihan (#82): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Dua bola merah jelas dua benda. Tapi kalau posisi keduanya ditukar, apakah hasilnya dianggap sama atau beda?',

  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'Kemeja Merah dan Biru tadi tidak berubah sama sekali; yang berubah hanya keputusanmu untuk tidak lagi membedakannya. Begitu juga "dapat dibedakan": kedengarannya seperti fakta fisik, padahal itu keputusan tentang cara menghitung. Pertanyaannya selalu: kalau dua benda ditukar, apakah hasilnya dianggap SAMA atau BEDA?',
    'Dan hampir tidak ada soal yang menyatakan keputusan ini secara eksplisit. Soal tidak akan bilang "anggap kedua bola ini tidak dapat dibedakan" — kamu yang harus memutuskannya sendiri, dari konteks. Itulah yang diajarkan lesson ini: bukan jalan pintas ke rumus, tapi bagaimana memutuskan SEBELUM menghitung apapun.',
    'Hati-hati satu jebakan: benda identik TIDAK otomatis berarti "bagi semua rumus dengan 2". Enam pasang tadi menjadi tiga karena dua kemeja diputuskan identik. Seandainya ada tiga kemeja yang tidak dibedakan, sembilan pasang akan melebur menjadi tiga, bukan setengahnya. Banyaknya yang melebur bergantung pada berapa pilihan yang kamu putuskan identik.',
    'Jebakan sebaliknya juga ada: benda yang JELAS berbeda (misalnya orang) kadang dikira boleh dianggap sama kalau "perannya sama". Dua orang yang sama-sama jadi figuran di sebuah adegan tetap dua orang berbeda yang bisa dibedakan — peran yang sama tidak menghapus identitas orangnya.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu balik saklarnya dan lihat pasangan yang melebur. Setelah itu cocokkan tiap situasi dengan hasilnya, cabut nama benda sampai daftar tinggal 10 baris, dan selesaikan dua soal pilihan ganda berpasangan.',

  cocokPasangan,

  pg1Prompt: '4 kunci gantung BERBEDA WARNA (Merah, Biru, Hijau, Kuning) digantung di 4 posisi berbeda pada papan. Ada berapa cara menggantungnya?',
  pg1Opsi: [
    { id: 'benar', teks: String(CACAH_KUNCI_BERBEDA), benar: true },
    { id: 'salah-4', teks: '4', benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-1', teks: '1', benar: false },
  ] as const satisfies readonly OpsiPG[],

  pg2Prompt: '4 kunci gantung IDENTIK (semuanya sama, tidak bisa dibedakan) digantung di 4 posisi berbeda yang sudah diberi label 1-4. Ada berapa cara menggantungnya?',
  pg2Opsi: [
    { id: 'benar', teks: '1', benar: true },
    { id: 'salah-24', teks: String(CACAH_KUNCI_BERBEDA), benar: false },
    // Distraktor 12 = 24/2 -- menyasar persis miskonsepsi #3 ("dibagi 2 dari
    // kebiasaan"), meski skenario sebenarnya "keempat identik", bukan "2
    // dari 4 identik".
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-4', teks: '4', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Perhatikan: dua soal pilihan ganda barusan punya SETUP FISIK yang identik — 4 kunci, 4 posisi. Yang berubah cuma satu hal: keputusan identitas. Saat kunci-kuncinya berbeda warna, jawabannya 24. Saat kunci-kuncinya identik, jawabannya cuma 1 — bukan 12 (bukan "24 dibagi 2"), karena tidak ada "sepasang" yang bisa ditukar di sini: KEEMPAT kunci itu saling bisa dipertukarkan, jadi seluruh 24 susunan runtuh jadi satu hasil yang sama. Jawaban lesson ini bukan sebuah angka — ia sebuah keputusan. Semua latihan di atas tidak menguji apakah kamu bisa menghitung; mereka menguji apakah kamu tahu KAPAN harus memutuskan "dapat dibedakan" atau "tidak", sebelum menghitung apapun.',
} as const
