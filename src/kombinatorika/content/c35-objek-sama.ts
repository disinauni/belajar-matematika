import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson ketigapuluh lima proyek belajar-matematika -- node kom.C35
 * (korpus riset, research/matematika-kurikulum/2026-09-03-rantai-
 * vertikal-4-kombinatorika.md): pembilang & penyebut wajib mencacah
 * objek yang sama. Rezim PM, aktivitas membuktikan, arketipe UD + PB.
 * Instrumen STRUK / PG / BEBAS. Prasyarat C34, C19, C09, C10 [wajib].
 *
 * Korpus: node ini membayar utang yang probe stokastik (S03) tinggalkan
 * tanpa menyebutnya -- dicatat sebagai temuan terbuka untuk rantai lama,
 * tidak diedit ke dokumen probe.
 */
export const lessonC35 = {
  title: 'Pembilang dan Penyebut Wajib Mencacah Benda yang Sama',
  judulLatihan: 'Latihan: Satu Keputusan untuk Keduanya',

  peraga: {
    label: 'Peraga: Abaikan Urutan di Kedua Tempat',
    pemicu: 'Masih 5 siswa yang sama, 2 dipilih. Untuk P(keduanya putri), Wati menulis 6/10 dan Yudi menulis 3/20. Siapa yang benar?',
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Dua orang menghitung peluang yang sama dan mendapat dua jawaban yang berbeda.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Wati dan Yudi tidak salah menghitung: 6 memang banyak urutan dua putri, 10 memang banyak pasangan, 3 memang banyak pasangan putri, 20 memang banyak urutan. Setiap angka benar. Dan setiap rasio salah. Kesalahan ini istimewa: ia tidak muncul sebagai gejala apa pun. Hasilnya bilangan wajar, 0,6 atau 0,15. Satu-satunya cara ketahuan adalah membandingkannya dengan kenyataan — atau memahami sebabnya.',
    'Sebabnya: sebelum mencacah, kita membuat keputusan tentang identitas. Apakah urutan diperhatikan (C10)? Apakah dua benda dibedakan, dan menurut apa (C09)? Keputusan itu mendefinisikan BENDA apa yang dicacah. Saat saklarnya dibalik tadi, kartu hijau dan semua kartu berubah serentak, karena pembilang dan penyebut adalah cacah atas benda yang sama — yang satu cuma disaring. Jadi keputusan identitas dibuat SEKALI, dan berlaku di kedua tempat.',
    'Peraga di bawah mengunci kedua saklar bersama. Ubah keputusan di penyebut, dan pembilang ikut berubah. Coba pisahkan — dan lihat kenapa ditolak. Lalu coba saklar identitas "menurut jenis": keputusannya konsisten, tapi ada masalah lain yang sudah kamu kenal dari C33.',
  ] as const,

  description:
    'Tebak dulu siapa yang benar, lalu abaikan urutan dan lihat pembilang dan penyebut berubah serentak. Setelah itu ubah keputusan identitas yang terkunci bersama, nyatakan satu keputusan untuk pembilang dan penyebut, bandingkan dua penyelesaian yang tampak sama-sama benar, lalu jelaskan.',

  pgPrompt: 'Kantong berisi 4 bola merah dan 2 bola biru; 2 bola diambil sekaligus. Peluang satu merah dan satu biru? Penyelesaian A: 4 × 2 = 8 pasangan {merah, biru}, dari C(6,2) = 15 pasangan → 8/15. Penyelesaian B: 4 × 2 = 8 pasangan {merah, biru}, dari 6 × 5 = 30 urutan → 8/30. Setiap angka di kedua penyelesaian benar. Mana yang sah?',
  pgOpsi: [
    { id: 'keduanya', teks: 'Keduanya — setiap angkanya benar, hanya caranya berbeda', benar: false },
    { id: 'b', teks: 'B — mengambil bola memang berurut, jadi penyebutnya 30', benar: false },
    { id: 'a', teks: 'A — pembilang dan penyebutnya sama-sama mencacah pasangan tak berurut', benar: true },
    { id: 'tidak', teks: 'Tidak ada — bola merah identik satu sama lain, jadi harus dicacah menurut warna', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt: 'Jelaskan dengan kata-katamu: mengapa penyelesaian B salah, padahal 8 dan 30 sama-sama cacah yang benar? Kalau B ingin memakai 30 urutan, pembilangnya harus berapa — dan kenapa?',

  explanation:
    'B mencacah 8 PASANGAN di atas dan 30 URUTAN di bawah — dua jenis benda. Kalau penyebutnya urutan, pembilangnya juga harus urutan: (merah, biru) atau (biru, merah), 8 + 8 = 16, dan 16/30 = 8/15, sama dengan A. Dua keputusan identitas yang sah selalu sepakat; itulah ujiannya. Pilihan "menurut warna" gagal dengan cara lain: konsisten, tapi {merah, merah}, {merah, biru}, {biru, biru} tidak berpeluang sama — keputusan berurut dan tak berurut bahkan tidak sepakat satu sama lain. Satu keputusan identitas, dibuat sekali, berlaku di pembilang dan penyebut, dan menghasilkan ruang yang berpeluang sama.',
} as const
