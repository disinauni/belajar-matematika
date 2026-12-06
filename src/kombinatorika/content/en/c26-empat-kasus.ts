import type { OpsiLangkah } from '../../components/UrutanBerpikirExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { TripelSimetri } from '../../lib/simetri.js'
import { lessonC26 } from '../c26-empat-kasus.js'

/** English translation of kom.C26. */
export const lessonC26En = {
  title: 'Four Cases: Objects, Boxes, and Two Questions',
  judulLatihan: 'Exercise: Ask Twice Before Counting',

  peraga: {
    label: 'Demo: 81 Cards That Merge',
    pemicu: 'Objects 1, 2, 3, 4 go into boxes x, y, z: there are 3⁴ = 81 placements, one card each. If the four objects are identical, all that matters is how many objects are in each box. How many groups are left?',
    opsiTebakan: [12, 15, 27, 81],
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Putting things into boxes looks like one kind of problem. Is it really?',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Putting objects into boxes looks like one kind of problem with four formulas to memorise. Really it is TWO questions you already know from C09, asked twice: can the objects be told apart? Can the BOXES be told apart? Most people have only ever asked the first one. Two yes/no answers give four cells — and a third question, "may a box be empty?", doubles all of them.',
    'You just answered the first question with "no", and the 81 placements merged into groups. Making the boxes identical also merges placements, namely those that differ only in the letters on the boxes. Every switch MERGES groups — and the formula in each cell is only a record of how many groups are left. You already know two of them: nᵏ (C03) and stars and bars (C25). Try all the switches in the matrix below.',
    'The other two cells, honestly: they have no one-line formula. Distinct objects into identical boxes are counted with Stirling numbers — and note that this is NOT 81 divided by 3! (that is not even a whole number), because the groups are not all the same size. Identical objects into identical boxes are partitions of a number: how many ways there are to write 4 as a sum of positive whole numbers. For these there is no closed formula at all; the only way is to count carefully. That is not a failure of mathematics — it is a fact about the problem.',
  ] as const,

  description:
    'Guess first in the model and watch 81 cards merge, then flip the switches of the matrix and watch the list regroup itself. After that, answer the two identity questions before choosing a formula, match situations with their cells, compute one case, then justify for yourself the case that has no formula.',

  situasiStruk:
    'A shop packs 4 doughnuts of the same flavour into 3 boxes coloured red, green and blue. A box may be empty. Answer in the order you think is right.',

  langkahStruk: [
    { langkah: 'objek', tanya: 'Can the doughnuts be told apart?', opsi: [{ id: 'beda', teks: 'yes, distinct' }, { id: 'identik', teks: 'no, identical' }] },
    { langkah: 'kotak', tanya: 'Can the boxes be told apart?', opsi: [{ id: 'beda', teks: 'yes, distinct' }, { id: 'identik', teks: 'no, identical' }] },
    { langkah: 'kosong', tanya: 'May a box be empty?', opsi: [{ id: 'boleh', teks: 'yes' }, { id: 'tidak', teks: 'no' }] },
    {
      langkah: 'rumus',
      tanya: 'How to count it',
      opsi: [
        { id: 'pangkat', teks: 'nᵏ = 3⁴' },
        { id: 'bintang', teks: 'C(n+k−1, k) = C(6, 4)' },
        { id: 'celah', teks: 'C(k−1, n−1) = C(3, 2)' },
        { id: 'partisi', teks: 'no formula — counted' },
      ],
    },
  ] as const satisfies readonly OpsiLangkah[],

  kunciStruk: lessonC26.kunciStruk,

  tripel: [
    { id: 'bb', notasiA: '5 different guests each choose one of 3 numbered tables (a table may be empty)', notasiB: 'distinct objects · distinct boxes', verbal: 'nᵏ = 3⁵' },
    { id: 'ib', notasiA: '5 identical marbles shared among 3 children (a child may get none)', notasiB: 'identical objects · distinct boxes', verbal: 'C(n+k−1, k) = C(7, 5)' },
    { id: 'bi', notasiA: '5 different students split into unnamed study groups, at most 3 groups', notasiB: 'distinct objects · identical boxes', verbal: 'Stirling numbers — not 3⁵ / 3!' },
    { id: 'ii', notasiA: '5 identical marbles put into 3 identical plain bags (a bag may be empty)', notasiB: 'identical objects · identical boxes', verbal: 'partitions of a number — no formula, counted' },
  ] as const satisfies readonly TripelSimetri[],

  numPrompt: '6 books with different titles are put on 3 numbered shelves; a shelf may be empty and the order of the books within a shelf is ignored. How many ways are there?',
  numTarget: 729, // 3^6
  umpanBalikNum: (x: number): string | null =>
    x === 216
      ? 'That is 6³: each SHELF chooses a book. The one doing the choosing is each book — it picks one of the 3 shelves.'
      : x === 28
        ? 'That is C(8, 6): stars and bars, for identical books. The titles are different — answer the object question again.'
        : null,

  bebasPrompt:
    '5 identical marbles are put into 3 identical plain bags. Explain why this is the identical-objects-identical-boxes cell, why stars and bars C(7, 5) = 21 counts too many, and count for yourself how many ways there are.',

  explanation:
    'The answer is 5: 5, 4+1, 3+2, 3+1+1, 2+2+1. Stars and bars gives 21 because it tells the bags apart: (3, 1, 1), (1, 3, 1) and (1, 1, 3) are counted three times, while with identical bags all three are one way. There is no closed formula for the number of partitions — mathematicians have been looking for one for centuries. What to take from this lesson is not four formulas but the habit of asking twice before counting: what can be told apart in the OBJECTS, and what can be told apart in the BOXES.',
} as const satisfies Terjemahan<typeof lessonC26>
