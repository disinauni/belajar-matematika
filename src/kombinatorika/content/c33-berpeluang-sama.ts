import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketigapuluh tiga proyek belajar-matematika -- node kom.C33
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): "berpeluang sama" adalah klaim
 * pencacahan, bukan pemberian. Pembuka Segmen E. Rezim PM,
 * risiko_lolos_prosedural ⚠, aktivitas menafsirkan. Instrumen STRUK /
 * PG / BEBAS. Prasyarat C09, C26, C19 [wajib].
 *
 * Keputusan 2026-12-02: S01 (percobaan acak & ruang sampel) dan S03
 * (peluang teoretis dari ruang sampel berpeluang sama) DIJEMBATANI di
 * paragraf #1-#2, tanpa lesson S tersendiri. Larangan PRED probe
 * stokastik diwarisi: simulasi hanya tampil sebagai agregat (peraga).
 */
export const lessonC33 = {
  title: '"Berpeluang Sama" Adalah Klaim yang Harus Dicacah',
  judulLatihan: 'Latihan: Ruang Mana yang Berpeluang Sama?',

  peraga: {
    label: 'Peraga: Kumpulkan per Jumlah',
    pemicu: 'Dua dadu, satu merah dan satu putih, punya 36 pasangan (merah, putih). Berapa pasangan yang berjumlah 7?',
    opsiTebakan: [1, 3, 6, 7],
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Dua dadu dilempar, dan yang dicatat adalah jumlah keduanya.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Melempar dua dadu adalah PERCOBAAN ACAK: kita tahu apa saja yang bisa terjadi, tapi tidak tahu mana yang akan terjadi. Daftar semua hasil yang mungkin disebut RUANG SAMPEL. Kalau setiap anggota ruang sampel sama mungkinnya, peluang sebuah kejadian dihitung dengan mencacah: banyak hasil yang memenuhi dibagi banyak semua hasil. Seluruh cabang ini — mencacah — tiba-tiba menjadi alat untuk peluang.',
    'Tapi rumus itu punya syarat yang sering dilewati: "kalau setiap anggota sama mungkinnya". Yang barusan kamu lihat adalah dua ruang sampel untuk percobaan yang sama. Sebelas jumlah, 2 sampai 12, adalah semua hasil yang mungkin — benar. Tiga puluh enam pasangan juga semua hasil yang mungkin — juga benar. Keduanya sah, tapi lajurnya tidak sama besar, jadi paling banyak satu yang berpeluang sama, dan soal tidak memberitahu yang mana. Kita harus memilih, dan memilih dengan alasan.',
    'Peraga di bawah menjalankan ribuan lemparan dan menumpangkan hasilnya di atas kedua ruang. Mesin tidak pernah menunjukkan satu lemparan — satu lemparan tidak membuktikan apa pun tentang peluang. Yang bisa dilihat hanyalah pola dari banyak lemparan. Dan dua dadu yang tampak kembar? Ingat C09: dadu tidak tahu bahwa ia mirip temannya.',
  ] as const,

  description:
    'Tebak dulu berapa pasangan berjumlah 7, lalu kumpulkan ke-36 pasangan per jumlah. Setelah itu bandingkan kedua ruang sampel dengan frekuensi ribuan lemparan, pilih ruang yang berpeluang sama beserta alasannya, putuskan di antara dua jawaban, lalu jelaskan.',

  pgPrompt: 'Dua siswa menghitung peluang jumlah dua dadu sama dengan 7. Rina: "Ada 11 jumlah yang mungkin, jadi 1/11." Dodi: "Ada 6 pasangan berjumlah 7 dari 36, jadi 6/36 = 1/6." Mana yang sah?',
  pgOpsi: [
    { id: 'rina', teks: 'Rina — 7 adalah satu dari sebelas jumlah', benar: false },
    { id: 'keduanya', teks: 'Keduanya — hanya beda cara memilih ruang sampel', benar: false },
    { id: 'dodi', teks: 'Dodi — 36 pasangan berpeluang sama, 11 jumlah tidak', benar: true },
    { id: 'dua-satu', teks: 'Tidak ada — dadu identik, jadi 3 dari 21 pasangan tak berurut', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt: 'Jelaskan dengan kata-katamu: mengapa 36 pasangan berpeluang sama, padahal 11 jumlah tidak — dan mengapa warna dadu tidak mengubah apa pun.',

  explanation:
    'Rumus "yang memenuhi dibagi semuanya" bukan rumus tentang hasil; ia rumus tentang ruang sampel yang BERPELUANG SAMA. Kesamaan itu tidak diberikan — ia diturunkan: dadu adil memberi 6 muka sama mungkin, dua dadu yang tidak saling memengaruhi memberi 36 pasangan sama mungkin. Jumlah 7 dicapai enam pasangan, jumlah 2 hanya satu — itulah kenapa garis putus di peraga meleset. Dan anggapan 21 pasangan tak berurut adalah kesalahan C09 yang muncul lagi di cabang lain: membiarkan mata kita, bukan bendanya, yang memutuskan identitas.',
} as const
