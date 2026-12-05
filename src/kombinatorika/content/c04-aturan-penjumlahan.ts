import type { DuaHimpunan } from '../lib/himpunan.js'
import type { OpsiPG } from '../lib/pilihan-ganda.js'

/**
 * Lesson keempat proyek belajar-matematika -- node kom.C04 (korpus riset,
 * research/matematika-kurikulum/2026-09-03-rantai-vertikal-4-kombinatorika.md),
 * prasyarat C03 [wajib]. Pasangan lepas (genap/ganjil) murni pembanding
 * statis; pasangan beririsan (kelipatan 2/3) tempat instrumen interaktif
 * hidup; skenario PG memakai angka baru sama sekali (transfer, bukan
 * angka yang sudah terbongkar).
 */
export const lessonC04 = {
  title: 'Aturan Penjumlahan & Kasus yang Saling Lepas',
  judulLatihan: 'Latihan: Bandingkan, Kelompokkan, Prediksi, Pilih',

  himpunanLepas: {
    labelA: 'Genap (1-10)',
    labelB: 'Ganjil (1-10)',
    anggotaA: [2, 4, 6, 8, 10],
    anggotaB: [1, 3, 5, 7, 9],
  } as const satisfies DuaHimpunan,

  himpunanBeririsan: {
    labelA: 'Kelipatan 2 (1-12)',
    labelB: 'Kelipatan 3 (1-12)',
    anggotaA: [2, 4, 6, 8, 10, 12],
    anggotaB: [3, 6, 9, 12],
  } as const satisfies DuaHimpunan,

  peraga: {
    label: 'Peraga: Satukan Dua Kelompok',
    pemicu: 'Dari 1 sampai 12 ada 6 kelipatan 2 dan 4 kelipatan 3. Kalau kedua kelompok itu disatukan, ada berapa bilangan berbeda?',
  },

  pembuka: [
    'Di C03 kamu menemukan jalan pintas untuk pilihan BERTURUT-TURUT yang saling bebas: kalikan banyaknya pilihan tiap langkah. Sekarang, pertanyaan yang berbeda: bagaimana kalau bukan langkah-langkah berurutan, melainkan DUA KELOMPOK yang digabungkan?',
    'Bayangkan dua kelompok bilangan. Kalau kedua kelompok itu TIDAK PERNAH beririsan — tidak ada satu bilangan pun yang masuk keduanya — menghitung total gabungannya gampang: tinggal jumlahkan saja ukuran masing-masing kelompok. Tapi begitu ada bilangan yang masuk KEDUA kelompok sekaligus, menjumlahkan begitu saja akan menghitung bilangan itu DUA KALI.',
    'Coba sendiri di peraga di bawah: dua kelompok bilangan dari 1 sampai 12, kelipatan 2 dan kelipatan 3. Tebak dulu berapa bilangan berbeda setelah keduanya disatukan, lalu satukan dan perhatikan kartu mana yang jatuh ke tempat yang sama. Sesudahnya, dua diagram Venn membandingkan pasangan ini dengan pasangan yang benar-benar lepas (genap dan ganjil dari 1 sampai 10).',
    'Ini juga meluruskan sesuatu tentang kata "atau" dalam bahasa sehari-hari. "Kelipatan 2 ATAU kelipatan 3" terdengar seperti memilih salah satu, tapi secara matematis ia berarti "masuk salah satu (atau bahkan keduanya)" — 6 dan 12 tetap termasuk himpunan itu meski mereka anggota kedua kelompok.',
    'Aturan sesungguhnya: kamu boleh menjumlahkan ukuran dua kelompok HANYA KALAU tidak ada anggota yang masuk keduanya sekaligus (saling lepas). Kalau ada, jumlahnya harus dikurangi sebanyak anggota yang terhitung dua kali itu — atau, seperti di latihan ini, kelompoknya harus dipecah dulu jadi kasus-kasus yang benar-benar tidak beririsan.',
  ] as const,

  description:
    'Tebak dulu, lalu satukan dua kelompok kartu dan lihat apa yang menumpuk. Dua diagram Venn sesudahnya membandingkan pasangan lepas dan beririsan. Lalu kelompokkan setiap bilangan dari pasangan beririsan ke kotak yang tepat: Hanya A, Keduanya, atau Hanya B. Setelah itu, prediksi total gabungannya, dan selesaikan satu soal pilihan ganda.',

  sortirScenario:
    'Ini semua bilangan dari 1 sampai 12 yang merupakan kelipatan 2 ATAU kelipatan 3. Klik satu bilangan, lalu klik kotak yang sesuai: apakah ia HANYA kelipatan 2, KEDUANYA, atau HANYA kelipatan 3?',

  numPrompt:
    'Setelah kotak "Keduanya" terisi, kamu tahu persis berapa bilangan yang terhitung dua kali kalau asal dijumlahkan. Berapa SEBENARNYA total bilangan berbeda yang merupakan kelipatan 2 atau kelipatan 3 (dari 1 sampai 12)?',

  pgPrompt:
    'Di sebuah klub studi, 12 anggota bisa bermain catur, 9 anggota bisa bermain gobak sodor, dan 4 anggota bisa keduanya. Berapa anggota yang bisa bermain PALING TIDAK SATU dari kedua permainan itu?',

  pgOpsi: [
    { id: 'jumlah-saja', teks: '21', benar: false },
    { id: 'benar', teks: '17', benar: true },
    { id: 'irisan-saja', teks: '4', benar: false },
    { id: 'jumlah-semua', teks: '25', benar: false },
  ] as const satisfies readonly OpsiPG[],

  hints: [
    'Lihat diagram pasangan beririsan: berapa yang tertulis di wilayah tengah (irisan)? Itu bilangan yang terhitung dua kali kalau asal dijumlahkan.',
    'Kelipatan 6 (6 dan 12) adalah kelipatan 2 SEKALIGUS kelipatan 3 — mereka masuk kotak "Keduanya", bukan salah satu dari yang lain.',
    'Total bilangan berbeda = (hanya kelipatan 2) + (keduanya) + (hanya kelipatan 3). Coba jumlahkan tiga angka di tiga kotak itu, bukan langsung 6+4.',
  ] as const,

  explanation:
    'Kotak "Keduanya" yang baru saja kamu isi bukan sekadar klasifikasi — ia BUKTI. Begitu ada satu saja bilangan di kotak itu, kamu tahu pasti bahwa 6+4=10 tidak bisa jadi jawaban jumlah bilangan berbeda, karena 2 bilangan (6 dan 12) ikut dihitung di kedua sisi. Itulah kenapa jawabannya 10-2=8, bukan 10. Pelajaran yang lebih luas: memecah sebuah situasi jadi beberapa kasus itu SAH hanya kalau dua syarat terpenuhi sekaligus — semua kemungkinan tercakup, DAN tidak ada satu pun yang tercakup di lebih dari satu kasus. Banyak orang hanya memeriksa syarat pertama (semua tercakup) dan lupa syarat kedua. Cara membagi kasus yang benar juga harus mengikuti STRUKTUR pilihannya sendiri (seperti kotak Hanya-A/Keduanya/Hanya-B yang baru kamu isi), bukan sekadar mengikuti kata-kata di dalam soal — dua soal yang kalimatnya mirip bisa punya struktur kasus yang sama sekali berbeda. Simpan pelajaran ini baik-baik: nanti, ketika kasus-kasusnya sudah lebih dari dua kelompok, kamu akan bertemu situasi yang sama tapi lebih rumit — dan alat yang kamu pakai untuk membuktikan lepas-tidaknya di sini akan tetap jadi caramu bernalar.',
} as const
