import type { HasilIsianSym } from '../../components/IsianSymExercise.js'
import type { OpsiAsal } from '../../components/PilihKurungExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { periksaNumBinomial, periksaSymBinomial } from '../../lib/binomial.js'
import { hitungKombinasi } from '../../lib/kelas-susunan.js'
import type { lessonC22 } from '../c22-binomial.js'

const N_STRUK = 4
const K_STRUK = 2
const N_NUM = 7
const K_NUM = 2

/** English translation of kom.C22. */
export const lessonC22En = {
  title: 'The Binomial Theorem: Coefficients as Counts',
  judulLatihan: 'Exercise: What Does the Coefficient Count?',

  peraga: {
    label: 'Demo: Eight Cards, Four Lanes',
    pemicu: 'Each card below is one term of (a+b)(a+b)(a+b) multiplied out before anything is combined; the colour of a letter shows the bracket it came from. If like terms are gathered, what is the coefficient of a²b?',
    opsiTebakan: [1, 2, 3, 4],
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'What really happens when (a+b) is multiplied by itself?',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What you just saw: every term of the product comes from one decision per bracket, take a or take b. Three brackets, two options each: 2 × 2 × 2 = 8 terms, exactly the multiplication rule of C03. The term "aba" means: a from the first bracket, b from the second bracket, a from the third bracket.',
    'Then the like terms gathered. "aab", "aba" and "baa" are all a²b, so the coefficient of a²b is 3, because its lane holds THREE cards. And how many terms have exactly k letters b? As many as there are ways to choose the k brackets (out of n) that contribute b: C(n,k). That is the binomial theorem: the coefficient of a^(n−k) b^k in (a+b)ⁿ is C(n,k). Not because it "is in Pascal\'s triangle", but because it COUNTS something. That the numbers match the triangle is a consequence, not a cause.',
    'Two small things people often slip on. First, (a+b)² is NOT a² + b²: its expansion has four terms (aa, ab, ba, bb) and the two in the middle do not disappear. Second, in every term the powers of a and b always add up to n: if b goes up by one, a goes down by one. And the terms are numbered starting from k = 0 (a to the power n, no b), just like the rows and positions in the triangle. The model below shows the same thing for other n.',
  ] as const,

  description:
    'Guess first in the model and gather the term cards, then look at the 2ⁿ terms for other n. After that, find for yourself every term that makes up one coefficient, write out the expansion of (a+b)⁴, then calculate one coefficient without expanding.',

  strukN: N_STRUK,
  strukK: K_STRUK,

  opsiAsal: [
    {
      id: 'pascal',
      teks: `The number in row ${N_STRUK} of Pascal's triangle, position ${K_STRUK}`,
      benar: false,
      pesan: `The number is indeed ${hitungKombinasi(N_STRUK, K_STRUK)}, but that is where you can FIND the number, not where it COMES FROM. Look at the list you just made: what is actually being counted?`,
    },
    { id: 'pangkat', teks: 'The power of a times the power of b, plus two', benar: false, pesan: 'By coincidence 2 × 2 + 2 = 6, but try a³b in (a+b)⁴: 3 × 1 + 2 = 5, while its coefficient is 4.' },
    { id: 'cara-pilih', teks: `The number of ways to choose the ${K_STRUK} brackets out of ${N_STRUK} that contribute b: C(${N_STRUK},${K_STRUK})`, benar: true },
    { id: 'jumlah', teks: `The number of brackets plus the power of b: ${N_STRUK} + ${K_STRUK}`, benar: false, pesan: 'By coincidence 4 + 2 = 6. For a³b: 4 + 1 = 5, while its coefficient is 4.' },
  ] as const satisfies readonly OpsiAsal[],

  symPrompt: 'Write out the full expansion of (a+b)⁴ as a sum of terms, with no bracket raised to a power. The machine checks it at many pairs of real numbers a, b.',

  periksaSym: (input: string): HasilIsianSym => {
    const { status } = periksaSymBinomial(input, 4)
    const pesan: Record<typeof status, string> = {
      benar: 'Equivalent to (a+b)⁴ at every point checked, and already written as a sum of terms.',
      'belum-dijabarkan': 'Its value is indeed equal to (a+b)⁴, but there is still a bracket containing a sum. Expand until every term is only a product of a and b.',
      'ilusi-linear': 'a⁴ + b⁴ contains only two of the sixteen terms: aaaa and bbbb. Mixed terms like aabb do not disappear; in fact they make up most of the expansion.',
      'tidak-setara': 'Not yet equivalent to (a+b)⁴. Check the coefficients: how many terms have exactly k letters b?',
      'tak-terbaca': 'The expression cannot be read yet. Check the brackets and that every operation has a sign, e.g. 4*a^3*b.',
      'peubah-asing': 'Use only a and b.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  numPrompt: `Without expanding: what is the coefficient of a⁵b² in (a+b)⁷?`,
  numTarget: hitungKombinasi(N_NUM, K_NUM),
  umpanBalikNum: (x: number): string | null =>
    periksaNumBinomial(x, N_NUM, K_NUM) === 'geser-satu'
      ? 'That is the coefficient of a neighbouring term: maybe the power of b is off by one, or the terms were counted from 1. From how many brackets does the term a⁵b² take b?'
      : null,

  explanation:
    'The coefficient of a⁵b² in (a+b)⁷ is the number of ways to choose the 2 brackets (out of 7) that contribute b: C(7,2) = 21. No triangle needed, no expanding needed: just ask what is being counted. That is also why (a+b)ⁿ and Pascal\'s triangle are not two facts to memorise separately: both count the ways to choose k from n, so they must agree, exactly like the two ways of counting in C17. And (a+b)² ≠ a² + b² is not a rule to remember but a direct consequence: the terms ab and ba exist, and there are two of them.',
} as const satisfies Terjemahan<typeof lessonC22>
