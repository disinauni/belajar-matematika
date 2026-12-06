import type { Terjemahan } from '../../lib/bahasa.js'
import { lessonC27 } from '../c27-melingkar.js'

/** English translation of kom.C27. The names are kept as they are. */
export const lessonC27En = {
  title: 'Circular Arrangements: Dividing by the Number of Rotations',
  judulLatihan: 'Exercise: How Many Turns Look the Same?',

  peraga: {
    label: 'Demo: A Turning Table',
    pemicu: 'Ani, Budi, Citra and Dodi can sit in a row on a bench in 4! = 24 ways. At a round table, turning the whole table does not give a new arrangement. How many DIFFERENT table arrangements are there?',
    opsiTebakan: [4, 6, 12, 24],
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Four people move from a long bench to a round table.',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'The formula people often memorise is (n − 1)! = 6. What just happened shows where the divisor comes from, so that a slightly different variant does not need a new formula.',
    'The key is a movement from geometry: ROTATION. Turning the whole table shifts everyone together — nobody swaps places with anyone. What rotation preserves is what matters at a round table: who sits to the right of whom, and who sits to the left of whom. That is why two arrangements that differ only by a rotation count as the SAME. One full turn is split into n steps — just as the angles 0° and 360° end at the same point even though the turns are different.',
    'So the 24 row arrangements split into groups: one group = one table arrangement = all of its readings from different seats. In the model below, turn the table and watch the whole group light up together; choose another arrangement and check its group too. If every group is the same size — and that has to be checked, not assumed — the number of table arrangements is 24 divided by the size of a group.',
  ] as const,

  description:
    'Guess first in the model and turn the table until it is back where it started. Then watch the groups light up, decide which pairs can be matched by turning, test exhaustively the group size for the table and for the necklace, then compute.',

  nama: lessonC27.nama,
  pasangan: lessonC27.pasangan,

  numPrompt: 'Six people sit at a round table; two arrangements that differ only by a rotation count as the same. How many arrangements are there?',
  numTarget: 120,
  umpanBalikNum: (x: number): string | null =>
    x === 720
      ? 'That is 6!: every rotation is counted as a different arrangement. How many rotations give the same arrangement?'
      : x === 60
        ? 'That divides by 2 again — treating arrangements in the reversed direction as the same. That is a necklace, not a table: at a table, the right-hand and left-hand neighbours are different.'
        : null,

  explanation:
    'The divisor is not "n − 1 because one person is locked in place" as a spell, but the size of a group: n rotations give n readings of one table arrangement, so n!/n = (n − 1)!. Locking one person in the top seat is indeed valid — because every group contains exactly one reading with Ani at the top, nothing is lost. For a necklace, which may be flipped, the groups have size 2n, so (n − 1)!/2 — but only for necklaces; a table is not "always divided by 2". The same question applies everywhere: which movements count as not changing the arrangement, and how many such movements are there?',
} as const satisfies Terjemahan<typeof lessonC27>
