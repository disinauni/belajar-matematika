import type { PasanganMeja } from '../components/PutarSamaExercise.js'

/**
 * Lesson keduapuluh tujuh proyek belajar-matematika -- node kom.C27 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): susunan melingkar. Rezim PS + PM, risiko_lolos_
 * prosedural ⚠, aktivitas menghitung. Instrumen MANIP / DRAG tuntas / NUM
 * (urutan literal korpus). Prasyarat C11, C14, C09 [wajib].
 *
 * Keputusan 2026-12-02: geo.G08 (rotasi sebagai gerakan yang mengawetkan)
 * adalah inti penalaran node -> DIJEMBATANI di paragraf #2: yang diawetkan
 * rotasi adalah tetangga kiri-kanan setiap orang. T04 [memperkuat] hanya
 * disebut. Lesson geo.G08 sendiri tidak dibuat (di luar v1).
 */
const NAMA = ['Ani', 'Budi', 'Citra', 'Dodi'] as const

export const lessonC27 = {
  title: 'Susunan Melingkar: Membagi dengan Banyaknya Putaran',
  judulLatihan: 'Latihan: Berapa Putaran yang Sama?',

  pembuka: [
    'Empat orang — Ani, Budi, Citra, Dodi — duduk berderet di bangku: 4! = 24 susunan. Sekarang mereka pindah ke meja bundar. Berapa susunan yang BERBEDA? Rumus yang sering dihafal adalah (n − 1)! = 6. Hari ini kita mencari dari mana pembaginya berasal, supaya varian yang sedikit berbeda tidak perlu rumus baru.',
    'Kuncinya adalah gerakan dari geometri: ROTASI. Memutar seluruh meja menggeser semua orang bersama-sama — tidak ada yang bertukar tempat dengan siapa pun. Yang diawetkan rotasi adalah hal yang penting di meja bundar: siapa duduk di kanan siapa, dan siapa di kiri siapa. Karena itu dua susunan yang hanya beda putaran kita anggap SAMA. Satu putaran penuh dibagi n langkah — sama seperti sudut 0° dan 360° berakhir di titik yang sama walau putarannya berbeda.',
    'Maka 24 susunan berderet terbagi dalam kelompok-kelompok: satu kelompok = satu susunan meja = semua bacaannya dari kursi yang berbeda. Putar meja di peraga dan lihat seluruh kelompoknya tersorot bersama. Ada berapa anggota tiap kelompok? Kalau setiap kelompok sama besar — dan itu harus dicek, bukan dianggap — banyaknya susunan meja adalah 24 dibagi ukuran kelompok.',
  ] as const,

  description:
    'Putar meja dan lihat kelompoknya tersorot, putuskan pasangan mana yang bisa disamakan dengan memutar, uji tuntas ukuran kelompok untuk meja dan kalung, lalu hitung.',

  nama: NAMA,

  pasangan: [
    { target: [0, 1, 2, 3], awal: [2, 3, 0, 1] },
    { target: [0, 1, 2, 3], awal: [1, 0, 3, 2] },
  ] as const satisfies readonly PasanganMeja[],

  numPrompt: 'Enam orang duduk di meja bundar; dua susunan yang hanya beda putaran dianggap sama. Ada berapa susunan?',
  numTarget: 120,
  umpanBalikNum: (x: number): string | null =>
    x === 720
      ? 'Itu 6!: setiap putaran dihitung sebagai susunan berbeda. Berapa putaran yang menghasilkan susunan yang sama?'
      : x === 60
        ? 'Itu dibagi 2 lagi — menganggap susunan yang arahnya terbalik sama. Itu kalung, bukan meja: di meja, tetangga kanan dan kiri berbeda.'
        : null,

  explanation:
    'Pembaginya bukan "n − 1 karena satu orang dikunci" sebagai mantra, melainkan ukuran kelompok: n putaran memberi n bacaan dari satu susunan meja, jadi n!/n = (n − 1)!. Mengunci satu orang di kursi atas memang sah — karena setiap kelompok memuat tepat satu bacaan dengan Ani di atas, tidak ada yang hilang. Untuk kalung, yang boleh dibalik, kelompoknya berukuran 2n, jadi (n − 1)!/2 — tapi hanya untuk kalung; meja tidak "selalu dibagi 2". Pertanyaan yang sama berlaku di mana saja: gerakan apa yang dianggap tidak mengubah susunan, dan berapa banyak gerakan itu?',
} as const
