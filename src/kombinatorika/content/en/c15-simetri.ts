import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { TripelSimetri } from '../../lib/simetri.js'
import type { lessonC15 } from '../c15-simetri.js'

/** English translation of kom.C15. */
export const lessonC15En = {
  title: 'The Notation C(n,k) and the Symmetry C(n,k) = C(n,n−k)',
  judulLatihan: 'Exercise: One Choice, Two Ways to Read It',

  peraga: {
    label: 'Demo: Who Gets in the Car',
    pemicu: 'There are 5 people and a car that seats 2. There are 10 ways to choose the 2 who go. How many ways are there to choose the 3 who stay?',
    opsiTebakan: [5, 10, 15, 20, 30, 60],
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'One car, five people, and not everyone can go.',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Every time you choose the 2 people who go, you have at the same time, with no extra effort, decided the 3 people who stay. And the other way round: point to the 3 who stay, and the 2 who go are already fixed. That is why no card was added or removed just now. The number of ways to choose the 2 who go MUST equal the number of ways to choose the 3 who stay. Not because the formula happens to match, but because every choice on one side has exactly one partner on the other side.',
    'The number of sets of k objects that can be chosen from n objects has a name: C(n,k). You will see it written in three ways: C(n,k), ⁿCₖ, and n over k in big brackets. These are NOT three different things; they are one and the same number written three ways, like "five", "5" and "V".',
    'What if nobody goes at all? That is still one valid choice: "everyone stays". So C(n,0) = 1, not 0, exactly like C(n,n) = 1, "everyone goes". You can slide the model above down to k = 0 to see it.',
    'Careful: the pairing "those who go ↔ those who stay" only works for SETS. As soon as order matters (arrangements, P), choosing 2 people to sit in order is no longer equivalent to choosing 3 people in order, because the three who stay are not being arranged. The machine below will ask you to test both claims yourself.',
  ] as const,

  description:
    'Guess first in the model, then highlight who stays and look at the cards; after that slide k down to 0. Then test the symmetry claim exhaustively, for C and for P, match each notation with its sentence, and choose the true statement.',

  namaPeraga: ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka'] as const,
  kPeragaAwal: 2,

  cocokSeed: 2,
  tripel: [
    { id: 'lima', notasiA: 'C(5,3)', notasiB: '{}^{5}C_{2}', verbal: 'From 5 people, decide the 2 who do NOT go' },
    { id: 'tujuh', notasiA: '\\binom{7}{4}', notasiB: 'C(7,3)', verbal: 'From 7 players, choose 3 substitutes' },
    { id: 'enam', notasiA: '{}^{6}C_{1}', notasiB: '\\binom{6}{5}', verbal: 'From 6 cakes, choose 5 to take home' },
    { id: 'empat', notasiA: 'C(4,0)', notasiB: '\\binom{4}{4}', verbal: 'From 4 books, take none at all' },
  ] as const satisfies readonly TripelSimetri[],

  pgPrompt: 'Which statement is TRUE?',
  pgOpsi: [
    {
      id: 'benar',
      teks: 'C(8,3) = C(8,5), because every choice of 3 who go fixes exactly one group of 5 who stay',
      benar: true,
    },
    {
      id: 'salah-p',
      teks: 'P(8,3) = P(8,5), for the same reason: choosing 3 is the same as leaving 5 behind',
      benar: false,
    },
    {
      id: 'salah-kebetulan',
      teks: 'C(8,3) = C(8,5) only by coincidence, because the factorial formula happens to give the same number',
      benar: false,
    },
    {
      id: 'salah-nol',
      teks: 'C(8,0) = 0, because choosing nobody is not a choice',
      benar: false,
    },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'The symmetry C(n,k) = C(n,n−k) is not an identity checked through the factorial formula. It is a counting fact with a one-sentence reason: every set of those who go has exactly one partner, the set of those who stay. Two lists that can be paired off one to one, with nothing left over, must be the same length. This way of thinking, proving two counts equal by pairing up their members, will become a proof tool of its own in later lessons. For arrangements that pairing does not exist: P(8,3) = 336 while P(8,5) = 6720, because arranging 3 people in order has nothing to do with arranging 5 people in order. And C(n,0) = 1: "choosing nobody" is one choice, paired with "everyone stays".',
} as const satisfies Terjemahan<typeof lessonC15>
