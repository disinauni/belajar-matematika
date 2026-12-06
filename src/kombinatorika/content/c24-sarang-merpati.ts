import type { PotonganArgumen } from '../components/ArgumenKelasExercise.js'
import type { IdPotonganMerpati } from '../lib/merpati.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson keduapuluh empat proyek belajar-matematika -- node kom.C24 (korpus
 * riset, research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-
 * kombinatorika.md): prinsip sarang merpati, node KONTRAS penutup Segmen
 * C. Rezim AX, aktivitas membuktikan. Instrumen STRUK / PG / inti BEBAS
 * (sah_dengan_utang, tak dinilai otomatis). Prasyarat C03 [kontras], C17
 * [wajib].
 *
 * Keputusan 2026-12-02: geo.G20 (bukti tak-langsung) dan X13 (jika-maka)
 * adalah inti penalaran node -> DIJEMBATANI di lesson: paragraf #3
 * menerangkan "andaikan kebalikannya" dan bentuk jika-maka-nya, dan STRUK
 * berbentuk argumen ingkaran. Lesson geo.G20 sendiri tidak dibuat (di
 * luar v1).
 *
 * BEBAS memakai versi bilangan korpus (miskonsepsi #4: "versi bilangan
 * tidak dikenali sebagai kasus yang sama") -- siswa harus menemukan
 * sendiri merpati (10 bilangan) dan sarang (9 sisa bagi), "bagian
 * tersulit sekaligus satu-satunya yang bernilai".
 */

export const lessonC24 = {
  title: 'Prinsip Sarang Merpati: Ada, Tanpa Tahu yang Mana',
  judulLatihan: 'Latihan: Pasti Ada — tapi yang Mana?',

  peraga: {
    label: 'Peraga: Sebar Merpatinya',
    pemicu: 'Ada 7 merpati dan 6 sarang. Bisakah kamu menaruh semua merpati tanpa ada sarang yang berisi dua?',
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Sampai C23, setiap pertanyaan berbentuk "berapa banyak?". Pertanyaan kali ini lain.',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Pertanyaan tadi bukan "berapa banyak?", tetapi "apakah PASTI?". Kita tidak menghitung berapa banyak penempatan yang punya sarang ganda — kita hanya ingin tahu apakah SEMUA penempatan punya. Percobaanmu berakhir dengan sarang ganda. Tapi percobaanmu bukan semua penempatan.',
    'Mesin di bawah mencoba ratusan penempatan, separuhnya sengaja disebar sejauh mungkin. Dengan 7 merpati dan 6 sarang, setiap percobaan punya sarang ganda. Tapi perhatikan kejujuran mesinnya: ratusan percobaan bukan semua penempatan, dan mesin tidak bisa membuktikan "selalu". Sebaliknya, beri sarang yang cukup — dan mesin langsung menemukan satu penempatan tanpa sarang ganda. Satu contoh cukup untuk MENYANGKAL; tak ada jumlah contoh yang cukup untuk MEMBUKTIKAN.',
    'Buktinya memakai cara yang belum pernah kita pakai di cabang ini: bukti tak langsung. ANDAIKAN kebalikannya benar — tidak ada sarang ganda, jadi setiap sarang berisi paling banyak satu merpati. Kalau begitu (jika–maka), banyak merpati paling banyak 6 × 1 = 6. Padahal ada 7. Pengandaian itu membawa kita ke hal yang mustahil, jadi pengandaian itu salah: pasti ada sarang ganda. Dan perhatikan apa yang TIDAK dikatakan bukti ini: ia tidak menyebut sarang yang mana, atau merpati yang mana. Ia hanya menjamin bahwa ada.',
  ] as const,

  description:
    'Tebak dulu di peraga dan coba sebar merpatinya sendiri. Lalu lihat mesin gagal membuktikan tapi berhasil menyangkal, susun argumen "andaikan kebalikannya", bedakan "ada" dari "yang mana", lalu temukan sendiri merpati dan sarangnya di soal bilangan.',

  potongan: [
    { id: 'andaikan', teks: 'Andaikan tidak ada sarang berisi 2 merpati atau lebih — setiap sarang berisi paling banyak 1.' },
    { id: 'paling-banyak', teks: 'Jika setiap sarang berisi paling banyak 1, maka seluruh merpati paling banyak n × 1 = n.' },
    { id: 'kontradiksi', teks: 'Padahal ada n + 1 merpati, lebih dari n — mustahil.' },
    { id: 'simpul', teks: 'Jadi pengandaiannya salah: ada sarang yang berisi minimal 2 merpati.' },
    { id: 'yang-mana', teks: 'Jadi merpati pertama dan merpati terakhir pasti berada di sarang yang sama.' },
    { id: 'coba', teks: 'Mesin sudah mencoba 500 penempatan dan semuanya punya sarang ganda.' },
    { id: 'terbalik', teks: 'Andaikan ada sarang berisi 2 merpati; maka merpatinya lebih banyak dari sarang.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganMerpati>[],

  pgPrompt: 'Di sebuah kelas ada 13 siswa. Apa yang PASTI benar?',
  pgOpsi: [
    { id: 'ada', teks: 'Ada (minimal) dua siswa yang lahir di bulan yang sama', benar: true },
    { id: 'januari', teks: 'Ada dua siswa yang lahir di bulan Januari', benar: false },
    { id: 'setiap', teks: 'Setiap bulan ada siswa yang lahir di bulan itu', benar: false },
    { id: 'data', teks: 'Tidak ada yang bisa dipastikan tanpa melihat tanggal lahir mereka', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt:
    'Pilih 10 bilangan bulat berbeda dari 1 sampai 100. Jelaskan kenapa PASTI ada dua di antaranya yang selisihnya habis dibagi 9. Apa merpatinya, apa sarangnya — dan apakah kamu bisa tahu dua bilangan yang mana sebelum melihat pilihannya?',

  explanation:
    'Merpatinya adalah 10 bilangan; sarangnya adalah 9 kemungkinan sisa bagi 9 (0, 1, …, 8). Sepuluh bilangan ke sembilan sisa: ada dua yang sisanya sama — dan dua bilangan bersisa sama selisihnya habis dibagi 9. Bukti ini tidak menghitung apa pun dan tidak menunjuk bilangan yang mana; itu kontras dengan seluruh cabang sejauh ini. Dua hal yang sering tergelincir: "selisih satu" sudah cukup (n + 1 merpati ke n sarang — tidak perlu jauh lebih banyak), dan prinsip ini bukan tentang burung atau kotak: ia muncul di mana pun ada lebih banyak benda daripada kategori. Bagian tersulitnya selalu sama — menemukan sendiri apa yang menjadi sarang.',
} as const
