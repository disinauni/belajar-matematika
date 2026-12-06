import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { HasilIsianSym } from '../../components/IsianSymExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { periksaSymBintang } from '../../lib/bintang-sekat.js'
import type { IdPotonganBintang } from '../../lib/bintang-sekat.js'
import type { lessonC25 } from '../c25-bintang-sekat.js'

/** English translation of kom.C25. */
export const lessonC25En = {
  title: 'Stars and Bars: Sharing Out Identical Objects',
  judulLatihan: 'Exercise: A Pairing, Not a Spell',

  peraga: {
    label: 'Demo: One Row, One Distribution',
    pemicu: 'Five identical sweets are shared among Ani, Budi and Citra; a child may get none. Below, ★ is a sweet and | separates one child\'s share from the next. How many ways are there to share them?',
    opsiTebakan: [9, 15, 21, 243],
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Five identical sweets are shared among three children, and a child may get none.',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Before looking for a formula, answer the two questions from C09 and C10. Can the sweets be told apart? No — all that matters is how many each child gets. Can the children be told apart? Yes — Ani getting 3 is not the same as Citra getting 3. Today\'s formula only holds when the answers are exactly these; the words "repetition allowed" in a problem are not enough.',
    'What you just used is a PAIRING, as in C18. Ani\'s sweets are written as stars, then a bar, then Budi\'s sweets, a bar, then Citra\'s sweets. The distribution (2, 2, 1) becomes ★★|★★|★; the distribution (0, 5, 0) becomes |★★★★★|. Bars are only needed BETWEEN the children — three children, two bars, not three. And every row of five stars and two bars can be read back into exactly one distribution.',
    'So counting distributions is the same as counting rows. A row is fixed by the positions of its five stars among 5 + 2 = 7 places: C(7, 5) = 21. For k objects and n children: k stars, n − 1 bars, n + k − 1 places, C(n+k−1, k).',
  ] as const,

  description:
    'Guess first in the model and move the bars until you have a few distributions. Then build the argument for the pairing, test exhaustively how many bars is right, write the general form, then use the pairing on a variant that a memorised formula cannot answer.',

  anak: ['Ani', 'Budi', 'Citra'],
  pembagianAwal: [2, 2, 1],

  potongan: [
    { id: 'tulis', teks: 'Every distribution is written as a row: the first child\'s sweets as stars, a bar, the second child\'s sweets, a bar, and so on.' },
    { id: 'hitung', teks: 'The row always contains k stars and n − 1 bars — bars only stand between two children.' },
    { id: 'balik', teks: 'Conversely, every row of k stars and n − 1 bars reads back into exactly one distribution: the stars before the first bar belong to the first child, and so on.' },
    { id: 'posisi', teks: 'A row is fixed by the positions of its k stars among n + k − 1 places.' },
    { id: 'simpul', teks: 'So the number of distributions = the number of rows = C(n+k−1, k).' },
    { id: 'sekat-n', teks: 'The row uses n bars, one for each child.' },
    { id: 'kata-kunci', teks: 'The formula C(n+k−1, k) is used because the problem says "repetition allowed".' },
    { id: 'urut', teks: 'The sweets are numbered so that the order of the distribution can be counted.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganBintang>[],

  symPrompt: 'Write the number of ways to share k identical sweets among n children, using factorials (use n, k and !).',

  periksaSym: (input: string): HasilIsianSym => {
    const { status } = periksaSymBintang(input)
    const pesan: Record<typeof status, string> = {
      benar: 'Equivalent to C(n+k−1, k) for every n and k checked — including k = 0 (one way: nobody gets any).',
      tertukar: 'n and k are swapped: that is C(n+k−1, n). What gets its positions chosen is the k stars (or the n − 1 bars) — not n.',
      'lupa-minus-satu': 'That is C(n+k, k): a row with n bars. How many bars are needed to separate n children?',
      'tanpa-ulang': 'That is C(n, k): choosing k DIFFERENT children, each getting at most one sweet. Here a child may get many.',
      'urutan-penting': 'nᵏ treats the sweets as different (each sweet chooses its own child). The sweets here are identical — check your C09 answer again.',
      'tidak-setara': 'Not equivalent yet. Count the places: k stars plus how many bars?',
      'tak-terbaca': 'The expression cannot be read yet. Check the brackets and that every operation has a sign, e.g. (n+k-1)!/(k!*(n-1)!).',
      'peubah-asing': 'Use only n and k.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  anakManip: ['Ani', 'Budi', 'Citra', 'Dodi'],
  kManip: 7,

  explanation:
    'The formula C(n+k−1, k) is only a summary; what is really being learned is the pairing. That is why the variant "every child gets at least one" can be answered without a new formula: the bars move into the gaps between the stars, C(k−1, n−1). Another road to the same number goes through C16: a star-and-bar row is a word with k identical letters ★ and n − 1 identical letters |, so (n+k−1)! / (k! (n−1)!). Two roads, one number — and both are only valid once the two identity questions have been answered: the objects are identical, the recipients are different.',
} as const satisfies Terjemahan<typeof lessonC25>
