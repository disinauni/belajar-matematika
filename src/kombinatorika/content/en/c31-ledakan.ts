import type { ButirEst } from '../../components/LedakanExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { log10Fungsi, waktuMikrodetik } from '../../lib/ledakan.js'
import type { TripelSimetri } from '../../lib/simetri.js'
import type { lessonC31 } from '../c31-ledakan.js'

const t = (f: 'nf' | '2n', n: number) => `≈ ${waktuMikrodetik(f, n, 'en')}`

/** English translation of kom.C31. Times are computed by the lib, in English. */
export const lessonC31En = {
  title: 'Combinatorial Explosion: Why We Do Not Just List Everything',
  judulLatihan: 'Exercise: How Big Is Big?',

  peraga: {
    label: 'Demo: When Does It Pass a Year?',
    pemicu: 'A computer checks a million arrangements per second, so one arrangement takes 1 microsecond. From which n does checking all n! arrangements take more than a year?',
    opsiTebakan: [12, 17, 25, 40],
  },

  /** Pengait di atas latihan (#96): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Throughout this branch we kept looking for ways not to list every possibility. Was that only for speed?',

  /** Prosa "yang barusan terjadi" (#96), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'In C01 we listed every possibility — shirts and trousers, a few dozen pairs. Then throughout this branch we kept looking for ways to AVOID listing: the multiplication rule, factorials, combinations, pairings. Was that only for speed, something a fast computer could replace? What you just saw answers: no. There are problems that cannot be listed, even in principle.',
    'Two tools to see it. First, powers: 2ⁿ is 2 multiplied by itself n times — every extra object doubles everything. 10ᵏ is 1 followed by k zeros, so "k" measures the LENGTH of a number, not directly its size. Second, a logarithmic axis: each line up the chart means multiplied by 10 (or 1000), not added to. On an ordinary axis, n! squashes every other curve into a flat line at zero; on a log axis we can see all of them — and see that n! curves upwards even compared with 2ⁿ.',
    'Slide n further and watch the time column. A computer that checks a million arrangements per second finishes 10! in a few seconds. For 20!, it needs tens of thousands of years. A computer a thousand times faster? That only cuts three zeros off a number that has eighteen. The problem is not a machine that is too slow — the problem is one of principle.',
  ] as const,

  description:
    'Guess first in the model and slide n until the time passes a year. Then look at the four curves on an ordinary axis and on a logarithmic one, guess how long it takes to list 15! and 20! arrangements, estimate the order of magnitude, then decide which problems are worth trying in full.',

  butirPred: [15, 20],

  butirEst: [
    { prompt: '2²⁰ — the subsets of 20 objects. About 10 to the power of what?', log10: log10Fungsi('2n', 20) },
    { prompt: '20! — the arrangements of 20 objects. About 10 to the power of what?', log10: log10Fungsi('nf', 20) },
  ] as const satisfies readonly ButirEst[],

  tripel: [
    { id: 'b10', notasiA: 'arranging 10 books on a shelf (10!)', notasiB: t('nf', 10), verbal: 'feasible — wait a moment' },
    { id: 's30', notasiA: 'all subsets of 30 objects (2³⁰)', notasiB: t('2n', 30), verbal: 'feasible — over lunch' },
    { id: 'k20', notasiA: 'every order of visiting 20 cities (20!)', notasiB: t('nf', 20), verbal: 'not feasible — longer than the history of farming' },
    { id: 'k25', notasiA: 'every order of visiting 25 cities (25!)', notasiB: t('nf', 25), verbal: 'not feasible — even a computer 1000× faster will not help' },
  ] as const satisfies readonly TripelSimetri[],

  explanation:
    '2²⁰ is about a million; 20! is about 10¹⁸ — twelve orders of magnitude bigger, even though both are "the number 20 with an operation". That is why C01 had to be replaced by C03, and why the bijective argument of C18 is not a luxury: for many problems, the only way to know the answer is NOT to list. Computers do not change this; they only push the limit back a few steps. Every formula and pairing in this branch is a way of knowing something about a space too large to explore.',
} as const satisfies Terjemahan<typeof lessonC31>
