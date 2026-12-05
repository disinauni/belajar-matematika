import type { Terjemahan } from '../../lib/bahasa.js'
import type { DuaHimpunan } from '../../lib/himpunan.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC04 } from '../c04-aturan-penjumlahan.js'

/** English translation of kom.C04. */
export const lessonC04En = {
  title: 'The Addition Rule & Mutually Exclusive Cases',
  judulLatihan: 'Exercise: Compare, Sort, Predict, Choose',

  himpunanLepas: {
    labelA: 'Even (1-10)',
    labelB: 'Odd (1-10)',
    anggotaA: [2, 4, 6, 8, 10],
    anggotaB: [1, 3, 5, 7, 9],
  } as const satisfies DuaHimpunan,

  himpunanBeririsan: {
    labelA: 'Multiples of 2 (1-12)',
    labelB: 'Multiples of 3 (1-12)',
    anggotaA: [2, 4, 6, 8, 10, 12],
    anggotaB: [3, 6, 9, 12],
  } as const satisfies DuaHimpunan,

  peraga: {
    label: 'Demo: Combine Two Groups',
    pemicu: 'From 1 to 12 there are 6 multiples of 2 and 4 multiples of 3. If the two groups are combined, how many different numbers are there?',
  },

  pembuka: [
    'In C03 you found a shortcut for SUCCESSIVE independent choices: multiply the number of options at each step. Now a different question: what if, instead of steps in sequence, there are TWO GROUPS being combined?',
    'Imagine two groups of numbers. If the two groups NEVER overlap (no number belongs to both), counting their union is easy: just add up the sizes of the groups. But as soon as some number belongs to BOTH groups at once, simply adding will count that number TWICE.',
    'Try it yourself in the demo below: two groups of numbers from 1 to 12, multiples of 2 and multiples of 3. First guess how many different numbers there are once the two are combined, then combine them and watch which cards land in the same spot. Afterwards, two Venn diagrams compare this pair with a pair that is truly disjoint (even and odd numbers from 1 to 10).',
    'This also sets something straight about the everyday word "or". "A multiple of 2 OR a multiple of 3" sounds like picking one of the two, but mathematically it means "in at least one of them (or even both)". 6 and 12 still belong to that set even though they are members of both groups.',
    'The real rule: you may add the sizes of two groups ONLY IF no member belongs to both at once (the groups are mutually exclusive). If some do, the sum has to be reduced by the number of members counted twice, or, as in this exercise, the groups have to be split first into cases that truly do not overlap.',
  ] as const,

  description:
    'Guess first, then combine the two groups of cards and see what stacks up. The two Venn diagrams that follow compare a disjoint pair with an overlapping one. Then sort every number from the overlapping pair into the right box: Only A, Both, or Only B. After that, predict the size of the union and answer one multiple-choice question.',

  sortirScenario:
    'These are all the numbers from 1 to 12 that are a multiple of 2 OR a multiple of 3. Click a number, then click the matching box: is it ONLY a multiple of 2, BOTH, or ONLY a multiple of 3?',

  numPrompt:
    'Once the "Both" box is filled, you know exactly how many numbers get counted twice if you just add. How many different numbers from 1 to 12 are REALLY a multiple of 2 or a multiple of 3?',

  pgPrompt:
    'In a study club, 12 members can play chess, 9 members can play badminton, and 4 members can play both. How many members can play AT LEAST ONE of the two games?',

  pgOpsi: [
    { id: 'jumlah-saja', teks: '21', benar: false },
    { id: 'benar', teks: '17', benar: true },
    { id: 'irisan-saja', teks: '4', benar: false },
    { id: 'jumlah-semua', teks: '25', benar: false },
  ] as const satisfies readonly OpsiPG[],

  hints: [
    'Look at the diagram of the overlapping pair: what number is written in the middle region (the intersection)? Those are the numbers counted twice if you just add.',
    'The multiples of 6 (6 and 12) are multiples of 2 AND multiples of 3. They go in the "Both" box, not in either of the others.',
    'Number of different numbers = (only multiples of 2) + (both) + (only multiples of 3). Try adding the three numbers in those three boxes, not 6+4 straight away.',
  ] as const,

  explanation:
    'The "Both" box you just filled is not just a classification; it is PROOF. As soon as there is even one number in that box, you know for certain that 6+4=10 cannot be the count of different numbers, because 2 numbers (6 and 12) were counted on both sides. That is why the answer is 10-2=8, not 10. The broader lesson: splitting a situation into cases is VALID only when two conditions hold together: every possibility is covered, AND none is covered by more than one case. Many people check only the first condition (everything is covered) and forget the second. The right way to split into cases also has to follow the STRUCTURE of the choices themselves (like the Only-A/Both/Only-B boxes you just filled), not just the wording of the problem: two problems with similar sentences can have completely different case structures. Keep this lesson well: later, when there are more than two groups of cases, you will meet the same situation in a more complicated form, and the tool you used here to prove whether groups are disjoint will still be the way you reason.',
} as const satisfies Terjemahan<typeof lessonC04>
