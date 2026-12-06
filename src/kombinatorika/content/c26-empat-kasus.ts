import type { OpsiLangkah } from '../components/UrutanBerpikirExercise.js'
import type { KunciStruk } from '../lib/empat-kasus.js'
import type { TripelSimetri } from '../lib/simetri.js'

/**
 * Lesson keduapuluh enam proyek belajar-matematika -- node kom.C26 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): empat kasus menaruh objek ke kotak. Rezim PM,
 * risiko_lolos_prosedural ⚠, aktivitas memodelkan. Instrumen STRUK
 * (urutan berpikir; gerbang pertama) / COCOK / NUM / BEBAS
 * (sah_dengan_utang). Prasyarat C09, C10, C25, C16 [wajib].
 *
 * Kejujuran korpus: "untuk kasus keempat, tidak ada rumus, dan itu harus
 * dinyatakan sebagai fakta, bukan disembunyikan". Tambahan dari
 * implementasi: kasus objek-beda-kotak-identik juga tidak berumus satu
 * baris di tingkat ini (bilangan Stirling) -- ditulis apa adanya.
 */
export const lessonC26 = {
  title: 'Empat Kasus: Objek, Kotak, dan Dua Pertanyaan',
  judulLatihan: 'Latihan: Tanya Dua Kali Sebelum Menghitung',

  peraga: {
    label: 'Peraga: 81 Kartu yang Menyatu',
    pemicu: 'Objek 1, 2, 3, 4 ditaruh ke kotak x, y, z: ada 3⁴ = 81 penempatan, masing-masing satu kartu. Kalau keempat objek identik, yang penting hanya berapa objek di tiap kotak. Berapa kelompok yang tersisa?',
    opsiTebakan: [12, 15, 27, 81],
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Menaruh benda ke kotak kelihatan seperti satu jenis soal. Benarkah begitu?',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Menaruh objek ke kotak tampak seperti satu jenis soal dengan empat rumus untuk dihafal. Sebenarnya ia DUA pertanyaan yang sudah kamu kenal dari C09, diajukan dua kali: apakah objeknya dapat dibedakan? Apakah KOTAKNYA dapat dibedakan? Kebanyakan orang hanya pernah bertanya yang pertama. Dua jawaban ya/tidak memberi empat sel — dan pertanyaan ketiga, "boleh ada kotak kosong?", menggandakan semuanya.',
    'Barusan kamu menjawab pertanyaan pertama dengan "tidak", dan 81 penempatan menyatu menjadi kelompok. Membuat kotak identik juga menyatukan penempatan, yaitu yang hanya beda huruf kotaknya. Setiap saklar MENGGABUNG kelompok — dan rumus di tiap sel hanyalah catatan tentang berapa kelompok yang tersisa. Dua di antaranya sudah kamu kenal: nᵏ (C03) dan bintang & sekat (C25). Coba semua saklarnya di matriks di bawah.',
    'Dua sel lainnya jujur saja: tidak punya rumus satu baris. Objek beda ke kotak identik dicacah dengan bilangan Stirling — dan perhatikan, ia BUKAN 81 dibagi 3! (itu bahkan bukan bilangan bulat), karena kelompoknya tidak sama besar. Objek identik ke kotak identik adalah partisi bilangan: berapa cara menulis 4 sebagai jumlah bilangan bulat positif. Untuk ini tidak ada rumus tertutup sama sekali; satu-satunya jalan adalah mencacah dengan rapi. Itu bukan kegagalan matematika — itu fakta tentang soalnya.',
  ] as const,

  description:
    'Tebak dulu di peraga dan lihat 81 kartu menyatu, lalu pindahkan saklar matriks dan lihat daftarnya mengelompokkan ulang dirinya. Setelah itu jawab dua pertanyaan identitas sebelum memilih rumus, cocokkan situasi dengan selnya, hitung satu kasus, lalu benarkan sendiri kasus yang tak berumus.',

  situasiStruk:
    'Sebuah toko mengemas 4 donat rasa yang sama ke dalam 3 kotak berwarna merah, hijau, dan biru. Kotak boleh kosong. Jawab dalam urutan yang menurutmu benar.',

  langkahStruk: [
    { langkah: 'objek', tanya: 'Donatnya dapat dibedakan?', opsi: [{ id: 'beda', teks: 'ya, beda' }, { id: 'identik', teks: 'tidak, identik' }] },
    { langkah: 'kotak', tanya: 'Kotaknya dapat dibedakan?', opsi: [{ id: 'beda', teks: 'ya, beda' }, { id: 'identik', teks: 'tidak, identik' }] },
    { langkah: 'kosong', tanya: 'Boleh ada kotak kosong?', opsi: [{ id: 'boleh', teks: 'boleh' }, { id: 'tidak', teks: 'tidak boleh' }] },
    {
      langkah: 'rumus',
      tanya: 'Cara mencacahnya',
      opsi: [
        { id: 'pangkat', teks: 'nᵏ = 3⁴' },
        { id: 'bintang', teks: 'C(n+k−1, k) = C(6, 4)' },
        { id: 'celah', teks: 'C(k−1, n−1) = C(3, 2)' },
        { id: 'partisi', teks: 'tak berumus — dicacah' },
      ],
    },
  ] as const satisfies readonly OpsiLangkah[],

  kunciStruk: { objek: 'identik', kotak: 'beda', kosong: 'boleh', rumus: 'bintang' } as const satisfies KunciStruk,

  tripel: [
    { id: 'bb', notasiA: '5 tamu berbeda memilih salah satu dari 3 meja bernomor (meja boleh kosong)', notasiB: 'objek beda · kotak beda', verbal: 'nᵏ = 3⁵' },
    { id: 'ib', notasiA: '5 kelereng sama dibagi ke 3 anak (boleh tak dapat)', notasiB: 'objek identik · kotak beda', verbal: 'C(n+k−1, k) = C(7, 5)' },
    { id: 'bi', notasiA: '5 siswa berbeda dibagi ke dalam kelompok belajar tanpa nama, paling banyak 3 kelompok', notasiB: 'objek beda · kotak identik', verbal: 'bilangan Stirling — bukan 3⁵ / 3!' },
    { id: 'ii', notasiA: '5 kelereng sama dimasukkan ke 3 kantong polos yang sama (boleh kosong)', notasiB: 'objek identik · kotak identik', verbal: 'partisi bilangan — tak berumus, dicacah' },
  ] as const satisfies readonly TripelSimetri[],

  numPrompt: '6 buku yang berbeda judulnya disusun ke 3 rak bernomor; sebuah rak boleh kosong dan urutan buku di dalam rak diabaikan. Ada berapa cara?',
  numTarget: 729, // 3^6
  umpanBalikNum: (x: number): string | null =>
    x === 216
      ? 'Itu 6³: tiap RAK memilih buku. Yang memilih adalah tiap buku — ia memilih salah satu dari 3 rak.'
      : x === 28
        ? 'Itu C(8, 6): bintang & sekat, untuk buku yang identik. Judulnya berbeda — jawab lagi pertanyaan objeknya.'
        : null,

  bebasPrompt:
    '5 kelereng sama dimasukkan ke 3 kantong polos yang sama. Jelaskan mengapa ini sel objek-identik-kotak-identik, mengapa bintang & sekat C(7, 5) = 21 menghitung terlalu banyak, dan cacahlah sendiri berapa caranya.',

  explanation:
    'Jawabannya 5: 5, 4+1, 3+2, 3+1+1, 2+2+1. Bintang & sekat memberi 21 karena ia membedakan kantong: (3, 1, 1), (1, 3, 1), dan (1, 1, 3) dihitung tiga kali, padahal dengan kantong yang sama ketiganya satu cara. Tidak ada rumus tertutup untuk cacah partisi — matematikawan sudah mencarinya berabad-abad. Yang bisa dibawa dari lesson ini bukan empat rumus, melainkan kebiasaan bertanya dua kali sebelum menghitung: apa yang dapat dibedakan pada OBJEKNYA, dan apa yang dapat dibedakan pada KOTAKNYA.',
} as const
