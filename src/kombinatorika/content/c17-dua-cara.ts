import type { OpsiSlot } from '../components/IsianDuaCaraExercise.js'
import type { PerbandinganDuaCara } from '../components/UjiDuaCaraExercise.js'

/**
 * Lesson ketujuhbelas proyek belajar-matematika -- node kom.C17 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), pembuka Segmen C dan anggota pertama Zona Transisi
 * ZT-C3 ("bilangan sebagai jawaban -> cacah sebagai klaim yang
 * dibuktikan"). Prasyarat C14 [wajib], C15 [wajib], C08 [memperkuat];
 * geo.G13 [luar/wajib -- mengukur vs memeriksa banyak kasus vs
 * membuktikan].
 *
 * Rezim TR: PS->AX, aktivitas membuktikan. Instrumen DRAG (tuntas) /
 * STRUK / inti BEBAS (sah_dengan_utang), urutan literal korpus.
 *
 * Keputusan pemilik proyek 2026-12-02 untuk Segmen C: prasyarat luar yang
 * merupakan inti penalaran node dijembatani di lesson. geo.G13 adalah
 * persis miskonsepsi #3 korpus ("dianggap terbukti setelah dicek untuk
 * n = 3, 4, 5 -- geo.G13 kata per kata"), jadi dijembatani di paragraf
 * pembuka #3 dan di catatan jujur laporan DRAG. BEBAS tak dinilai
 * otomatis (presedan C14).
 *
 * Identitas yang dibuktikan: k·C(n,k) = n·C(n-1,k-1) -- panitia dengan
 * ketua. Dipilih karena kedua pohonnya kecil dan berbeda bentuk (6×2 vs
 * 4×3 di n=4, k=2), dan karena ada cara ketiga yang alami (menandai orang
 * di LUAR panitia) yang cacahnya sama persis di (4,2) tapi himpunannya
 * lain -- miskonsepsi #4 korpus dalam satu contoh.
 */

const NAMA = ['Ana', 'Budi', 'Cinta', 'Dedi'] as const

export const lessonC17 = {
  title: 'Mencacah Dua Cara: Hasilnya Wajib Sama',
  judulLatihan: 'Latihan: Satu Himpunan, Dua Cara Mencacah',

  pembuka: [
    `Dari ${NAMA.length} orang — ${NAMA.join(', ')} — kita membentuk panitia 2 orang, dan salah satunya jadi ketua. Ada dua cara alami untuk mendaftar semua kemungkinannya. Cara pertama: pilih dulu panitianya, baru tentukan siapa ketuanya. Cara kedua: pilih dulu ketuanya, baru pilih satu anggota lain dari sisanya. Peraga di bawah menggambar keduanya sebagai dua pohon — tanpa angka dulu.`,
    'Perhatikan apa yang terjadi saat kamu menyorot satu objek: objek yang sama persis muncul di pohon sebelah. Setiap objek di pohon kiri ada di pohon kanan, dan sebaliknya. Itu artinya kedua cara mencacah HIMPUNAN YANG SAMA. Dan kalau dua cara mencacah himpunan yang sama, hasilnya wajib sama — tanpa perlu dihitung. Kesamaan angkanya bukan kebetulan yang menyenangkan, bukan juga sekadar "cara memeriksa jawaban". Ia sebuah bukti: k × C(n,k) dan n × C(n−1,k−1) adalah dua tulisan untuk bilangan yang sama.',
    'Hati-hati dengan godaan yang paling umum di sini. Mencoba n = 3, 4, 5 lalu melihat angkanya cocok terasa meyakinkan — tapi itu memeriksa beberapa kasus, bukan membuktikan. Ada tiga hal yang berbeda: MENGUKUR satu kasus, MEMERIKSA banyak kasus, dan MEMBUKTIKAN untuk semua kasus. Bahkan mesin di bawah, yang memeriksa setiap n sampai 6, masih ada di golongan kedua. Yang membawa kita ke golongan ketiga adalah sebuah kalimat: "kedua cara mencacah himpunan yang sama" — kalimat itu benar untuk n berapa pun, tanpa perlu mencobanya.',
    'Kebalikannya juga penting: dua cacah yang KEBETULAN sama belum tentu mencacah himpunan yang sama. Mesin akan menunjukkan satu cara ketiga yang angkanya cocok persis, padahal objek yang dicacahnya lain sama sekali. Angka yang sama tidak membuktikan apa-apa; himpunan yang sama membuktikan segalanya.',
  ] as const,

  description:
    'Sorot objek di kedua pohon dan pastikan sendiri setiap objek muncul di keduanya. Lalu biarkan mesin membandingkan HIMPUNAN-nya (bukan angkanya), susun kalimat buktinya, dan jelaskan dengan kata-katamu sendiri.',

  nama: NAMA,
  k: 2,

  perbandingan: [
    { id: 'panitia-vs-ketua', judul: 'Panitia dulu  vs  Ketua dulu', a: 'panitia-dulu', b: 'ketua-dulu' },
    { id: 'panitia-vs-luar', judul: 'Panitia dulu  vs  Panitia lalu tandai satu orang di LUAR panitia', a: 'panitia-dulu', b: 'orang-luar' },
  ] as const satisfies readonly PerbandinganDuaCara[],

  opsiHimpunan: [
    { id: 'pasangan', teks: 'pasangan (panitia, ketuanya)' },
    { id: 'panitia', teks: 'panitia 2 orang saja' },
    { id: 'luar', teks: 'pasangan (panitia, satu orang di luarnya)' },
  ] as const satisfies readonly OpsiSlot[],
  opsiCara: [
    { id: 'panitia', teks: 'panitianya' },
    { id: 'ketua', teks: 'ketuanya' },
    { id: 'angka', teks: 'hasil hitungnya' },
  ] as const satisfies readonly OpsiSlot[],

  bebasPrompt:
    'Kenapa k × C(n,k) dan n × C(n−1,k−1) PASTI sama untuk setiap n — bukan cuma sampai n = 6 yang diperiksa mesin? Sebutkan himpunan apa yang dicacah keduanya.',

  explanation:
    'Bukti dengan mencacah dua cara selalu punya bentuk yang sama: tunjuk SATU himpunan, cacah dengan dua pengelompokan berbeda, lalu nyatakan bahwa hasilnya wajib sama karena yang dicacah adalah himpunan yang sama. Di sini himpunannya pasangan (panitia, ketuanya): dikelompokkan menurut panitia memberi k × C(n,k), dikelompokkan menurut ketua memberi n × C(n−1,k−1). Pemeriksaan mesin sampai n = 6 berguna untuk menangkap kesalahan, tapi bukan bukti; buktinya adalah kalimat yang berlaku untuk n berapa pun. Dan cara ketiga tadi menunjukkan sisi sebaliknya: di n = 4 angkanya sama-sama 12, padahal tidak satu objek pun sama — angka yang cocok tidak pernah cukup.',
} as const
