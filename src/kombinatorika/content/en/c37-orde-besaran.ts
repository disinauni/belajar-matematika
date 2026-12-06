import type { ButirEst } from '../../components/LedakanExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import { lessonC37 } from '../c37-orde-besaran.js'

/** English translation of kom.C37. */
export const lessonC37En = {
  title: 'Order of Magnitude: The Right Answer to the Right Question',
  judulLatihan: 'Exercise: How Big, Not Exactly How Many',

  peraga: {
    label: 'Demo: Place 20!',
    pemicu: 'There are 20! ways to order 20 cities. On this marked number line, where does 20! go?',
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'It is hard to feel how big a giant number is from its digits alone.',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'A deck of 52 cards is shuffled. How many possible orders are there? 52!, which is 80,658,175,170,943,878,571,660,636,856,403,766,975,289,505,440,883,277,824,000,000,000,000. That number is correct, and almost useless: nobody can feel how big it is by reading its digits. "About 8 × 10⁶⁷" tells you more: roughly an eight followed by 67 zeros.',
    'Remember from C31: 10ᵏ is a 1 followed by k zeros, so the power measures the LENGTH of a number. The number line you just used takes that power as its distance, which is why the atoms in a grain of salt and 20! fit on one line. The order of magnitude of a number is the largest power of 10 that does not exceed it. To compare two giant numbers, compare their orders, not how many symbols happen to be written down: on paper "2⁶⁴" looks smaller than "20!", yet it is bigger.',
    'An estimate is not "work it out, then round". It is an answer in its own right to the question "how big?", and it is useful precisely BEFORE you calculate: if your exact calculation later lands far from its order, one of the two is wrong. On the number line, choose another count and see where it lands.',
  ] as const,

  description:
    'Guess first where 20! falls, then place it on a marked logarithmic number line and try other counts. After that, estimate how many zeros they have, tell the number of digits apart from the power, then check an exact calculation against your estimate.',

  butirEst: [
    { prompt: 'Ways to shuffle 52 cards: 52!. Roughly 10 to the power of what? (Hint: 52 factors, half of them bigger than 26.)', log10: lessonC37.butirEst[0].log10 },
    { prompt: 'Poker hands: choosing 5 cards out of 52, C(52, 5). Roughly 10 to the power of what? Do not work it out exactly; estimate.', log10: lessonC37.butirEst[1].log10 },
  ] as const satisfies readonly ButirEst[],

  pgPrompt: '52! written out in full has 68 digits. Which statement is most accurate?',
  pgOpsi: [
    { id: '68', teks: '52! ≈ 8 × 10⁶⁸, since 68 digits means a power of 68', benar: false },
    { id: '67', teks: '52! ≈ 8 × 10⁶⁷, since a 68-digit number starts at 10⁶⁷', benar: true },
    { id: '69', teks: '52! ≈ 8 × 10⁶⁹, rounded up to be safe', benar: false },
    { id: '52', teks: '52! ≈ 10⁵², one power for each card', benar: false },
  ] as const satisfies readonly OpsiPG[],

  numPrompt: 'Now work it out exactly: how many 5-card poker hands are there from 52 cards, C(52, 5)?',
  numTarget: 2598960,
  umpanBalikNum: (x: number): string | null =>
    x === 311875200
      ? 'That is 52 × 51 × 50 × 49 × 48: orders of cards. In a hand the order does not matter, so divide by 5!. Notice too: 3 × 10⁸ is two orders above your estimate.'
      : x > 0 && Math.abs(Math.floor(Math.log10(x)) - 6) >= 2
        ? `Your number has order ${Math.floor(Math.log10(x))}, far from the estimate you passed with (order 6). One of them is wrong, and the estimate that passed is the cheaper one to trust.`
        : null,

  explanation:
    'C(52, 5) = 2,598,960: order 6, exactly as the estimate you made before calculating. That is the cheapest use of an order of magnitude: a sanity check. 52! ≈ 8 × 10⁶⁷ lies between the number of water molecules in a glass of water and the number of atoms in the universe, and every time a deck is shuffled properly, that order has almost certainly never appeared before in history. "About 10⁶⁷" is not a lazy answer; for the question "how big?", it is the right answer.',
} as const satisfies Terjemahan<typeof lessonC37>
