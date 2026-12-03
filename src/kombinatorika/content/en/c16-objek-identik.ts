import type { Terjemahan } from '../../lib/bahasa.js'
import type { ChipPembagi } from '../../lib/objek-identik.js'
import type { lessonC16 } from '../c16-objek-identik.js'

/**
 * English translation of kom.C16. The Indonesian words are swapped for
 * English words with the SAME repeated-letter structure, so every answer
 * and every divisor chip stays the same:
 *  - KAKATUA (7 letters, A×3, K×2) -> BANANAS (7 letters, A×3, N×2): 420
 *  - KAKAK (K×3, A×2) -> MAMMA (M×3, A×2): 10
 *  - KUCING (6 different letters) -> CASTLE (6 different letters)
 */
export const lessonC16En = {
  title: 'Permutations with Identical Objects',
  judulLatihan: 'Exercise: One Factorial for Every Repeated Letter',

  pembuka: [
    'How many different arrangements of the letters of the word ABC are there? That is 3! = 6; you know it from the n! lesson. But what about AAB? If we name the two As A₁ and A₂, there are 6 arrangements. As soon as those little labels are erased, A₁A₂B and A₂A₁B read exactly the same: AAB. This is the C09 decision again (two objects are treated as indistinguishable), and once it is made, the arrangements collapse into groups.',
    'Then the division is exactly C14: every group holds arrangements that differ only in how the copies of the same letter are swapped. Two copies of A can be swapped in 2! ways; three copies in 3! = 6 ways, NOT 3. Try AAAB in the model: every group has size 6, not 3.',
    'If two letters repeat, for example AABB, copies of A only swap with other As and copies of B only with other Bs. The number of ways to swap both is 2! × 2!: a product, one factorial for each group. So this formula is not a new object: it is C14 run once for every repeated letter.',
    'One subtle warning. For AABB, dividing by "how many" (2 × 2) and by their factorials (2! × 2!) gives the same number, because 2 = 2!. That is why this mistake can survive unnoticed for a long time, until three repeated letters turn up. And "identical" here means truly impossible to tell apart in that problem, not merely "similar".',
  ] as const,

  description:
    'Choose a word in the model and switch on "Treat repeated letters as identical"; look at the size of each group and the colours of its copies. Then build the divisor yourself, calculate one word, and change a word until its number of arrangements is exactly 60.',

  pilihanKata: ['AAB', 'AAAB', 'AABB', 'ABC'] as const,

  kataStruk: 'BANANAS',
  bankStruk: [
    { id: '2f', nilai: 2, faktorial: true },
    { id: '3f', nilai: 3, faktorial: true },
    { id: '5f', nilai: 5, faktorial: true },
    { id: '7f', nilai: 7, faktorial: true },
    { id: '2', nilai: 2, faktorial: false },
    { id: '3', nilai: 3, faktorial: false },
  ] as const satisfies readonly ChipPembagi[],

  numPrompt: 'How many different arrangements of the letters of the word MAMMA are there?',
  numTarget: 10,

  manipKataAwal: 'CASTLE',
  manipTarget: 60,

  explanation:
    'Permutations with identical objects are C14 run over and over: first arrange all the copies as if they were different (n!), then for every repeated letter, divide by the number of ways to swap its copies: the factorial of how many there are, not that count itself. For BANANAS, that is 5040 ÷ (2! × 3!) = 420. For MAMMA, the correct answer is 10; dividing by 3 × 2 gives 20, and dividing once by 5! gives 1: two numbers that sound reasonable but are wrong. With this, Segment B is complete: since C09 you have been deciding what "counts as the same", and since C14 you know why dividing is valid, because the groups are all the same size.',
} as const satisfies Terjemahan<typeof lessonC16>
