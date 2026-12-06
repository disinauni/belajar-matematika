import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC10 } from '../c10-urutan.js'

/** English translation of kom.C10. */
export const lessonC10En = {
  title: 'Order Matters vs Order Does Not Matter',
  judulLatihan: 'Exercise: Match, Group, Paired Multiple Choice',

  peraga: {
    label: 'Demo: Marbles in Two Pockets',
    pemicu: 'There are 6 ways to put 2 of 3 marbles into the Left pocket and then the Right pocket. If all that matters is WHICH marbles were taken, not which pocket, how many different results are left?',
    opsiTebakan: [1, 2, 3, 4, 5, 6],
  },

  /** Pengait di atas latihan (#86): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Red then Blue, or Blue then Red: on paper they are two different things to write. But are they two different results?',

  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'The Red–Blue and Blue–Red cards did not disappear; both moved into the same lane because you decided that order does not matter. This is the same decision as in the previous lesson: whether two results count as the same. The difference is that this time what gets swapped is not the identity of the objects but the order they are written in.',
    'Pay close attention to the direction, because this is the most damaging trap in the lesson: once order does NOT matter, the count SHRINKS, from 6 to 3. It never grows. One of the most common mistakes is thinking "since the order is free, just multiply by the number of possible orders". That is the wrong way round.',
    'And the word "arranged" or "chosen" in a problem does NOT decide whether order matters. 3 apples of 5 varieties "arranged" in one basket: the order does NOT matter, because the basket does not tell apart the positions of what is inside. On the other hand, "choosing" a Chair and a Vice-Chair from 4 candidates: here the order DOES matter, because the two roles are different. Key words can mislead you; what decides it is WHETHER swapping the order changes the result.',
  ] as const,

  description:
    'Guess first in the model, then switch order off and watch the cards that only differ in order gather in one lane. After that, match each situation with its result, group the list until 10 groups are left, and finish two paired multiple-choice questions.',

  cocokPasangan: [
    {
      id: 'lari-finish',
      situasi: '3 runners (Ana, Budi, Cinta) finish in 1st, 2nd and 3rd place in a race.',
      verdict: 'Order matters → 6 ways',
    },
    {
      id: 'piket-bersama',
      situasi: '3 of 5 different children (Ana, Budi, Cinta, Dedi, Eka) are chosen to do classroom cleaning duty together (no special roles).',
      verdict: 'Order does not matter → 10 ways',
    },
    {
      id: 'ketua-wakil',
      situasi: 'From 4 different candidates (Ana, Budi, Cinta, Dedi), 2 are chosen to be Chair and Vice-Chair (different roles).',
      verdict: 'Order matters → 12 ways',
    },
    {
      id: 'apel-keranjang',
      situasi: '3 apples of 5 different varieties are arranged in one basket (the basket does not tell apart the positions of the fruit inside).',
      verdict: 'Order does not matter → 10 ways',
    },
  ],

  pg1Prompt: 'The last 3 digits of a phone number are made from 4 different digits (1, 2, 3, 4), with no repeats. How many different 3-digit endings are possible?',
  pg1Opsi: [
    { id: 'benar', teks: '24', benar: true },
    { id: 'salah-tertukar', teks: '4', benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-1', teks: '1', benar: false },
  ] as const satisfies readonly OpsiPG[],

  pg2Prompt: 'From 4 different people (Ana, Budi, Cinta, Dedi), a TEAM of three is chosen for a project (no different roles or positions within the team). How many different teams are possible?',
  pg2Opsi: [
    { id: 'benar', teks: '4', benar: true },
    { id: 'salah-tertukar', teks: '24', benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-1', teks: '1', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Notice: the two multiple-choice questions you just answered have an identical PHYSICAL SETUP: 4 candidates, pick 3. Only one thing changed: the order decision. When the positions have different roles (a phone number, where the first, second and third digit are clearly different positions), the answer is 24. When there are no different roles (a team, where all three members are equal), the answer is 4. Much smaller, because many arrangements of digits or names written in a different order turn out to stand for exactly the same team. Keep these two numbers side by side in your head, without rushing to find a formula linking them; that is something you will meet later. For now, what matters is this: order is part of "counts as the same", just like objects are. Both are decisions you make BEFORE counting, not after.',
} as const satisfies Terjemahan<typeof lessonC10>
