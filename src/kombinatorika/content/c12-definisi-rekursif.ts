import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson keduabelas proyek belajar-matematika -- node kom.C12 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * node KEEMPAT Segmen B. Prasyarat C11 [wajib]; geo.G14 [luar/wajib], mat.N19
 * [luar/memperkuat] -- tak disurfacekan ke siswa dengan nama node, presedan
 * C07-C11.
 *
 * NOL ⚠ -- dikonfirmasi bukan bagian dari 18 node ⚠ yang diuji aturan V7
 * korpus. Instrumen: STRUK/PG/DRAG saja (nol PRED/NUM/COCOK/MANIP).
 *
 * Framing C11->C12 SENGAJA netral: bukan "sekarang dibongkar apa yang C11
 * sembunyikan" (korpus tak pernah menyatakan itu secara eksplisit) --
 * cukup "kamu sudah pakai n! termasuk 0!=1 di C11, tapi kenapa PERSIS 1?".
 */
export const lessonC12 = {
  title: 'Faktorial Sebagai Definisi Rekursif; 0! = 1 Sebagai Konsekuensi',
  judulLatihan: 'Latihan: Turunkan Basis, Pilihan Ganda, Uji Tuntas',

  peraga: {
    label: 'Peraga: Tangga Faktorial',
    pemicu: 'Kamu sudah tahu 5! = 120. Berapa 0!, faktorial dari nol?',
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Menyusun lima benda, empat benda, tiga benda... lalu menyusun nol benda. Apakah itu masih masuk akal?',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Yang barusan terjadi: setiap anak tangga turun berarti membagi, karena aturan n! = n × (n−1)! dibaca terbalik menjadi (n−1)! = n! ÷ n. Dari 1! ke 0!, aturan yang sama memberi 1 ÷ 1 = 1. Jadi 0! = 1 bukan kesepakatan sewenang-wenang yang harus dihafal; 1 adalah satu-satunya angka yang membuat aturan itu tetap benar. Itu bukan pilihan, itu konsekuensi.',
    'Tegaskan langsung satu godaan yang wajar tapi keliru: 0! BUKAN 0. "Tidak ada apa-apa untuk disusun" terdengar seperti alasan kuat untuk jawaban 0 — tapi menyusun NOL benda tetap punya TEPAT SATU cara: tidak melakukan apa-apa sama sekali. Satu cara, bukan nol cara.',
    'Mungkin kamu curiga: kalau n! didefinisikan pakai n! yang lebih kecil (n! = n × (n−1)!), bukankah itu mendefinisikan sesuatu dengan dirinya sendiri — muter-muter tanpa akhir? Tidak, selama ada titik BERHENTI. Definisi rekursif yang sehat selalu punya basis — satu titik di mana ia berhenti memanggil dirinya sendiri dan langsung menjawab. Tangga tadi menunjukkan langsung titik berhentinya.',
    '1! dan 0! bukan dua kasus terpisah yang kebetulan beda nilai — keduanya konsekuensi dari ATURAN YANG SAMA, cuma diterapkan di titik yang berbeda pada tangga yang sama.',
  ] as const,

  description:
    'Tebak dulu 0! di peraga, lalu turuni tangganya satu anak tangga sekali klik. Setelah itu susun sendiri langkah yang menurunkan 0!=1, jawab satu soal pilihan ganda, dan uji tuntas apakah aturan rekursifnya berlaku luas.',

  strukSeed: 1,

  pgPrompt: 'Kenapa 0! didefinisikan sama dengan 1?',
  pgOpsi: [
    {
      id: 'benar',
      teks: 'Karena 1 adalah satu-satunya nilai yang membuat aturan n! = n × (n−1)! tetap benar, termasuk untuk n=1',
      benar: true,
    },
    {
      id: 'salah-kesepakatan',
      teks: 'Karena matematikawan sudah sepakat begitu — aturan yang harus dihafal',
      benar: false,
    },
    {
      id: 'salah-nol',
      teks: 'Karena tidak ada benda sama sekali untuk disusun, jadi hasilnya 0',
      benar: false,
    },
    {
      id: 'salah-beda',
      teks: 'Karena situasi 0 benda dan 1 benda berbeda, jadi wajar 0! dan 1! juga berbeda',
      benar: false,
    },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Definisi rekursif TIDAK muter-muter tanpa akhir — ia berhenti di satu titik (basis), dan itu yang barusan kamu turunkan sendiri: dari 1!=1 (fakta yang sudah kamu tahu), aturan n!=n×(n−1)! diterapkan di n=1 memaksa 0!=1, bukan angka lain. Kode di balik definisi rekursif ini juga punya baris eksplisit "kalau sampai 0, berhenti, hasilnya 1" — bukan memanggil dirinya selamanya. Uji tuntas barusan mengonfirmasi (bukan membuktikan dari nol — itu tugas derivasi tadi) bahwa aturan yang sama berlaku luas, bukan cuma kebetulan di satu angka.',
} as const
