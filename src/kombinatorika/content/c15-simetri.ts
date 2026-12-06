import { hitungPermutasiR } from '../lib/faktorial.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'
import type { TripelSimetri } from '../lib/simetri.js'

/**
 * Lesson kelimabelas proyek belajar-matematika -- node kom.C15 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md), node KETUJUH Segmen B. Prasyarat C14 [wajib], C08
 * [memperkuat] -- komplemen dari C08 muncul lagi, kali ini sebagai
 * pemasangan himpunan, bukan pengurangan cacah.
 *
 * Rezim PM + PS, ⚠ risiko_lolos_prosedural, aktivitas menafsirkan.
 * Instrumen DRAG (tuntas, batas_tuntas 8) / COCOK / PG, urutan literal
 * korpus. V7 dipenuhi DRAG (berkuantifikasi) dan COCOK berpasangan.
 * Korpus §4.4: "tidak butuh parser, karena domainnya bilangan cacah kecil
 * dan penyampelan tuntas mungkin".
 *
 * Edge [analogi] ke T19 (simetri grafik fungsi genap) SENGAJA tidak
 * disurfacekan: korpus sendiri memperingatkan intuisi "cermin" membuat
 * siswa mencari sumbu yang tidak ada. Prosa hanya memakai bahasa
 * "pasangan", tak pernah "cermin".
 */

const NAMA_PERAGA = ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka'] as const

export const lessonC15 = {
  title: 'Notasi C(n,k) dan Simetri C(n,k) = C(n,n−k)',
  judulLatihan: 'Latihan: Satu Pilihan, Dua Cara Membaca',

  peraga: {
    label: 'Peraga: Siapa Ikut Mobil',
    pemicu: 'Ada 5 orang dan sebuah mobil yang muat 2. Ada 10 cara memilih 2 orang yang ikut. Ada berapa cara memilih 3 orang yang tinggal?',
    opsiTebakan: [5, 10, 15, 20, 30, 60],
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Satu mobil, lima orang, dan tidak semua bisa ikut.',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Setiap kali kamu memilih 2 orang yang ikut, kamu sekaligus — tanpa usaha tambahan — sudah menentukan 3 orang yang tinggal. Dan sebaliknya: tunjuk 3 yang tinggal, maka 2 yang ikut sudah pasti. Itulah kenapa tadi tidak ada kartu yang bertambah atau hilang. Banyaknya cara memilih 2 yang ikut PASTI sama dengan banyaknya cara memilih 3 yang tinggal — bukan karena rumusnya kebetulan cocok, tapi karena setiap pilihan di satu sisi punya tepat satu pasangan di sisi lain.',
    'Banyaknya himpunan k benda yang bisa dipilih dari n benda punya nama: C(n,k). Kamu akan menjumpainya ditulis dengan tiga cara — C(n,k), ⁿCₖ, dan n di atas k dalam kurung besar. Ketiganya BUKAN tiga benda berbeda; itu satu bilangan yang sama dengan tiga tulisan, seperti "lima", "5", dan "V".',
    'Bagaimana kalau tidak ada yang ikut sama sekali? Itu tetap satu pilihan yang sah: "semua tinggal". Jadi C(n,0) = 1, bukan 0 — persis seperti C(n,n) = 1, "semua ikut". Peraga di atas bisa kamu geser sampai k = 0 untuk melihatnya.',
    'Hati-hati: pasangan "yang ikut ↔ yang tinggal" hanya bekerja untuk HIMPUNAN. Begitu urutan penting (susunan, P), memilih 2 orang yang duduk berurutan tidak lagi setara dengan memilih 3 orang yang berurutan — karena ketiga orang yang tinggal tidak sedang disusun. Mesin di bawah akan memintamu menguji kedua klaim itu sendiri.',
  ] as const,

  description:
    'Tebak dulu di peraga, lalu sorot yang tinggal dan perhatikan kartunya; setelah itu geser k sampai 0. Lalu uji klaim simetri secara tuntas — untuk C dan untuk P — cocokkan notasi dengan kalimatnya, dan pilih pernyataan yang benar.',

  namaPeraga: NAMA_PERAGA,
  kPeragaAwal: 2,

  cocokSeed: 2,
  tripel: [
    { id: 'lima', notasiA: 'C(5,3)', notasiB: '{}^{5}C_{2}', verbal: 'Dari 5 orang, tentukan 2 yang TIDAK ikut' },
    { id: 'tujuh', notasiA: '\\binom{7}{4}', notasiB: 'C(7,3)', verbal: 'Dari 7 pemain, pilih 3 pemain cadangan' },
    { id: 'enam', notasiA: '{}^{6}C_{1}', notasiB: '\\binom{6}{5}', verbal: 'Dari 6 kue, pilih 5 untuk dibawa pulang' },
    { id: 'empat', notasiA: 'C(4,0)', notasiB: '\\binom{4}{4}', verbal: 'Dari 4 buku, tidak membawa satu pun' },
  ] as const satisfies readonly TripelSimetri[],

  pgPrompt: 'Mana pernyataan yang BENAR?',
  pgOpsi: [
    {
      id: 'benar',
      teks: 'C(8,3) = C(8,5), karena setiap pilihan 3 yang ikut menentukan tepat satu kelompok 5 yang tinggal',
      benar: true,
    },
    {
      // simetri-untuk-P (miskonsepsi #4), distraktor yang diminta korpus
      id: 'salah-p',
      teks: 'P(8,3) = P(8,5), karena alasannya sama: memilih 3 sama saja dengan meninggalkan 5',
      benar: false,
    },
    {
      // simetri sebagai identitas aljabar kebetulan (miskonsepsi #1)
      id: 'salah-kebetulan',
      teks: 'C(8,3) = C(8,5) hanya kebetulan, karena rumus faktorialnya kebetulan menghasilkan angka yang sama',
      benar: false,
    },
    {
      // C(n,0)=1 ditolak (miskonsepsi #2)
      id: 'salah-nol',
      teks: 'C(8,0) = 0, karena tidak memilih siapa pun bukanlah sebuah pilihan',
      benar: false,
    },
  ] as const satisfies readonly OpsiPG[],

  explanation: `Simetri C(n,k) = C(n,n−k) bukan identitas yang dicek lewat rumus faktorial — ia fakta pencacahan dengan alasan satu kalimat: setiap himpunan yang ikut punya tepat satu pasangan, himpunan yang tinggal. Dua daftar yang bisa dipasangkan satu-satu, tanpa sisa, pasti sama panjang. Cara berpikir ini — membuktikan dua cacah sama dengan memasangkan anggotanya — akan jadi alat bukti tersendiri di lesson-lesson berikutnya. Untuk susunan, pemasangan itu tidak ada: P(8,3) = ${hitungPermutasiR(8, 3)} sedangkan P(8,5) = ${hitungPermutasiR(8, 5)}, karena menyusun 3 orang berurutan tidak ada hubungannya dengan menyusun 5 orang berurutan. Dan C(n,0) = 1: "tidak memilih siapa pun" adalah satu pilihan, berpasangan dengan "semua tinggal".`,
} as const
