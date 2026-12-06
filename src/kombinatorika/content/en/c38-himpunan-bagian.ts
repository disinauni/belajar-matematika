import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { IdPotonganHB } from '../../lib/himpunan-bagian.js'
import type { lessonC38 } from '../c38-himpunan-bagian.js'

/** English translation of kom.C38. */
export const lessonC38En = {
  title: 'The Number of Subsets: n Binary Decisions',
  judulLatihan: 'Exercise: In or Out',

  peraga: {
    label: 'Demo: One Letter, Twice as Many',
    pemicu: 'How many subsets does {a, b, c, d} have, including the empty set ∅ and {a, b, c, d} itself?',
    opsiTebakan: [8, 10, 15, 16],
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'From a set, we may take any of its members, as many as we like.',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'A subset of {a, b, c} is any collection formed from its members, including ∅ (taking nothing) and {a, b, c} itself (taking everything). Those two are often forgotten because they are "not real parts", yet the definition does not leave them out. You may already know the answer by heart: 2ⁿ. What just happened is the reason.',
    'The reason is C03 in its purest form. Forming a subset means deciding, for each member, one of two things: in or out. That is n decisions, each with 2 choices, whatever the earlier decisions were. The multiplication rule: 2 × 2 × … × 2 = 2ⁿ. Every letter you just added is one more decision, and that is why the cards doubled. And every sequence of decisions gives a different subset: a pairing (C18) between switches and sets.',
    'The model below shows a second fact in the same picture. Turn the switches on and see the subset highlighted in the full list. The list is grouped by size, and the count in each group is a row of Pascal’s triangle (C20). So the sum of a row of Pascal is also 2ⁿ: not a second fact to memorise, but the same fact seen from the side.',
  ] as const,

  description:
    'Guess the number of subsets first, then add the letters one by one and watch the cards double. After that, turn the switches on and see the subsets grouped by size, derive 2ⁿ from n binary decisions, test two claims with one machine, then work out a variant that cannot be memorised.',

  potongan: [
    { id: 'pola', teks: 'For n = 1, 2, 3 we get 2, 4, 8 subsets, so the pattern must be 2ⁿ.' },
    { id: 'kali', teks: 'By the multiplication rule (C03), the number of decision sequences is 2 × 2 × … × 2 = 2ⁿ.' },
    { id: 'keputusan', teks: 'Forming a subset = making n decisions: for each member, in or out.' },
    { id: 'tambah', teks: 'Each member contributes 2 subsets, so the total is 2 + 2 + … + 2 = 2n.' },
    { id: 'satu-satu', teks: 'Each sequence of decisions gives a different subset, and each subset comes from exactly one sequence, including "nothing in" (∅) and "everything in".' },
    { id: 'dua', teks: 'Each decision has 2 choices, whatever the earlier decisions were.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganHB>[],

  numPrompt: 'How many subsets of {1, 2, …, 10} have an EVEN number of members (including ∅)?',
  numTarget: 512,
  umpanBalikNum: (x: number): string | null =>
    x === 1024
      ? 'That is ALL the subsets. Only those with an even size were asked for.'
      : x === 252
        ? 'That is only those of size 5, and 5 is not even even. Even: 0, 2, 4, 6, 8, 10.'
        : x === 511 || x === 513
          ? 'Almost. Count again carefully, or look for an argument that needs no adding up.'
          : 'Hint: decide members 1 to 9 however you like. For member 10, how many choices are left that make the size even?',

  explanation:
    '512 = 2⁹. Decide the first nine members freely, 2⁹ ways, and then the 10th member is forced: in if the size so far is odd, out if it is already even. One choice, not two. If 2ⁿ is only memorised, this variant gets stuck; if 2ⁿ is understood as n binary decisions, the variant just means "the last decision is not free". Another way, through the model: add up the even-sized groups in the row of Pascal, 1 + 45 + 210 + 210 + 45 + 1 = 512, half of 1024. That the even and the odd ones are equal in number can also be seen from the binomial theorem (C22): (1 − 1)¹⁰ = 0 is the sum of that row with alternating signs.',
} as const satisfies Terjemahan<typeof lessonC38>
