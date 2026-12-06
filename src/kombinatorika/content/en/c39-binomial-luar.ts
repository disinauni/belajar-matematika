import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { IdPotonganSelisih } from '../../lib/selisih-binomial.js'
import type { lessonC39 } from '../c39-binomial-luar.js'

/** English translation of kom.C39. */
export const lessonC39En = {
  title: 'Binomial Coefficients Outside Combinatorics',
  judulLatihan: 'Exercise: Pascal Somewhere Else',

  peraga: {
    label: 'Demo: Where Does It Go as h Shrinks?',
    pemicu: 'Take x = 2. Work out ((2 + h)³ − 2³) ÷ h for h = 1, then 0.1, 0.01, 0.001. Which number does the result get closer to?',
    opsiTebakan: [0, 6, 8, 12],
  },

  /** Pengait di atas latihan (#100): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'If a quantity changes only a little, how much does its power change?',

  /** Prosa "yang barusan terjadi" (#100), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'In C22 the coefficients of (a + b)ⁿ turned out to be C(n, k): the number of ways to choose the k brackets that contribute b. Now replace a with x and b with h: a quantity x and a small change h. An expression like (x + h)³ can be evaluated by substituting numbers for x and h; expanding it no longer needs the coefficients worked out again: x³ + 3x²h + 3xh² + h³, row 3 of Pascal’s triangle, grouped by the power of h.',
    'That grouping matters because one question comes up again and again in more advanced mathematics: if x changes a little, by h, how much does x³ change? The difference is (x + h)³ − x³ = 3x²h + 3xh² + h³, and the average change per unit of h is that difference divided by h: the number you just watched. The division is valid only when h ≠ 0; at h = 0 the expression becomes 0/0, which means nothing.',
    'Just now h became ten times smaller at each step. Watch the terms: the term with h¹ shrinks ten times, h² a hundred times, h³ a thousand times. That is why the higher-power terms "feel like they can be dropped". But "feels small" is not a reason: for any h that is not zero, they are still there. This lesson asks for the reason.',
  ] as const,

  description:
    'Guess first where the difference quotient is heading, then make h smaller and see which terms collapse faster. After that, expand a difference quotient under the condition h ≠ 0, work out one coefficient, then build the reason why the remaining terms vanish.',

  numPrompt: 'In the expansion of (x + h)⁷, what is the coefficient of the term x⁴h³?',
  numTarget: 35,
  umpanBalikNum: (x: number): string | null =>
    x === 21
      ? 'That is C(7, 2) or C(7, 5): the term x⁵h² or x²h⁵. The term x⁴h³ takes h from 3 brackets.'
      : x === 7
        ? 'That is the coefficient of the term x⁶h (h from just one bracket).'
        : x === 3 || x === 4
          ? 'That is a power, not the coefficient. How many ways are there to choose 3 of the 7 brackets to contribute h?'
          : null,

  potongan: [
    { id: 'buang', teks: 'The terms with h² and higher powers are dropped because they are very small.' },
    { id: 'sisa', teks: 'Every term after n·xⁿ⁻¹ still contains a factor h, so for a fixed x it goes to 0 as h goes to 0.' },
    { id: 'jabar', teks: '(x + h)ⁿ = xⁿ + C(n,1)xⁿ⁻¹h + C(n,2)xⁿ⁻²h² + … + hⁿ (C22).' },
    { id: 'nol', teks: 'Substitute h = 0 straight into ((x + h)ⁿ − xⁿ)/h.' },
    { id: 'bagi', teks: 'Since h ≠ 0, every term may be divided by h: n·xⁿ⁻¹ + C(n,2)xⁿ⁻²h + … + hⁿ⁻¹.' },
    { id: 'kurang', teks: 'Subtracting xⁿ removes the first term; every remaining term contains h.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganSelisih>[],

  explanation:
    'The remaining terms are not "dropped"; each of them is still there for every h ≠ 0. What is true: every term after n·xⁿ⁻¹ contains h as a factor, so it approaches 0 as h approaches 0. That is a reason, and it comes from the STRUCTURE of the binomial expansion, not from an impression of "small". Substituting h = 0 directly is not allowed: the original expression is 0/0. Pascal’s triangle does not belong only to the combinatorics chapter; it turns up wherever (x + h)ⁿ is expanded.',
} as const satisfies Terjemahan<typeof lessonC39>
