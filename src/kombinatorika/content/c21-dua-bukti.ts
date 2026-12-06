import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { PenandaLangkah } from '../components/DuaBuktiExercise.js'
import type { HasilIsianSym } from '../components/IsianSymExercise.js'
import type { IdPotonganPascal } from '../lib/pascal.js'
import type { IdLangkahAljabar } from '../lib/dua-bukti.js'
import { periksaSymPascal } from '../lib/dua-bukti.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import { lessonC20 } from './c20-pascal.js'

/**
 * Lesson keduapuluh satu proyek belajar-matematika -- node kom.C21 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): bukti kombinatorial vs bukti aljabar untuk identitas
 * yang sama. Rezim AX, aktivitas membuktikan. Instrumen STRUK (kedua
 * bukti) / SYM / PG.
 *
 * Identitas = rekurensi Pascal C20 -- bukti kombinatorialnya dipakai ulang
 * persis (potongan c20-pascal.ts), bukti aljabarnya baru. Prasyarat luar
 * mat.N20 [wajib -- substitusi & evaluasi ekspresi] TIDAK dijembatani
 * (keputusan 2026-12-02: alat, bukan inti penalaran) -- dicatat sebagai
 * utang di README; prosa hanya mengandaikan siswa bisa menyamakan
 * penyebut pecahan. geo.G14 [memperkuat] tak dibutuhkan.
 *
 * SYM memakai parser hasil PR #21: domain 1 <= n <= 8, 0 <= k <= n,
 * titik kritis k = 0 dan k = n (korpus literal). Bentuk "dua pecahan
 * mentah" sengaja DITOLAK di tepi -- (k-1)! dan (n-1-k)! tak bermakna di
 * sana -- itulah miskonsepsi #4 korpus dalam satu umpan balik.
 */

