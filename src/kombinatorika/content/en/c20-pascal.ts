import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { OpsiKriteria } from '../../components/UjiBelahExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { barisPascal, type IdPotonganPascal } from '../../lib/pascal.js'
import type { lessonC20 } from '../c20-pascal.js'

const BARIS_6 = barisPascal(6)

/** English translation of kom.C20. */
export const lessonC20En = {
  title: "Pascal's Recurrence: A Theorem, Not a Pattern",
  judulLatihan: 'Exercise: Split, Check, Add',

  peraga: {
    label: 'Demo: Split One Entry',
    pemicu: 'From Ana, Budi, Cinta, Dedi and Eka you can form 10 teams of 2. How many of those teams include Eka?',
    opsiTebakan: [2, 3, 4, 5, 6],
  },

  /** Pengait di atas latihan (#90): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Pascal\'s triangle has a famous pattern. But a pattern that looks obvious is not necessarily true.',

  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What you just did is this lesson\'s proof, for one entry: C(5,2) = C(4,1) + C(4,2). Mark one object, here Eka. Every set of k objects out of n either CONTAINS that object or does NOT. The ones that contain it: the other k−1 objects come from the remaining n−1, giving C(n−1,k−1). The ones that do not contain it: all k objects come from the remaining n−1, giving C(n−1,k). Those two cases are disjoint (no set both contains and does not contain it) and cover everything (every set is one of them), and ONLY because of that may we add them. This is C04, quietly at work.',
    'Write C(n,k) for n = 0, 1, 2, … in rows, and the triangle below appears: every entry is the sum of the two entries just above it. The temptation: "the pattern is obvious, so it must be true." That is exactly the mistake we took apart in C17: seeing a few rows match is checking, not proving. It is the split you just made that turns the pattern into a THEOREM: C(n,k) = C(n−1,k−1) + C(n−1,k). Click another entry in the triangle to see its split.',
    'A good proof is a chain: every step has a reason, and the reason is stated. "Because they are disjoint and cover everything, the addition rule applies" is a step with a reason; "just add them" is not. One more note: the rows and positions in the triangle are counted from 0 (the leftmost entry of row n is C(n,0) = 1), and if you count from 1, every entry will be off by one place.',
  ] as const,

  description:
    'Guess first in the model and split the teams by Eka, then open other entries in the triangle. After that, build the proof step by step, test which splits are valid, and then use the recurrence.',

  nama: ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka', 'Fajar'] as const,

  potongan: [
    { id: 'tandai', teks: 'Mark one particular object out of the n objects, say the last one.' },
    { id: 'memuat', teks: 'Sets that contain that object: only k−1 objects remain to be chosen from the other n−1, so there are C(n−1,k−1).' },
    { id: 'tidak', teks: 'Sets that do not contain that object: all k of their objects are chosen from the other n−1, so there are C(n−1,k).' },
    { id: 'lepas', teks: 'Every set falls into exactly one of those two cases: the cases are disjoint and cover everything.' },
    { id: 'simpul', teks: 'Therefore, by the addition rule, C(n,k) = C(n−1,k−1) + C(n−1,k).' },
    { id: 'pola', teks: 'In every row written so far, every entry really is the sum of the two entries above it.' },
    { id: 'tanpa-lepas', teks: 'Just add the two counts; checking for overlap is not needed because the formula already matches.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganPascal>[],

  kriteria: [
    { id: 'terakhir-pertama', teks: 'Contains the last object  /  contains the first object' },
    { id: 'keduanya', teks: 'Contains the first AND the last object  /  contains neither' },
    { id: 'terakhir', teks: 'Contains the last object  /  does not contain the last object' },
  ] as const satisfies readonly OpsiKriteria[],

  numPrompt: `Row 6 of Pascal's triangle is ${BARIS_6.join('  ')}. Without writing any list, what is C(7,2), the entry of row 7 at position 2 (both counted from 0)?`,
  numN: 7,
  numK: 2,

  explanation:
    'This proof never uses the numbers of the triangle already written; it holds for any n, including rows nobody has ever written. The key is in one step that is easy to skip: the two cases are disjoint and cover everything. The split "contains the last / contains the first" fails in both directions at once (some sets are counted twice and some are missed), and adding them would calmly give a wrong number, as in C19. The recurrence is not just a slower way to calculate either: C(7,2) = 6 + 15 = 21 comes from row 6 with no list, and the reason is the proof above.',
} as const satisfies Terjemahan<typeof lessonC20>
