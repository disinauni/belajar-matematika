import type { Terjemahan } from '../../lib/bahasa.js'
import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { lessonC14 } from '../c14-kombinasi.js'

/** English translation of kom.C14. */
export const lessonC14En = {
  title: 'Combinations: Divide by k! Because Every Set Is Counted k! Times',
  judulLatihan: 'Exercise: Measure First, Then Divide',

  peraga: {
    label: 'Demo: Fruit Salad Bowl',
    pemicu: 'There are 24 ways to put 3 of 4 fruits in three places in order. If the three just go into one fruit-salad bowl, and the order they go in does not matter, how many different fruit salads are left?',
    opsiTebakan: [3, 4, 6, 8, 12, 24],
  },

  /** Pengait di atas latihan (#86): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'You counted places in order in the previous lesson. Now the fruit just goes into one bowl, and the bowl does not care which fruit went in first.',

  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'The lanes were all the same length: 6 cards. That is no accident. One set of 3 fruits can be arranged in 3 × 2 × 1 = 6 orders, and every arrangement in the list goes into exactly one lane, the lane of the fruits it uses. So the list of 24 arrangements splits evenly into lanes of 6.',
    'You may have heard "just divide by k! to remove the order". That is not a reason; it is a spell. Dividing is only valid when every group has EXACTLY THE SAME size, like those lanes, and that itself needs a reason. If one group holds 6 and another holds 4, dividing by 6 gives a wrong answer (or not even a whole number).',
    '"24 ÷ 6" can be read in two ways: "24 shared equally among 6 people, how much does each get?" or "how many groups of 6 fit into 24?". Here only the SECOND reading makes sense, and that is exactly what you just watched: 24 cards became lanes of 6, and then the lanes were counted. The number of lanes is the number of sets.',
    'Do not get the direction mixed up: going from arrangements to sets we DIVIDE, because every set appears several times in the list of arrangements. And what we divide by is k!, not n!; only the k chosen objects get shuffled, not all n.',
  ] as const,

  description:
    'Guess first in the model, then switch order off and count the lanes. After that, state the size of each group, test that size claim exhaustively, build the argument, find a pair (n, k) with a given target, and explain it in your own words.',

  namaPeraga: ['Apple', 'Orange', 'Mango', 'Banana'] as const,
  kPeraga: 3,
  jumlahSusunanPeraga: 24,
  ukuranKelompokPeraga: 6,

  dragMinimalPasangan: 3,

  strukSeed: 3,
  potonganArgumen: [
    { id: 'susun-k', teks: 'Take one set of k objects. Those objects can be arranged in exactly k! different orders.' },
    { id: 'partisi', teks: 'Every arrangement in the list belongs to exactly one set: the set of objects it uses.' },
    { id: 'sama-besar', teks: 'So every group holds exactly k! arrangements: they are all the same size.' },
    { id: 'total', teks: 'So the number of arrangements = the number of sets × k!.' },
    { id: 'bagi', teks: 'The number of sets = the number of arrangements ÷ k!, that is, how many blocks of k! fit in.' },
    { id: 'mantra', teks: 'Divide by k! to remove the order.' },
    { id: 'bagi-n', teks: 'Divide by n!, because there are n objects that can be put in order.' },
    { id: 'kali-k', teks: 'Multiply by k!, because every set has k! orders.' },
  ] as const satisfies readonly PotonganArgumen[],

  manipTarget: 35,

  bebasPrompt:
    'In your own words: why is dividing by k! VALID here? What has to be true about the groups, and why is it actually true?',

  explanation:
    'A combination is not "a permutation without order" obtained by a spell. It is a count of a different kind of object: sets, not arrangements. The path is this: every set of k objects appears in the list of arrangements exactly k! times (because k objects can be arranged in k! ways), every arrangement belongs to exactly one set, so the list of arrangements splits evenly into blocks of size k!. Counting the blocks, how many k! fit into P(n,k), gives the number of sets. That is why the division ALWAYS comes out whole: not by luck, but because the blocks are all the same size. The exhaustive test checked that size claim in every group, not just a few. And the target 35 is reached by two different pairs, (7, 3) and (7, 4): choosing 3 fruits to go in is the same as choosing 4 to leave out. That is the subject of the next lesson. For comparison, 126 in the club problem of the previous lesson is exactly C(9,4): four committee members without positions.',
} as const satisfies Terjemahan<typeof lessonC14>
