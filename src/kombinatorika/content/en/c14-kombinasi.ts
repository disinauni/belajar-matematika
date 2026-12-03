import type { Terjemahan } from '../../lib/bahasa.js'
import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { lessonC14 } from '../c14-kombinasi.js'

/** English translation of kom.C14. */
export const lessonC14En = {
  title: 'Combinations: Divide by k! Because Every Set Is Counted k! Times',
  judulLatihan: 'Exercise: Measure First, Then Divide',

  pembuka: [
    'In the previous lesson you counted arrangements: 4 fruits, 3 places in order, 24 ways. Now the question changes slightly: you only want to CHOOSE 3 fruits for a fruit salad, and the order they go into the bowl does not matter. Apple-Orange-Mango and Mango-Apple-Orange make the same fruit salad. In lesson C10 you already decided what "counts as the same"; now the question is: how many different SETS are there?',
    'You may have heard "just divide by k! to remove the order". That is not a reason; it is a spell. Dividing is only valid when every group has EXACTLY THE SAME size, and that itself needs a reason. If one group holds 6 and another holds 4, dividing by 6 gives a wrong answer (or not even a whole number).',
    'One thing about the division itself. "24 ÷ 6" can be read in two ways: "24 shared equally among 6 people, how much does each get?" or "how many groups of 6 fit into 24?". Here only the SECOND reading makes sense; there are no 6 people receiving anything. We break the 24 arrangements into blocks of size 6, then count the blocks. The number of blocks is the number of sets.',
    'Do not get the direction mixed up: going from arrangements to sets we DIVIDE, because every set appears several times in the list of arrangements. And what we divide by is k!, not n!; only the k chosen objects get shuffled, not all n.',
  ] as const,

  description:
    'Turn off "Does order matter?" in the model and look at the size of each group before dividing. Then test that size claim exhaustively, build the argument, find a pair (n, k) with a given target, and explain it in your own words.',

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
