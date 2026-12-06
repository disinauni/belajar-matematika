import type { OpsiCaraPanitia } from '../../components/DaftarGandaExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { hitungKombinasi } from '../../lib/kelas-susunan.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import { SOAL_C19, type lessonC19 } from '../c19-cacah-berlebih.js'

/** English translation of kom.C19. */
export const lessonC19En = {
  title: 'Overcounting: A Mistake You Cannot See in the Answer',
  judulLatihan: 'Exercise: Who Was Counted Twice?',

  peraga: {
    label: 'Demo: Cards Counted Twice',
    pemicu: 'Ana and Cinta are women; Budi, Dedi and Fajar are men. We form a committee of 2 with at least one woman. Quick way: choose one woman first (2 ways), then one more person from the 4 who are left (4 ways): 2 × 4 = 8. How many DIFFERENT committees are there really?',
    opsiTebakan: [6, 7, 8, 10],
  },

  /** Pengait di atas latihan (#90): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'A wrong answer does not always look wrong.',

  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What just happened is called overcounting. The "choose one woman first" method quietly adds a role that is not in the problem, the "first" woman, so a committee with two women is counted twice. Now for a bigger problem, the one used in the exercises below.',
    'Ana, Cinta and Eka are women; Budi, Dedi, Fajar and Gilang are men. We form a committee of 2 that includes at least one woman. How many are there?',
    `This solution feels very reasonable: "To make sure there is a woman, first choose one woman: 3 ways. Then choose one more person from the 6 who are left: 6 ways. So 3 × 6 = 18." The number 18 does not look strange. It is not a fraction, not negative, not bigger than all possible committees (${hitungKombinasi(7, 2)}). No alarm goes off.`,
    'And it is wrong. That is what makes overcounting dangerous: it does not produce a strange answer, it produces a reasonable one. There is no sign of it in the number. The only way to catch it is to check the list, object by object, and ask: is there anything I counted more than once? "I checked it and the result makes sense" is not a check.',
    'One more thing worth knowing: of the two possible mistakes, counting too few or counting too many, the one that happens far more often is counting too MANY. Choose-one-first-then-the-rest is the classic trap. So when in doubt, suspect overcounting first, and do NOT divide by something until the result feels right. Dividing is only valid if you can show that every object is counted exactly the same number of times, as in C14.',
  ] as const,

  description:
    'Guess first in the model and gather the cards by committee. Then trace the 3 × 6 = 18 solution for every committee in the bigger problem, let the machine write out the full list and highlight the duplicates, and recognise overcounting in an even bigger problem, when you can no longer write the list.',

  soal: SOAL_C19,
  nama: ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka', 'Fajar', 'Gilang'] as const,

  cara: [
    { id: 'perempuan-dulu', teks: 'Choose one woman first, then one more person from the rest (3 × 6)' },
    { id: 'komplemen', teks: 'All committees of 2, minus the committees with no woman' },
    { id: 'per-kasus', teks: 'Exactly one woman, plus exactly two women' },
  ] as const satisfies readonly OpsiCaraPanitia[],

  pgPrompt:
    'There are 3 women and 7 men; a committee of 3 with at least one woman is formed. Rani writes: "choose one woman (3 ways), then 2 people from the 9 who are left (36 ways): 108." Sinta writes: "all committees of 3 (120) minus the ones that are all men (35): 85." Two numbers, both reasonable. Which one is correct?',
  pgOpsi: [
    { id: 'sinta', teks: 'Sinta (85): Rani\'s way counts committees with two or three women more than once', benar: true },
    { id: 'rani', teks: 'Rani (108): her way makes sure there is a woman straight away', benar: false },
    { id: 'dua-duanya', teks: 'Both are correct: two different ways are allowed to give different results', benar: false },
    { id: 'bagi-dua', teks: 'Rani, but the result has to be divided by 2 because some are doubled: 54', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt:
    'Why does the "choose one woman first" way count the committee {Ana, Cinta} twice, but the committee {Ana, Budi} only once? Why does dividing Rani\'s result by 2 not fix it either?',

  explanation:
    'The "choose one woman first" way quietly introduces a role that is not in the problem: the "first" woman. A committee with one woman has only one candidate for that role, so it is counted once; a committee with two women has two candidates, so it is counted twice; with three women, three times. Because the multiples are not uniform, dividing by a single number cannot fix it: 108 ÷ 2 = 54 is wrong too. What fixes it is a way that counts every object exactly once: the complement (everything minus the ones with no woman) or separate cases (exactly 1, exactly 2, …). And the biggest lesson: a reasonable number is not evidence. The only evidence is a reason why every object is counted exactly once.',
} as const satisfies Terjemahan<typeof lessonC19>
