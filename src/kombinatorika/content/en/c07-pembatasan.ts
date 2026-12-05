import type { Terjemahan } from '../../lib/bahasa.js'
import type { Pembatasan } from '../../lib/pembatasan.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC07 } from '../c07-pembatasan.js'

/** English translation of kom.C07. The three names stay as in the original. */
export const lessonC07En = {
  title: 'Restrictions That Change the Number of Options at the Next Step',
  judulLatihan: 'Exercise: Order Switch, Arrange, Predict, Multiple Choice, Prune Branches',

  pembatasan: {
    orang: ['Ani', 'Budi', 'Cici'],
    kursi: ['Left', 'Middle', 'Right'],
    orangTerlarang: 'Ani',
    kursiTerlarang: 'Right',
  } as const satisfies Pembatasan,

  manipUrutanKursi: ['Left', 'Right', 'Middle'] as const,

  peraga: {
    label: 'Demo: Three Seats',
    pemicu: 'Ani, Budi and Cici sit in a row on the Left, Middle and Right seats. Ani will not sit in the Right seat. How many ways can the three of them sit?',
  },

  /** Pengait di atas latihan (#84): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Three friends, three seats, and one person who will not sit just anywhere.',

  /** Prosa "yang barusan terjadi" (#84), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'What just happened is the warning from C03 coming true. The multiplication rule only applies if the number of options at each step does NOT change, whatever was chosen before. When the Right seat was filled last, the number of options depended on the path, and some paths dead-ended. When the MOST RESTRICTED seat is filled first, every level is uniform again and the multiplication rule applies once more: 2 × 2 × 1 = 4.',
    'Imagine counting this way: "pretend there is no restriction, count everything, then subtract the ones that break the rule at the end." This method SOMETIMES gives the right answer and sometimes does not, and what makes it dangerous is that you cannot tell which case you are in until you already know the answer some other way.',
    'There is a technique often taught for problems like "the number may not start with 0": multiply all positions as if they were free, then divide by 10. This technique CANNOT be relied on. It happens to fit some forms of the problem and fails for others, because it never really deals with WHERE the restriction applies.',
    'An honest note: if there is MORE THAN ONE restriction at the same time, their effects CANNOT simply be multiplied together. That is a harder problem than the one covered here. This lesson deliberately stops at ONE restriction so that its own limits can be stated honestly rather than quietly skipped.',
  ] as const,

  description:
    'Guess first, then seat them yourself, one seat per step, following the number above each seat. Every time the seats are full or a path dead-ends, the tree grows. Flip the switch to fill the Right seat first. After that, arrange your own seat-filling order, make a prediction, answer the multiple-choice question, then prune the forbidden branches of the full tree yourself.',

  strukSeed: 1,

  numPrompt:
    'How many 4-digit numbers (using digits 0-9, repeats allowed) do NOT start with 0?',
  numTarget: 9000,

  pgPrompt:
    'How many 3-digit numbers (using digits 0-9, repeats allowed) do NOT start with 0?',
  pgOpsi: [
    { id: 'benar', teks: '900', benar: true },
    { id: 'salah-lupa-batasan', teks: '1000', benar: false },
    { id: 'salah-bagi-10', teks: '100', benar: false },
    { id: 'salah-generalisasi', teks: '729', benar: false },
  ] as const satisfies readonly OpsiPG[],

  hints: [
    'Fill the MOST restricted position first (the first position, which may not be 0), and only then the other positions, which have no restriction at all.',
    'If the first position is filled first, how many options are left for it? How many options are there for the positions after it, whatever was chosen for the first?',
  ] as const,

  explanation:
    'Filling the MOST restricted seat or position first is the only way to guarantee the branches stay uniform at every level after it, and once that happens the multiplication rule (C03) applies legitimately again. If you fill the free positions first, some paths end in a dead end (Ani is forced to be the only candidate for the very seat she is not allowed to take). The tree you just pruned shows exactly 2 of those 6 branches, and after pruning, what remains matches the count 3!−2!=4. The multiple-choice question shows the same thing with numbers: "multiply everything, then divide by 10" gives 100, and that number is WRONG for two reasons at once (it comes from a faulty technique, AND it happens to be exactly the number that should be EXCLUDED, not the one asked for). Remember the warning in C03: the condition of the multiplication rule would one day be broken quietly. This is that day, and now you know how to recognise it: fill the most restricted position first.',
} as const satisfies Terjemahan<typeof lessonC07>