export const lessonC21 = {
  title: 'Dua Bukti untuk Satu Identitas',
  judulLatihan: 'Latihan: Satu Identitas, Dua Bukti',

  peraga: {
    label: 'Peraga: Dua Bukti Berdampingan',
    pemicu: 'Kedua bukti di bawah sama-sama menunjukkan C(5,k) = C(4,k−1) + C(4,k). Untuk k = 0, tim tanpa anggota, bukti mana yang masih berjalan?',
  },

  /** Pengait di atas latihan (#90): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Satu identitas bisa dibuktikan dengan mencacah, atau dengan mengolah rumus. Apakah keduanya sama kuat?',

  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Di C20 kita membuktikan C(n,k) = C(n−1,k−1) + C(n−1,k) dengan mencacah: tandai satu benda, belah semua himpunan menurut memuat atau tidak memuatnya. Di sebelahnya tadi, identitas yang sama dibuktikan dengan cara yang sama sekali lain: tulis setiap C sebagai pecahan faktorial, lalu olah aljabarnya sampai kedua ruas sama.',
    'Keduanya bukti penuh. Bukti aljabar sering dianggap "yang sungguhan" dan bukti kombinatorial "cuma penjelasan" — itu keliru. Bedanya ada pada pertanyaan yang dijawab. Bukti kombinatorial menjawab MENGAPA kedua ruas sama: karena keduanya mencacah himpunan yang sama. Bukti aljabar MEMASTIKAN kedua ruas sama, langkah demi langkah, tanpa perlu tahu apa yang dicacah. Yang satu biasanya lebih pendek dan menjelaskan; yang lain lebih mekanis dan bisa dipakai bahkan saat tidak ada cerita pencacahan yang ditemukan — dan untuk sebagian identitas, cerita itu memang sulit ditemukan.',
    'Bukti aljabar punya jebakannya sendiri, dan tadi kamu melihatnya. Rumus C(n−1,k−1) = (n−1)! / ((k−1)!(n−k)!) hanya bermakna kalau k ≥ 1 — di k = 0 muncul (−1)!, yang tidak ada. Jadi bukti aljabar harus MENYATAKAN syaratnya (1 ≤ k ≤ n−1) dan menangani tepinya sendiri. Bukti kombinatorial tidak tersandung di sini: "himpunan yang memuat benda terakhir" tetap bermakna di k = 0 — himpunannya kosong. Dan seperti biasa: mencocokkan kedua ruas untuk beberapa n bukan bukti, baik dengan cara mana pun.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu ubah k sampai ke tepi dan lihat bukti mana yang tersandung. Setelah itu susun kedua bukti untuk identitas yang sama, lihat pertanyaan apa yang dijawab tiap langkahnya, tulis sendiri langkah aljabar terpentingnya, lalu putuskan bukti mana yang menjelaskan dan mana yang memastikan.',

  potonganKombinatorial: lessonC20.potongan,

  potonganAljabar: [
    { id: 'syarat', teks: 'Ambil 1 ≤ k ≤ n−1, supaya setiap faktorial di bawah bermakna.' },
    { id: 'tulis', teks: 'Tulis ruas kiri: (n−1)! / ((k−1)!(n−k)!) + (n−1)! / (k!(n−1−k)!).' },
    { id: 'samakan', teks: 'Samakan penyebut jadi k!(n−k)!: kalikan pecahan pertama dengan k/k dan yang kedua dengan (n−k)/(n−k).' },
    { id: 'jumlah', teks: 'Jumlahkan pembilangnya: (n−1)!·k + (n−1)!·(n−k) = (n−1)!·n = n!.' },
    { id: 'simpul', teks: 'Jadi ruas kiri = n! / (k!(n−k)!) = C(n,k).' },
    { id: 'cek-numerik', teks: 'Untuk n = 5, k = 2: 4 + 6 = 10 = C(5,2), jadi identitasnya benar.' },
    { id: 'coret-k', teks: 'Coret k! dengan (k−1)! sehingga tinggal k, lalu jumlahkan kedua pecahan langsung.' },
  ] as const satisfies readonly PotonganArgumen<IdLangkahAljabar>[],

  penandaKombinatorial: [
    { id: 'tandai', pertanyaan: 'Himpunan apa yang dicacah, dan dari sudut mana?' },
    { id: 'memuat', pertanyaan: 'Berapa banyak di kasus pertama — dan mengapa?' },
    { id: 'tidak', pertanyaan: 'Berapa banyak di kasus kedua — dan mengapa?' },
    { id: 'lepas', pertanyaan: 'Bolehkah kedua cacah dijumlahkan?' },
    { id: 'simpul', pertanyaan: 'Jadi mengapa kedua ruas sama?' },
  ] as const satisfies readonly PenandaLangkah<IdPotonganPascal>[],

  penandaAljabar: [
    { id: 'syarat', pertanyaan: 'Untuk k berapa saja rumusnya bermakna?' },
    { id: 'tulis', pertanyaan: 'Apa bentuk faktorial ruas kiri?' },
    { id: 'samakan', pertanyaan: 'Bagaimana dua pecahan dijadikan satu?' },
    { id: 'jumlah', pertanyaan: 'Berapa pembilangnya?' },
    { id: 'simpul', pertanyaan: 'Apakah hasilnya sama dengan ruas kanan?' },
  ] as const satisfies readonly PenandaLangkah<IdLangkahAljabar>[],

  symPrompt:
    'Tulis C(n−1,k−1) + C(n−1,k) sebagai SATU pecahan dengan penyebut k!(n−k)! — boleh dengan pembilang yang belum disederhanakan. Mesin memeriksanya di setiap 1 ≤ n ≤ 8 dan 0 ≤ k ≤ n, termasuk tepi k = 0 dan k = n.',

  periksaSym: (input: string): HasilIsianSym => {
    const { status, hasil } = periksaSymPascal(input)
    const t = hasil.titikGagal
    const pesan: Record<typeof status, string> = {
      benar: 'Setara di seluruh titik, termasuk tepi k = 0 dan k = n — bentuk satu pecahan ini bermakna di mana-mana, padahal langkah-langkah menujunya butuh 1 ≤ k ≤ n−1.',
      'tepi-tak-bermakna': `Di ${t ? `n = ${t.n}, k = ${t.k}` : 'tepi'} ekspresimu tak bermakna — ada faktorial dari bilangan negatif, seperti (k−1)! di k = 0. Kalau kamu menyalin dua pecahan mentahnya, itulah sebabnya: gabungkan dulu jadi satu pecahan berpenyebut k!(n−k)!.`,
      'tidak-setara': `Belum setara dengan C(n,k)${t ? ` — misalnya di n = ${t.n}, k = ${t.k}` : ''}. Periksa faktor pengali tiap pembilang saat menyamakan penyebut.`,
      'tak-terbaca': `Ekspresinya belum bisa dibaca: ${hasil.detail ?? ''}`,
      'peubah-asing': 'Pakai hanya n dan k.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  pgPrompt: 'Kamu sekarang punya dua bukti untuk C(n,k) = C(n−1,k−1) + C(n−1,k). Mana pernyataan yang tepat?',
  pgOpsi: [
    { id: 'tepat', teks: 'Keduanya bukti penuh; yang kombinatorial menjelaskan MENGAPA (satu himpunan dibelah dua), yang aljabar MEMASTIKAN kedua ruas sama', benar: true },
    { id: 'aljabar-saja', teks: 'Hanya bukti aljabar yang sungguhan; bukti kombinatorial cuma penjelasan informal', benar: false },
    { id: 'komb-saja', teks: 'Hanya bukti kombinatorial yang sungguhan; aljabar cuma hitung-hitungan', benar: false },
    { id: 'numerik', teks: 'Keduanya baru meyakinkan setelah dicek untuk banyak n, seperti 4 + 6 = 10', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Dua bukti, satu identitas, dua pertanyaan berbeda. Bukti kombinatorial menjawab "mengapa?" — kedua ruas mencacah himpunan yang sama — dan tidak tersandung di tepi, karena "himpunan kosong" tetap bermakna. Bukti aljabar menjawab "apakah sama?" — dan untuk itu ia butuh syarat 1 ≤ k ≤ n−1 yang harus diucapkan, karena (k−1)! di k = 0 tidak ada. Menariknya, hasil akhir aljabarnya, satu pecahan berpenyebut k!(n−k)!, bermakna lagi di tepi: jalannya butuh syarat, tujuannya tidak. Keduanya bukti penuh; mencocokkan angka untuk beberapa n tidak termasuk keduanya.',
} as const
