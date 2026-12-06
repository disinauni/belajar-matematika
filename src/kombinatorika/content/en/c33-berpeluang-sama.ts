import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC33 } from '../c33-berpeluang-sama.js'

/** English translation of kom.C33. */
export const lessonC33En = {
  title: '"Equally Likely" Is a Claim You Have to Count',
  judulLatihan: 'Exercise: Which Space Is Equally Likely?',

  peraga: {
    label: 'Demo: Group by Sum',
    pemicu: 'Two dice, one red and one white, have 36 pairs (red, white). How many pairs add up to 7?',
    opsiTebakan: [1, 3, 6, 7],
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Two dice are rolled, and what gets written down is their sum.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Rolling two dice is a RANDOM EXPERIMENT: we know what can happen, but not which of those things will happen. The list of every possible outcome is called the SAMPLE SPACE. If every member of the sample space is equally likely, the probability of an event is found by counting: the number of outcomes that satisfy it divided by the number of all outcomes. This whole branch, counting, suddenly becomes a tool for probability.',
    'But that formula has a condition that is often skipped: "if every member is equally likely". What you just saw is two sample spaces for the same experiment. The eleven sums, 2 to 12, are all the possible outcomes, which is true. The thirty-six pairs are also all the possible outcomes, also true. Both are valid, but their lanes are not the same size, so at most one of them is equally likely, and the problem does not tell you which. You have to choose, and choose for a reason.',
    'The model below runs thousands of rolls and lays the results over both spaces. The machine never shows a single roll: one roll proves nothing about probability. All you can see is the pattern of many rolls. And the two dice that look like twins? Remember C09: a die does not know that it looks like its partner.',
  ] as const,

  description:
    'Guess first how many pairs add up to 7, then group the 36 pairs by sum. After that, compare the two sample spaces against the frequencies of thousands of rolls, choose the equally likely space together with its reason, decide between two answers, then explain.',

  pgPrompt: 'Two students work out the probability that two dice add up to 7. Rina: "There are 11 possible sums, so 1/11." Dodi: "6 of the 36 pairs add up to 7, so 6/36 = 1/6." Which one is valid?',
  pgOpsi: [
    { id: 'rina', teks: 'Rina: 7 is one of eleven sums', benar: false },
    { id: 'keduanya', teks: 'Both: they just chose the sample space differently', benar: false },
    { id: 'dodi', teks: 'Dodi: the 36 pairs are equally likely, the 11 sums are not', benar: true },
    { id: 'dua-satu', teks: 'Neither: the dice are identical, so it is 3 of 21 unordered pairs', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt: 'Explain in your own words: why are the 36 pairs equally likely when the 11 sums are not, and why does the colour of the dice change nothing?',

  explanation:
    'The formula "those that satisfy divided by all of them" is not a formula about outcomes; it is a formula about an EQUALLY LIKELY sample space. That equality is not given, it is derived: a fair die gives 6 equally likely faces, and two dice that do not affect each other give 36 equally likely pairs. A sum of 7 is reached by six pairs, a sum of 2 by only one, which is why the dashed line in the model misses. And treating the 21 unordered pairs as the space is the C09 mistake turning up again in another branch: letting our eyes, rather than the objects, decide identity.',
} as const satisfies Terjemahan<typeof lessonC33>
