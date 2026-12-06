import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { HasilIsianSym } from '../../components/IsianSymExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { periksaSymTangga } from '../../lib/tangga.js'
import type { IdPotonganTangga } from '../../lib/tangga.js'
import type { lessonC29 } from '../c29-tangga.js'

/** English translation of kom.C29. */
export const lessonC29En = {
  title: 'Recursion: Counting a Staircase from Its Last Step',
  judulLatihan: 'Exercise: From the Last Step',

  peraga: {
    label: 'Demo: Climb It Yourself',
    pemicu: 'This staircase has 4 stairs. With each step you may climb 1 or 2 stairs. How many ways are there to reach the top?',
    opsiTebakan: [4, 5, 6, 8],
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'A staircase can be climbed one or two stairs at a time.',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'For small n the paths can be listed, as you just did: n = 1 one way, n = 2 two ways (1+1, 2), n = 3 three ways, n = 4 five ways. But listing does not last long — and C12 has already shown another way: define the answer for n through the answers for smaller n.',
    'The table in the demo below reads 1, 2, 3, 5, 8. Many people see the pattern at once: "each term is the sum of the two before it." That pattern happens to be true — but seeing it does NOT YET prove it. A sequence that starts 1, 2, 3 could just as well go on 4, 5, 6. Five rows of a table fit many rules; only a reason picks out one.',
    'The reason comes from the LAST step, and your collection was already split by it. Every path to stair n ends with a step of 1 or a step of 2 — not both, and there is no other option (C04: two cases that do not overlap and cover everything). A path that ends with a step of 1 is a path to n − 1 plus one step; a path that ends with a step of 2 is a path to n − 2 plus one step. Click a row of the table: the two rows above it light up, and the list of paths splits into two colours of exactly those sizes.',
  ] as const,

  description:
    'Guess first in the model and collect every path to the top yourself. Then watch the list of paths split by the last step, guess the next row before the table goes on, derive the recursive relation, write it, then compute.',

  predPrompt: 'The table stops at n = 5 (8 ways). Before it goes on: how many ways are there to climb 6 stairs?',
  umpanBalikPred: (x: number): string | null =>
    x === 8 ? 'That is T(5). The index is off by one — 6 stairs, not 5.' : x === 10 || x === 11 ? 'The sequence does not grow by a fixed difference. Try splitting the paths to 6 by their last step.' : null,

  potongan: [
    { id: 'terakhir', teks: 'Every path to stair n ends with a step of 1 or a step of 2.' },
    { id: 'kasus1', teks: 'The paths that end with a step of 1 are a path to n − 1 followed by one step: there are T(n−1) of them.' },
    { id: 'kasus2', teks: 'The paths that end with a step of 2 are a path to n − 2 followed by one step: there are T(n−2) of them.' },
    { id: 'lepas', teks: 'No path ends with both, and no path lies outside both — the cases do not overlap and they cover everything.' },
    { id: 'jumlah', teks: 'By the sum rule: T(n) = T(n−1) + T(n−2).' },
    { id: 'basis', teks: 'This relation needs two starting points counted directly: T(1) = 1 and T(2) = 2.' },
    { id: 'pola', teks: 'The table 1, 2, 3, 5, 8 shows that each term is the sum of the two before it, so the relation is proved.' },
    { id: 'kali', teks: 'The two cases happen one after the other, so their counts multiply: T(n) = T(n−1) × T(n−2).' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganTangga>[],

  symPrompt: 'Write T(n) for n ≥ 3 with a = T(n−1) and b = T(n−2). (You may use n.)',

  periksaSym: (input: string): HasilIsianSym => {
    const h = periksaSymTangga(input)
    const pesan: Record<typeof h.status, string> = {
      benar: 'Matches for every n from 3 to 15 — including n = 3, where the base cases are first used.',
      'salah-di-basis': `Already fails at n = 3: it should be ${h.harap}, your form gives ${h.dapat}. Check with T(2) = 2 and T(1) = 1.`,
      'cocok-sebagian': `Matches at first, then fails at n = ${h.nGagal} (it should be ${h.harap}, your form gives ${h.dapat}). That is the sign of a form read off a few rows of the table, not one that was derived.`,
      'tak-terbaca': 'The expression cannot be read yet. Check the brackets and that every operation has a sign, e.g. a+b.',
      'peubah-asing': `Use only a, b and n (found: ${h.detail ?? ''}).`,
    }
    return { benar: h.status === 'benar', pesan: pesan[h.status], status: h.status }
  },

  numPrompt: 'How many ways are there to climb 10 stairs?',
  numTarget: 89,
  umpanBalikNum: (x: number): string | null => (x === 55 ? 'That is T(9). The index is off by one — check your base cases: T(1) = 1, T(2) = 2.' : x === 144 ? 'That is T(11). The index is off by one.' : null),

  explanation:
    'The relation T(n) = T(n−1) + T(n−2) is true not because the table looks that way, but because every path has exactly one last step. And recursion alone is not enough: without the base cases T(1) = 1, T(2) = 2, the same rule produces a shifted sequence — the source of the answers 55 and 144. One more honest point: recursion cannot always be turned into a simple closed formula. For this staircase there is one, but it contains the square root of five — and the quickest way to compute T(10) is still to run the recursion ten times.',
} as const satisfies Terjemahan<typeof lessonC29>
