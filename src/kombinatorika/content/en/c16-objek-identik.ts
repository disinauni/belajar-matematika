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

  peraga: {
    label: 'Demo: Repeated Letters',
    kataAwal: 'AAAB',
    pemicu: 'Give every A in the word AAAB a small number: A₁, A₂, A₃. Now there are 24 different arrangements. If the small numbers are erased, how many different arrangements are left?',
    opsiTebakan: [3, 4, 6, 8, 12, 24],
  },

  /** Pengait di atas latihan (#86): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'In a word with repeated letters, swapping two copies of the same letter changes nothing you can read.',

  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What just happened is the C09 decision again: once the small numbers are erased, A₁A₂A₃B and A₃A₁A₂B read exactly the same, AAAB. The cards did not disappear; every arrangement that now reads the same gathered in one lane.',
    'Then the division is exactly C14: every lane holds arrangements that differ only in how the copies of the same letter are swapped. Two copies of A can be swapped in 2! ways; three copies in 3! = 6 ways, NOT 3. That is why every AAAB lane holds 6, and 24 arrangements become 4.',
    'If two letters repeat, for example AABB, copies of A only swap with other As and copies of B only with other Bs. The number of ways to swap both is 2! × 2!: a product, one factorial for each group. So this formula is not a new object: it is C14 run once for every repeated letter.',
    'One subtle warning. For AABB, dividing by "how many" (2 × 2) and by their factorials (2! × 2!) gives the same number, because 2 = 2!. That is why this mistake can survive unnoticed for a long time, until three repeated letters turn up, as in AAAB just now. And "identical" here means truly impossible to tell apart in that problem, not merely "similar".',
  ] as const,

  description:
    'Guess first in the model, then switch the copies off and watch the cards that read the same gather in one lane; then try another word. After that, build the divisor yourself, calculate one word, and change a word until its number of arrangements is exactly 60.',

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
