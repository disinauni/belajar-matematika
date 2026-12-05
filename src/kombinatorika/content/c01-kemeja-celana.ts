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

  pembuka: [
    'Bayangkan kamu punya 2 kemeja (Merah, Biru) dan 3 celana (Hitam, Coklat, Abu-abu). Setiap pagi kamu pasangkan satu kemeja dengan satu celana. Ada berapa kombinasi pasangan yang mungkin kamu pakai?',
    'Kamu bisa mulai dengan menuliskan semua kemungkinan satu per satu. Tapi coba perhatikan: kalau kamu menuliskannya asal — apa saja yang terlintas di kepala, dalam urutan apa saja — bagaimana kamu tahu kapan berhenti? Bagaimana kamu yakin tidak ada satu pasangan pun yang terlewat, dan tidak ada satu pasangan pun yang kamu tulis dua kali?',
    '"Mendaftar semua yang terpikir lalu berhenti kalau sudah kehabisan ide" terasa seperti cara kerja yang wajar, tapi itu tidak memberimu cara memeriksa diri sendiri — kamu berhenti karena lelah berpikir, bukan karena tahu sudah lengkap.',
    '"Sistematis" juga bukan berarti "ditulis rapi dalam tabel". Kamu bisa menulis rapi dan tetap kehilangan satu pasangan, atau menulis berantakan dan tetap lengkap — asal caranya sistematis dalam arti yang sebenarnya: diurutkan menurut aturan yang menjamin setiap kemungkinan pasti kamu temui, tepat satu kali.',
    'Aturan paling sederhana: kunci dulu satu kategori (misalnya kemejanya), lalu variasikan kategori yang lain (celananya) dari awal sampai habis, baru pindah ke pilihan kemeja berikutnya. Ikuti aturan ini dengan disiplin, dan daftarmu otomatis terurut — begitu terurut, lubang (pasangan yang terlewat) jadi kelihatan: ia muncul sebagai "loncatan" di antara dua entri yang berurutan.',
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
