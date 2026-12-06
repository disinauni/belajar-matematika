import type { Kategori } from '../lib/types.js'

/**
 * Lesson pertama proyek belajar-matematika -- node kom.C01 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md).
 * Teks Indonesia asli, bukan placeholder -- siap dipakai ulang kalau nanti
 * dipasang ke situs belajar-matematika sungguhan.
 */
export const lessonC01 = {
  title: 'Mencacah Sistematis: Kemeja dan Celana',
  judulLatihan: 'Latihan: Daftar Semua Kombinasi',
  kategori: [
    { label: 'Kemeja', options: ['Merah', 'Biru'] },
    { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
  ] as const satisfies readonly Kategori[],

  peraga: {
    label: 'Peraga: Lemari Pakaian',
    pemicu: 'Di lemari ada 2 kemeja dan 3 celana. Ada berapa pasang pakaian berbeda yang bisa kamu pakai?',
  },

  /** Pengait di atas latihan (#80): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Setiap pagi kamu memasangkan satu kemeja dengan satu celana dari lemari yang sama. Bisakah kamu yakin sudah mencoba semua pasangannya?',

  /** Prosa "yang barusan terjadi" (#80), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'Daftarmu tadi terurut sendiri: semua pasangan kemeja Merah dulu, baru kemeja Biru, dan untuk setiap kemeja celananya selalu berurutan Hitam, Coklat, Abu-abu. Karena urutannya tetap, pasangan yang belum ada langsung kelihatan sebagai kartu bergaris putus di tempatnya, bukan sesuatu yang harus kamu ingat sendiri.',
    'Bandingkan dengan menulis apa saja yang terlintas di kepala, lalu berhenti kalau sudah kehabisan ide. Cara itu terasa wajar, tapi tidak memberimu cara memeriksa diri sendiri: kamu berhenti karena lelah berpikir, bukan karena tahu daftarnya sudah lengkap.',
    '"Sistematis" juga bukan berarti "ditulis rapi dalam tabel". Yang membuat daftar tadi sistematis adalah aturannya: kunci dulu satu kemeja, jalani semua celana dari awal sampai habis, baru pindah ke kemeja berikutnya. Pakai aturan itu saat menulis di kertas, dan pasangan yang terlewat akan muncul sebagai loncatan di antara dua baris yang berurutan, persis seperti kartu bergaris putus tadi.',
    'Satu hal lagi: "Merah + Hitam" dan "Hitam + Merah" bukan dua tulisan untuk dua hal berbeda — keduanya cara menulis PASANGAN yang sama. Tapi "Merah + Hitam" dan "Merah + Coklat" benar-benar dua pasangan berbeda. Yang kita cacah di sini adalah pasangan, bukan urutan penulisan pasangan itu.',
  ] as const,

  description:
    'Tebak dulu, lalu ambil satu kemeja dan satu celana dari lemari dan klik "Tambah ke Daftar". Daftarmu terurut sendiri; kartu bergaris putus berarti ada pasangan yang terlewat di posisi itu. Kalau yakin sudah lengkap, klik "Aku Yakin Sudah Lengkap!".',

  hints: [
    'Coba kunci dulu kemejanya: pasangkan Merah dengan SETIAP celana dulu, baru pindah ke Biru.',
    'Ada 2 pilihan kemeja dan 3 pilihan celana. Kalau setiap kemeja dipasangkan dengan setiap celana, berapa total pasangan yang mungkin?',
    'Kalau daftarmu menunjukkan tanda lubang, ada pasangan sah yang belum kamu tulis di antara dua baris itu — coba cari pasangan yang harusnya ada di sana kalau mengikuti aturan kunci-dulu-satu-kategori.',
  ] as const,

  explanation:
    'Kamu baru saja membuktikan sesuatu tanpa memerlukan pembuktian tambahan apa pun: daftarmu, begitu lengkap dan tanpa duplikat, ADALAH jawabannya sekaligus ADALAH bukti bahwa jawabannya benar. Tidak ada langkah terpisah "sekarang buktikan 6 itu benar" — begitu kamu punya 6 baris berbeda dan sistem tidak menemukan lubang atau duplikat lagi, itu sudah pembuktiannya. Ini istimewa, dan tidak akan bertahan lama. Mulai langkah berikutnya di jalur ini, jawaban dan pembenarannya akan berpisah: kamu akan mendapatkan angka lewat perhitungan, bukan lewat menghitung ulang setiap baris — dan begitu berpisah, keduanya tidak pernah bertemu lagi sepanjang materi ini. Itu sebabnya lesson ini tidak boleh dilewati meski rasanya "cuma mendaftar": ini satu-satunya tempat kamu akan melihat, dengan mata kepala sendiri, ke mana angka "6" itu sebenarnya merujuk.',
} as const
