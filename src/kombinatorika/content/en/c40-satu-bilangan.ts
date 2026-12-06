import type { Terjemahan } from '../../lib/bahasa.js'
import type { TripelSimetri } from '../../lib/simetri.js'
import type { lessonC40 } from '../c40-satu-bilangan.js'

/** English translation of kom.C40. */
export const lessonC40En = {
  title: 'C(n, 2): One Number, Four Roads',
  judulLatihan: 'Exercise: The Same Object',

  peraga: {
    label: 'Demo: Open the Panels One by One',
    pemicu: 'There are 5 points, and every two points are joined by a segment. How many segments are there?',
    opsiTebakan: [5, 10, 20, 25],
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'This last lesson starts from four problems that come from four different chapters.',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'If 10 people each shake hands with each other once, how many handshakes are there? If 10 points are all joined up, how many segments are there? What is the third number in row 10 of Pascal’s triangle? What is the coefficient of x² in (1 + x)¹⁰? Four problems, from four different chapters, and all four are 45, just as the four panels you opened all agreed. This last lesson asks why.',
    'The answer: all four count the same object. One handshake is one pair of people; one segment is one pair of points (C14). The entry C(n, 2) in Pascal’s triangle is the number of subsets of size 2 (C20, C38). The coefficient of x² in (1 + x)ⁿ is the number of ways to choose the 2 brackets that contribute x (C22). Every time, what is being chosen is 2 out of n, without order. n(n − 1)/2 and C(n, 2) are not two formulas; the first is a way of working out the second (C15, C18).',
    'Geometry has already found this number on its own. The formula for the number of diagonals of an n-gon, n(n − 3)/2, is usually memorised as a geometry fact: from each vertex there are n − 3 diagonals (not to itself, not to its two neighbours), and every diagonal is counted twice. But a diagonal is just a joining segment that is not a side: C(n, 2) − n. Two roads that arrive at the same number without knowing about each other: that is not a coincidence, it is a sign that both are counting the same object.',
  ] as const,

  description:
    'Guess the number of segments first, then open the other panels one by one and move n to watch all four change together. After that, match situations with their forms, test whether the four are always equal, find the n that gives 45, then count the diagonals of an n-gon too big to draw.',

  tripel: [
    { id: '15', notasiA: 'handshakes among 6 people', notasiB: 'the coefficient of x² in (1 + x)⁶', verbal: '15' },
    { id: '10', notasiA: 'segments joining 5 points', notasiB: 'C(5, 2) in row 5 of Pascal’s triangle', verbal: '10' },
    { id: '28', notasiA: 'matches between 8 teams, every two teams meeting once', notasiB: '8 · 7 / 2', verbal: '28' },
    { id: '9', notasiA: 'diagonals of a hexagon', notasiB: 'C(6, 2) − 6', verbal: '9' },
    { id: '21', notasiA: 'subsets of size 2 from 7 objects', notasiB: 'C(7, 5)', verbal: '21' },
  ] as const satisfies readonly TripelSimetri[],

  targetManip: 45,

  numPrompt: 'How many diagonals does a 20-gon have?',
  numTarget: 170,
  umpanBalikNum: (x: number): string | null =>
    x === 190
      ? 'That is ALL the segments between 20 points, C(20, 2), including the 20 sides. The diagonals are what is left.'
      : x === 340
        ? 'That is 20 · 17: every diagonal is counted twice, once from each of its ends.'
        : x === 17
          ? 'That is the diagonals from ONE vertex. There are 20 vertices.'
          : x === 210
            ? 'That is C(20, 2) + 20. The sides are subtracted, not added.'
            : null,

  explanation:
    '170 = C(20, 2) − 20 = 190 − 20. By the geometry road: 20 · 17 / 2 = 170, with 17 diagonals from each vertex and every diagonal counted twice. Two ways, one answer, because both count segments. This is the last lesson of the combinatorics chain, and it comes back to the start: listing, recognising repetition, dividing by the number of orders. The formula to take home is better not n(n − 1)/2 but the question behind it: "what object am I counting, and is it the same object as another one?"',
} as const satisfies Terjemahan<typeof lessonC40>
