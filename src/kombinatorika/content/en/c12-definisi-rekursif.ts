import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC12 } from '../c12-definisi-rekursif.js'

/** English translation of kom.C12. */
export const lessonC12En = {
  title: 'The Factorial as a Recursive Definition; 0! = 1 as a Consequence',
  judulLatihan: 'Exercise: Derive the Base Case, Multiple Choice, Exhaustive Test',

  peraga: {
    label: 'Demo: Factorial Staircase',
    pemicu: 'You already know 5! = 120. What is 0!, the factorial of zero?',
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Arranging five things, four things, three things... then arranging zero things. Does that still make sense?',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What just happened: every step down means dividing, because the rule n! = n × (n−1)! read backwards becomes (n−1)! = n! ÷ n. From 1! to 0!, the same rule gives 1 ÷ 1 = 1. So 0! = 1 is not an arbitrary agreement you have to memorise; 1 is the only number that keeps the rule true. It is not a choice; it is a consequence.',
    'Let us face one natural but mistaken temptation head on: 0! is NOT 0. "There is nothing to arrange" sounds like a strong reason for the answer 0. But arranging ZERO objects still has EXACTLY ONE way: doing nothing at all. One way, not zero ways.',
    'You might be suspicious: if n! is defined using a smaller n! (n! = n × (n−1)!), is that not defining something by itself, going round in circles forever? No, as long as there is a point where it STOPS. A healthy recursive definition always has a base case: one point where it stops calling itself and answers directly. The staircase you just walked down shows exactly where it stops.',
    '1! and 0! are not two separate cases that happen to have different values. Both are consequences of THE SAME RULE, just applied at different points on the same staircase.',
  ] as const,

  description:
    'Guess 0! first in the model, then walk down the staircase one step per click. After that, put together the steps that derive 0!=1 yourself, answer one multiple-choice question, and test exhaustively whether the recursive rule holds widely.',

  strukSeed: 1,

  pgPrompt: 'Why is 0! defined to be equal to 1?',
  pgOpsi: [
    {
      id: 'benar',
      teks: 'Because 1 is the only value that keeps the rule n! = n × (n−1)! true, including for n=1',
      benar: true,
    },
    {
      id: 'salah-kesepakatan',
      teks: 'Because mathematicians agreed on it: a rule you have to memorise',
      benar: false,
    },
    {
      id: 'salah-nol',
      teks: 'Because there are no objects at all to arrange, so the result is 0',
      benar: false,
    },
    {
      id: 'salah-beda',
      teks: 'Because 0 objects and 1 object are different situations, so it is natural that 0! and 1! differ too',
      benar: false,
    },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'A recursive definition does NOT go round in circles forever. It stops at one point (the base case), and that is what you just derived yourself: starting from 1!=1 (a fact you already know), applying the rule n!=n×(n−1)! at n=1 forces 0!=1, and no other number. The code behind this recursive definition also has an explicit line "if you reach 0, stop, the result is 1", rather than calling itself forever. The exhaustive test you just ran confirmed (it did not prove from scratch; that was the job of the derivation) that the same rule holds widely, not just by coincidence at one number.',
} as const satisfies Terjemahan<typeof lessonC12>
