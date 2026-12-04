import type { Language } from '@/types/lesson'
import type { UnitMetadata } from '@/types/lesson'

/**
 * Rantai kombinatorika C01-C40 (riset/research/matematika-kurikulum,
 * rantai vertikal 4), dibagi per segmen korpus: satu segmen = satu unit.
 * Unit dibuka satu per satu seiring porting dari riset-prototype; unit
 * yang belum dibuka sengaja tanpa daftar pelajaran supaya tidak ada
 * tautan ke halaman yang belum ada.
 */
export const CURRICULUM_ID: UnitMetadata[] = [
  {
    id: 1,
    slug: 'unit-1',
    title: { id: 'Mencacah Dasar', en: 'Counting Basics' },
    description: {
      id: 'Dari mendaftar satu per satu sampai aturan perkalian, penjumlahan, batasan, dan komplemen.',
      en: 'From listing one by one to the multiplication rule, the addition rule, restrictions, and complements.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Komplemen: Paling Sedikit Satu', en: 'The Complement: At Least One' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-1/01-mencacah-sistematis', title: { id: 'Mencacah Sistematis: Kemeja dan Celana', en: 'Systematic Counting: Shirts and Trousers' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/02-diagram-pohon', title: { id: 'Diagram Pohon sebagai Catatan Proses Pemilihan', en: 'Tree Diagrams as a Record of the Choosing Process' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/03-aturan-perkalian', title: { id: 'Aturan Perkalian', en: 'The Multiplication Rule' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/04-aturan-penjumlahan', title: { id: 'Aturan Penjumlahan & Kasus yang Saling Lepas', en: 'The Addition Rule & Mutually Exclusive Cases' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/05-kali-atau-tambah', title: { id: 'Kapan Dikali, Kapan Ditambah', en: 'When to Multiply, When to Add' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/06-dengan-tanpa-pengembalian', title: { id: 'Dengan vs Tanpa Pengembalian', en: 'With vs Without Replacement' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-1/07-batasan', title: { id: 'Batasan yang Mengubah Banyaknya Pilihan', en: 'Restrictions That Change the Number of Options' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-1/08-komplemen', title: { id: "Mencacah Lewat Komplemen ('Paling Sedikit Satu')", en: "Counting Through the Complement ('At Least One')" }, estimatedTime: 25, isProject: false },
    ],
  },
  {
    id: 2,
    slug: 'unit-2',
    title: { id: 'Susunan & Faktorial', en: 'Arrangements & Factorials' },
    description: {
      id: 'Kapan dua hasil dianggap sama, kapan urutan penting, faktorial, permutasi, kombinasi, dan huruf kembar.',
      en: 'When two outcomes count as the same, when order matters, factorials, permutations, combinations, and repeated letters.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Huruf Kembar: Satu Faktorial per Kelompok', en: 'Repeated Letters: One Factorial per Group' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-2/09-objek-identitas', title: { id: 'Objek Dapat Dibedakan vs Tidak Dapat Dibedakan', en: 'Distinguishable vs Indistinguishable Objects' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/10-urutan-penting', title: { id: 'Urutan Penting vs Urutan Tidak Penting', en: 'Order Matters vs Order Does Not Matter' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/11-permutasi', title: { id: 'Permutasi n Objek Berbeda = n!', en: 'Permutations of n Different Objects = n!' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/12-faktorial-rekursif', title: { id: 'Faktorial Sebagai Definisi Rekursif; 0! = 1 Sebagai Konsekuensi', en: 'The Factorial as a Recursive Definition; 0! = 1 as a Consequence' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/13-permutasi-r', title: { id: 'Permutasi r dari n', en: 'Permutations of r from n' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/14-kombinasi', title: { id: 'Kombinasi: Dibagi k! karena Setiap Himpunan Tercacah k! Kali', en: 'Combinations: Divide by k! Because Every Set Is Counted k! Times' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-2/15-simetri', title: { id: 'Notasi C(n,k) dan Simetri C(n,k) = C(n,n−k)', en: 'The Notation C(n,k) and the Symmetry C(n,k) = C(n,n−k)' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/16-objek-identik', title: { id: 'Permutasi dengan Objek Identik', en: 'Permutations with Identical Objects' }, estimatedTime: 25, isProject: false },
    ],
  },
  {
    id: 3,
    slug: 'unit-3',
    title: { id: 'Kombinasi & Binomial', en: 'Combinations & the Binomial' },
    description: {
      id: 'Mencacah dua cara, memasangkan, pencacahan berlebih, segitiga Pascal, teorema binomial, inklusi-eksklusi, dan prinsip sarang merpati.',
      en: "Counting two ways, pairing up, overcounting, Pascal's triangle, the binomial theorem, inclusion-exclusion, and the pigeonhole principle.",
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Sarang Merpati: Ada, Tanpa Tahu yang Mana', en: 'Pigeonholes: It Exists, Without Knowing Which' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-3/17-dua-cara', title: { id: 'Mencacah Dua Cara: Hasilnya Wajib Sama', en: 'Counting Two Ways: The Results Must Agree' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/18-bijeksi', title: { id: 'Argumen Bijektif: Memasangkan, Bukan Menghitung', en: 'Bijective Arguments: Pairing Up, Not Calculating' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/19-cacah-berlebih', title: { id: 'Pencacahan Berlebih: Kesalahan yang Tak Terlihat dari Jawabannya', en: 'Overcounting: A Mistake You Cannot See in the Answer' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/20-pascal', title: { id: 'Rekurensi Pascal: Teorema, Bukan Pola', en: "Pascal's Recurrence: A Theorem, Not a Pattern" }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/21-dua-bukti', title: { id: 'Dua Bukti untuk Satu Identitas', en: 'Two Proofs of One Identity' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/22-binomial', title: { id: 'Teorema Binomial: Koefisien sebagai Cacah', en: 'The Binomial Theorem: Coefficients as Counts' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/23-inklusi-eksklusi', title: { id: 'Inklusi–Eksklusi: Membuang yang Terhitung Dua Kali', en: 'Inclusion–Exclusion: Removing What Was Counted Twice' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/24-sarang-merpati', title: { id: 'Prinsip Sarang Merpati: Ada, Tanpa Tahu yang Mana', en: 'The Pigeonhole Principle: It Exists, Without Knowing Which' }, estimatedTime: 25, isProject: false },
    ],
  },
  {
    id: 4,
    slug: 'unit-4',
    title: { id: 'Strategi Mencacah', en: 'Counting Strategies' },
    description: {
      id: 'Bintang dan sekat, empat kasus objek ke kotak, susunan melingkar, memilih strategi, rekursi, jalur grid, ledakan kombinatorial, dan ruang pencarian.',
      en: 'Stars and bars, the four cases of objects into boxes, circular arrangements, choosing a strategy, recursion, grid paths, combinatorial explosion, and search spaces.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Ruang Pencarian: Kemungkinan Bukan Langkah', en: 'Search Spaces: Possibilities Are Not Steps' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-4/25-bintang-sekat', title: { id: 'Bintang dan Sekat: Membagi Benda yang Kembar', en: 'Stars and Bars: Sharing Out Identical Objects' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/26-empat-kasus', title: { id: 'Empat Kasus: Objek, Kotak, dan Dua Pertanyaan', en: 'Four Cases: Objects, Boxes, and Two Questions' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-4/27-melingkar', title: { id: 'Susunan Melingkar: Membagi dengan Banyaknya Putaran', en: 'Circular Arrangements: Dividing by the Number of Rotations' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/28-strategi', title: { id: 'Memilih Strategi: Tiga Jalan ke Bilangan yang Sama', en: 'Choosing a Strategy: Three Roads to the Same Number' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/29-tangga', title: { id: 'Rekursi: Mencacah Tangga dari Langkah Terakhirnya', en: 'Recursion: Counting a Staircase from Its Last Step' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/30-grid', title: { id: 'Jalur pada Grid: Memilih di Mana Melangkah ke Kanan', en: 'Paths on a Grid: Choosing Where to Step Right' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/31-ledakan', title: { id: 'Ledakan Kombinatorial: Mengapa Kita Tidak Sekadar Mendaftar', en: 'Combinatorial Explosion: Why We Do Not Just List Everything' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/32-ruang-cari', title: { id: 'Ruang Pencarian: Banyaknya Kemungkinan Bukan Banyaknya Langkah', en: 'Search Spaces: The Number of Possibilities Is Not the Number of Steps' }, estimatedTime: 25, isProject: false },
    ],
  },
  {
    id: 5,
    slug: 'unit-5',
    title: { id: 'Mencacah untuk Peluang', en: 'Counting for Probability' },
    description: {
      id: 'Hasil yang berpeluang sama, peluang sebagai rasio dua cacah atas benda yang sama, sebaran binomial, orde besaran, himpunan bagian, dan koefisien binomial di luar kombinatorika, ditutup dengan C(n, 2).',
      en: 'Equally likely outcomes, probability as a ratio of two counts of the same objects, the binomial distribution, orders of magnitude, subsets, and binomial coefficients outside combinatorics, closing with C(n, 2).',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'C(n, 2): Satu Bilangan, Empat Jalan', en: 'C(n, 2): One Number, Four Roads' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-5/33-berpeluang-sama', title: { id: '"Berpeluang Sama" Adalah Klaim yang Harus Dicacah', en: '"Equally Likely" Is a Claim You Have to Count' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/34-rasio', title: { id: 'Peluang sebagai Rasio Dua Cacah', en: 'Probability as a Ratio of Two Counts' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/35-objek-sama', title: { id: 'Pembilang dan Penyebut Wajib Mencacah Benda yang Sama', en: 'The Numerator and the Denominator Must Count the Same Objects' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/36-sebaran-binomial', title: { id: 'Koefisien Binomial di Dalam Sebaran Binomial', en: 'The Binomial Coefficient Inside the Binomial Distribution' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/37-orde-besaran', title: { id: 'Orde Besaran: Jawaban yang Tepat untuk Pertanyaan yang Tepat', en: 'Order of Magnitude: The Right Answer to the Right Question' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/38-himpunan-bagian', title: { id: 'Banyaknya Himpunan Bagian: n Keputusan Biner', en: 'The Number of Subsets: n Binary Decisions' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/39-binomial-luar', title: { id: 'Koefisien Binomial di Luar Kombinatorika', en: 'Binomial Coefficients Outside Combinatorics' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/40-satu-bilangan', title: { id: 'C(n, 2): Satu Bilangan, Empat Jalan', en: 'C(n, 2): One Number, Four Roads' }, estimatedTime: 30, isProject: false },
    ],
  },
]

export function getCurriculum(_lang: Language): UnitMetadata[] {
  return CURRICULUM_ID
}

export function getUnit(slug: string): UnitMetadata | undefined {
  return CURRICULUM_ID.find(u => u.slug === slug)
}

export function getTotalLessons(): number {
  return CURRICULUM_ID.reduce((sum, unit) => sum + unit.lessons.length, 0)
}

export function getNextLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  const allLessons = CURRICULUM_ID.flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx === -1 || idx >= allLessons.length - 1) return null
  const next = allLessons[idx + 1]
  if (!next) return null
  return { slug: next.slug, unitSlug: next.unitSlug }
}

export function getPrevLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  const allLessons = CURRICULUM_ID.flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx <= 0) return null
  const prev = allLessons[idx - 1]
  if (!prev) return null
  return { slug: prev.slug, unitSlug: prev.unitSlug }
}

export function getLessonUrl(lang: Language, lessonSlug: string): string {
  const parts = lessonSlug.split('/')
  if (parts.length !== 2) return `/${lang}/curriculum`
  const [unitSlug, lessonId] = parts
  return `/${lang}/learn/${unitSlug}/${lessonId}`
}
