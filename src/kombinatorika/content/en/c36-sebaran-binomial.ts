import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC36 } from '../c36-sebaran-binomial.js'

/** English translation of kom.C36. */
export const lessonC36En = {
  title: 'The Binomial Coefficient Inside the Binomial Distribution',
  judulLatihan: 'Exercise: From Sequences to a Distribution',

  peraga: {
    label: 'Demo: Group by Number of Hits',
    pemicu: 'A basketball player takes 4 shots; each shot is a hit (H) or a miss (M). Of the 16 possible sequences, how many have exactly 2 hits?',
    opsiTebakan: [2, 4, 6, 8],
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'A basketball player takes a few shots, and we ask how many go in.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Each shot goes in with probability p, unaffected by the other shots. "Exactly 2 hits" is not one outcome. It is every sequence with two H’s and two M’s that just gathered in the middle lane: HHMM, HMHM, HMMH, MHHM, MHMH, MMHH, six sequences. That count is C(4, 2), from C14 and C16, and it is the same as the coefficient in C22.',
    'Each of those sequences is equally likely: p × p × (1 − p) × (1 − p), multiplied in any order. So P(exactly 2 hits) = 6 × p²(1 − p)². In general, the number of sequences × the probability of each sequence. This is why k = n/2 is the most likely when p = ½: not because "the middle is more natural", but because that is where C(n, k) is largest.',
    'One new thing: if you actually have the player shoot, a single run of shots tells you nothing about the probabilities; it could be 0 hits, it could be 4. What can be predicted is the pattern of MANY runs: what fraction end with 0 hits, 1 hit, and so on. That pattern is called a distribution, and the distribution is the object, not a single outcome. Repeating hundreds of runs twice does not give exactly the same bars (variability), but the shape holds.',
  ] as const,

  description:
    'Guess first how many sequences have exactly 2 hits, then group the 16 sequences by number of hits. After that, open a bar of the distribution into its list of sequences, predict the shape of the distribution before hundreds of replications are run, write the formula, then tell one sequence apart from all of them.',

  predN: 6,
  predP: 0.5,
  replikasi: 500,

  pgPrompt: 'A fair coin is tossed 6 times. What is the probability of exactly 3 heads?',
  pgOpsi: [
    { id: 'satu', teks: '(½)⁶ = 1/64, the probability of getting three heads and three tails', benar: false },
    { id: 'separuh', teks: '3/6 = ½, three of the six tosses', benar: false },
    { id: 'rata', teks: '1/7, there are seven possible numbers of heads, 0 to 6', benar: false },
    { id: 'benar', teks: '20/64, C(6,3) = 20 sequences, each with probability 1/64', benar: true },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    '1/64 is the probability of ONE sequence, for example HHHTTT. "Exactly 3 heads" is 20 sequences at once, so 20/64, about 31%. The option 1/7 repeats the C33 mistake: the seven numbers of heads are valid outcomes, but they are not equally likely. And "5 successes out of 10" is not one outcome but C(10, 5) = 252 outcomes. This whole branch goes into that formula: C(n, k) is a count (C14), the symmetry of the bar heights is C15, and when p = ½ the heights are a row of Pascal’s triangle (C20).',
} as const satisfies Terjemahan<typeof lessonC36>
