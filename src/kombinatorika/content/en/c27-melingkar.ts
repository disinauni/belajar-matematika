import type { Terjemahan } from '../../lib/bahasa.js'
import { lessonC27 } from '../c27-melingkar.js'

/** English translation of kom.C27. The names are kept as they are. */
export const lessonC27En = {
  title: 'Circular Arrangements: Dividing by the Number of Rotations',
  judulLatihan: 'Exercise: How Many Turns Look the Same?',

  pembuka: [
    'Four people — Ani, Budi, Citra, Dodi — sit in a row on a bench: 4! = 24 arrangements. Now they move to a round table. How many DIFFERENT arrangements are there? The formula people often memorise is (n − 1)! = 6. Today we look for where the divisor comes from, so that a slightly different variant does not need a new formula.',
    'The key is a movement from geometry: ROTATION. Turning the whole table shifts everyone together — nobody swaps places with anyone. What rotation preserves is what matters at a round table: who sits to the right of whom, and who sits to the left of whom. That is why two arrangements that differ only by a rotation count as the SAME. One full turn is split into n steps — just as the angles 0° and 360° end at the same point even though the turns are different.',
    'So the 24 row arrangements split into groups: one group = one table arrangement = all of its readings from different seats. Turn the table in the demo and watch the whole group light up together. How many members does each group have? If every group is the same size — and that has to be checked, not assumed — the number of table arrangements is 24 divided by the size of a group.',
  ] as const,

  description:
    'Turn the table and watch its group light up, decide which pairs can be matched by turning, test exhaustively the group size for the table and for the necklace, then compute.',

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
