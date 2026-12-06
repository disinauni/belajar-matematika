import type { Terjemahan } from '../../lib/bahasa.js'
import type { TripelSimetri } from '../../lib/simetri.js'
import { lessonC30 } from '../c30-grid.js'

/**
 * English translation of kom.C30. The demo stores steps as K (kanan) / A
 * (atas) and shows them as R (right) / U (up) in English (tampilKata in
 * lib/grid.ts), so kataManip stays the stored word.
 */
export const lessonC30En = {
  title: 'Paths on a Grid: Choosing Where to Step Right',
  judulLatihan: 'Exercise: One Path, One Word',

  peraga: {
    label: 'Demo: The Path and Its Word',
    pemicu: 'On a grid of city streets, you set off from (0, 0) towards (4, 3) and may only step Right (R) or Up (U). How many paths are there?',
    opsiTebakan: [12, 20, 35, 49],
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'A grid of city streets, and you may only walk right or up.',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'The crossing points of the grid are named with pairs of numbers (x, y) — x is how many blocks to the right of the bottom-left corner, y how many blocks up. The order matters: (3, 2) and (2, 3) are two different points. A step Right adds one to x; a step Up adds one to y.',
    'Tracing the paths one by one gets boring fast — and for a 6 × 6 grid it feels impossible. But look at what got written as you drew: every step is one letter, R or U. Every path to (4, 3) produces a word with exactly 4 letters R and 3 letters U, because you have to move 4 to the right and 3 up. And every such word can be drawn back into exactly one path. That is a pairing (C18) — between paths and words with repeated letters (C16).',
    'So the number of paths = the number of words = choosing 4 positions out of 7 for the letter R: C(7, 4) = 35. In the model below, turn on "write the number of paths at each point" and look at the numbers that appear — Pascal\'s triangle (C20), lying on its side across the grid. Every point is reached from the point to its left or the point below it, exactly Pascal\'s recurrence.',
  ] as const,

  description:
    'Guess first in the model and draw one path yourself, then read the words of other paths. After that, translate a word into a picture, test the pairing exhaustively, match points with words and Pascal entries, then compute a grid too big to trace.',

  m: 4,
  n: 3,
  kataManip: lessonC30.kataManip,

  tripel: [
    { id: 'p13', notasiA: 'paths from (0,0) to (1, 3)', notasiB: 'words with 1 R and 3 U', verbal: 'row 4, entry 1: C(4,1) = 4' },
    { id: 'p22', notasiA: 'paths from (0,0) to (2, 2)', notasiB: 'words with 2 R and 2 U', verbal: 'row 4, entry 2: C(4,2) = 6' },
    { id: 'p23', notasiA: 'paths from (0,0) to (2, 3)', notasiB: 'words with 2 R and 3 U', verbal: 'row 5, entry 2: C(5,2) = 10' },
    { id: 'p32', notasiA: 'paths from (0,0) to (3, 2)', notasiB: 'words with 3 R and 2 U', verbal: 'row 5, entry 3: C(5,3) = 10' },
  ] as const satisfies readonly TripelSimetri[],

  numPrompt: 'A 6 × 6 grid: from (0, 0) to (6, 6), only right or up. How many paths are there?',
  numTarget: 924,
  umpanBalikNum: (x: number): string | null =>
    x === 4096
      ? 'That is 2¹²: R/U words of length 12 with no limit. The word RRRRRRRRRRRR leaves the grid — it must have exactly 6 R and 6 U.'
      : x === 36 || x === 49
        ? 'That is the number of squares/points, not paths.'
        : x === 479001600
          ? 'That is 12!: every letter treated as different. The six R are identical, and so are the six U.'
          : null,

  explanation:
    'C(12, 6) = 924 paths — without tracing a single one. Three things that look different turn out to be one: paths in the coordinate plane, words with repeated letters, and entries of Pascal\'s triangle. And because this is a pairing, not a formula, it can be carried to harder problems: if one grid point is blocked, the formula does not change — what changes is the strategy (C28): count the paths that GO THROUGH that point (to the point × from the point) and subtract them from all the paths. One thing that must not be carried over: if a path may go backwards, the word no longer contains exactly m R and n U, and the whole pairing collapses.',
} as const satisfies Terjemahan<typeof lessonC30>
