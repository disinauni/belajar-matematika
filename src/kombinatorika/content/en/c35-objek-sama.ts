import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC35 } from '../c35-objek-sama.js'

/** English translation of kom.C35. */
export const lessonC35En = {
  title: 'The Numerator and the Denominator Must Count the Same Objects',
  judulLatihan: 'Exercise: One Decision for Both',

  peraga: {
    label: 'Demo: Ignore the Order in Both Places',
    pemicu: 'Still the same 5 students, 2 are chosen. For P(both are girls), Wati wrote 6/10 and Yudi wrote 3/20. Who is right?',
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Two people work out the same probability and get two different answers.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Neither Wati nor Yudi miscounted: 6 really is the number of orders of two girls, 10 really is the number of pairs, 3 really is the number of pairs of girls, 20 really is the number of orders. Every number is right. And every ratio is wrong. This mistake is a special one: it shows no symptom at all. The result is a reasonable number, 0.6 or 0.15. The only ways to catch it are to compare it with reality, or to understand its cause.',
    'The cause: before counting, we make a decision about identity. Does order matter (C10)? Are two objects told apart, and by what (C09)? That decision defines WHAT OBJECTS are being counted. When you flipped the switch, the green cards and all the cards changed at the same time, because the numerator and the denominator are counts of the same objects; one of them is just filtered. So the identity decision is made ONCE, and it holds in both places.',
    'The model below locks the two switches together. Change the decision for the denominator and the numerator changes with it. Try to pull them apart, and see why that is refused. Then try the identity switch "by kind": the decision is consistent, but there is another problem you already know from C33.',
  ] as const,

  description:
    'Guess first who is right, then ignore the order and watch the numerator and the denominator change together. After that, change the identity decision that is locked across both parts, state one decision for the numerator and the denominator, compare two solutions that both look right, then explain.',

  pgPrompt: 'A bag holds 4 red balls and 2 blue balls; 2 balls are drawn at once. What is the probability of one red and one blue? Solution A: 4 × 2 = 8 {red, blue} pairs, out of C(6,2) = 15 pairs → 8/15. Solution B: 4 × 2 = 8 {red, blue} pairs, out of 6 × 5 = 30 orders → 8/30. Every number in both solutions is right. Which one is valid?',
  pgOpsi: [
    { id: 'keduanya', teks: 'Both: every number is right, they just work differently', benar: false },
    { id: 'b', teks: 'B: drawing balls really does happen in order, so the denominator is 30', benar: false },
    { id: 'a', teks: 'A: its numerator and denominator both count unordered pairs', benar: true },
    { id: 'tidak', teks: 'Neither: the red balls are identical to one another, so they must be counted by colour', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt: 'Explain in your own words: why is solution B wrong, when 8 and 30 are both correct counts? If B wants to use the 30 orders, what must its numerator be, and why?',

  explanation:
    'B counts 8 PAIRS on top and 30 ORDERS underneath: two kinds of object. If the denominator counts orders, the numerator must count orders too: (red, blue) or (blue, red), 8 + 8 = 16, and 16/30 = 8/15, the same as A. Two valid identity decisions always agree; that is the test. The option "by colour" fails in a different way: it is consistent, but {red, red}, {red, blue}, {blue, blue} are not equally likely, and the ordered and unordered decisions do not even agree with each other. One identity decision, made once, holding in the numerator and the denominator, and producing an equally likely space.',
} as const satisfies Terjemahan<typeof lessonC35>
