import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { KolomJalur } from '../../components/PapanStrategi.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import { langkahJalur } from '../../lib/strategi.js'
import type { IdPotonganJalur } from '../../lib/strategi.js'
import type { lessonC28 } from '../c28-strategi.js'

/** English translation of kom.C28. */
export const lessonC28En = {
  title: 'Choosing a Strategy: Three Roads to the Same Number',
  judulLatihan: 'Exercise: Which Path Is Cheapest?',

  peraga: {
    label: 'Demo: One Problem, Three Paths',
    pemicu: 'How many 4-digit codes (0000 to 9999) contain at least one 7? All three paths below are correct. Which one takes the fewest steps?',
  },

  /** Pengait di atas latihan (#94): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'One problem can be solved along several paths that are all correct.',

  /** Prosa "yang barusan terjadi" (#94), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'You have three tools for this problem, and each comes from a different chapter. Case by case (C04/C05): split by how many 7s there are — exactly one, two, three, four. Complement (C08): all codes minus the codes with no 7. Inclusion–exclusion (C23): the union of "first digit is 7", "second digit is 7", and so on.',
    'All three are correct. The question is not "which formula is right for this problem" but "which path is cheapest". And the answer is decided by the STRUCTURE of the problem, not by the chapter it appears in — nor by which tool you learned most recently.',
    'The board gives you one more thing: the three paths MUST meet at the same number. That is C17 — counting the same set in two ways must give the same result. In this branch there is no answer key at the back of the book; working a problem along two paths and comparing them is the only way to check yourself.',
  ] as const,

  description:
    'Guess the cheapest path first, then run all three and compare their steps. After that, build one path without mixing them, choose the cheapest path for a new problem, then guess and test when complement is actually more expensive.',

  papan: [
    { id: 'per-kasus', judul: 'Case by case', langkah: langkahJalur('per-kasus', 1, 4, 'en') },
    { id: 'komplemen', judul: 'Complement', langkah: langkahJalur('komplemen', 1, 4, 'en') },
    { id: 'inklusi-eksklusi', judul: 'Inclusion–exclusion', langkah: langkahJalur('inklusi-eksklusi', 1, 4, 'en') },
  ] as const satisfies readonly KolomJalur[],

  potongan: [
    { id: 'k-semua', teks: 'All 4-digit codes: 10⁴ = 10,000.' },
    { id: 'k-tanpa', teks: 'Codes with no 7 at all: each digit has 9 options, 9⁴ = 6,561.' },
    { id: 'k-kurang', teks: 'The codes that contain a 7 are the rest: 10,000 − 6,561 = 3,439.' },
    { id: 'p-pecah', teks: 'Count the codes with EXACTLY j digits 7, for j = 1, 2, 3, 4: C(4,j) × 9^(4−j).' },
    { id: 'p-lepas', teks: 'The cases "exactly j" do not overlap, and together they cover every code that contains a 7.' },
    { id: 'p-jumlah', teks: 'Add them up: 2,916 + 486 + 36 + 1 = 3,439.' },
    { id: 'ie-tunggal', teks: 'Add the codes whose i-th digit is 7, for all four i: 4 × 1,000.' },
    { id: 'ie-pasangan', teks: 'Subtract the codes in which two given digits are 7: C(4,2) × 100 = 600.' },
    { id: 'ie-sisa', teks: 'Add the triple intersections (4 × 10), subtract the fourfold intersection (1): 4,000 − 600 + 40 − 1 = 3,439.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganJalur>[],

  pgPrompt: 'New problem: how many 4-digit codes contain EXACTLY one 7? Which path has the fewest cases?',
  pgOpsi: [
    { id: 'per-kasus', teks: 'Case by case — the problem is already ONE case: C(4,1) × 9³', benar: true },
    { id: 'komplemen', teks: 'Complement — 10⁴ minus the codes that are not "exactly one"', benar: false },
    { id: 'ie', teks: 'Inclusion–exclusion — the problem is about a 7 in several positions', benar: false },
    { id: 'sama', teks: 'It makes no difference — all three paths are correct', benar: false },
  ] as const satisfies readonly OpsiPG[],

  predPrompt:
    'Another problem: 4-digit codes with AT LEAST THREE digits 7. Do you think the complement path will be shorter or longer than case by case?',
  predJalur: [
    { id: 'pred-per-kasus', judul: 'Case by case', langkah: langkahJalur('per-kasus', 3, 4, 'en') },
    { id: 'pred-komplemen', judul: 'Complement', langkah: langkahJalur('komplemen', 3, 4, 'en') },
  ] as const satisfies readonly KolomJalur[],

  explanation:
    'Complement wins when the side you are NOT asked for is simple ("no 7" is a single product), and loses when that side is messier than the side you are asked for. Case by case wins when there are few cases. Inclusion–exclusion is useful when the condition has the form "or" and the intersections are easy to count. Choosing is not about memorising chapters; it is about seeing the structure: how many cases on each side, and which side has easy intersections. And whatever you choose, run a second path if you can — two paths that meet are the best check you have.',
} as const satisfies Terjemahan<typeof lessonC28>
