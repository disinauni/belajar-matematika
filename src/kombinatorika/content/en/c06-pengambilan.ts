import type { Terjemahan } from '../../lib/bahasa.js'
import type { Pengambilan } from '../../lib/pengambilan.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC06 } from '../c06-pengambilan.js'

/** English translation of kom.C06. */
export const lessonC06En = {
  title: 'Choosing With Replacement vs Without Replacement',
  judulLatihan: 'Exercise: Switch, Predict, Multiple Choice, Equality',

  pengambilanUtama: { n: 4, k: 2 } as const satisfies Pengambilan,

  peraga: {
    label: 'Demo: Draw from the Box',
    pemicu: 'A box holds 4 numbered balls. You draw twice, one at a time, without putting the ball back. How many different orders of draws are possible?',
  },

  pembuka: [
    'In C03 you found the multiplication rule for successive steps that are INDEPENDENT of each other: the number of options at each step does not change, whatever was chosen before. Now: what if the steps are NOT independent, because every time you take something, it really disappears from what is left?',
    '"Without replacement" does NOT mean "subtract one at every step, no exceptions". What it really means: every time you take something, it disappears from the SET YOU ARE TAKING FROM. Try it yourself in the demo below: draw balls from the box. If the ball is not put back, it really is gone from the box, and the second draw can only choose from what is left. That is not an abstract rule but a direct consequence of the first ball having been taken and not put back.',
    'This also sets straight something similar to the previous lesson (C05): words like "taken all at once" or "taken one at a time" do NOT by themselves decide whether a situation is with or without replacement; both can describe exactly the same situation. What decides it is the structure: whether something already taken can be taken again or not, not how the problem is phrased.',
    'One more important point: nᵏ (with replacement) and n(n−1)…(n−k+1) (without replacement) are NOT "slightly different". For a 3-digit locker code using 0-9, with replacement there are 10³=1000 codes, without replacement only 10·9·8=720. That is a difference of 280, and the gap grows as n or k gets bigger.',
    'Finally, an honest observation: it is true that replacement usually gives a BIGGER number (when drawing more than once). But that is a CONSEQUENCE, not the DEFINITION. If you think "replacement = bigger number" is THE RULE, you will struggle with problems designed to test real understanding rather than a pattern that happens to be right often.',
  ] as const,

  description:
    'Guess first, then draw balls from the box yourself and watch the tree grow from the orders you get; flip the switch to compare with replacement. After that, predict the result for a new scenario, answer one multiple-choice question, then try to find a value of n that makes both methods give the same number, and test your conclusion exhaustively.',

  numPrompt:
    'Imagine a box holding 5 numbered balls, and you draw 3 times WITHOUT replacement (one at a time, never putting a ball back). How many different draw sequences are possible?',
  numTarget: 60,

  pgPrompt:
    'A locker code has 3 digits (0-9), and digits MAY repeat (for example "1-1-2" is a valid code). How many codes are possible?',
  pgOpsi: [
    { id: 'benar', teks: '1000', benar: true },
    { id: 'salah-tanpa-pengembalian', teks: '720', benar: false },
    { id: 'salah-tambah', teks: '30', benar: false },
    { id: 'salah-sebagian', teks: '100', benar: false },
  ] as const satisfies readonly OpsiPG[],

  kesetaraanK: 2,
  kesetaraanBatasN: 8,

  hints: [
    'For the prediction question: the first draw has 5 options. On the second draw one ball is already gone, so how many options are left? The same goes for the third draw.',
    'For the locker code: digits MAY repeat, so every position has the full 10 options, never fewer.',
  ] as const,

  explanation:
    'The second box in the display above is not a new set. It is THE SAME set, at the moment after one ball has been taken (if the switch is on "Don\'t Return"). That is the heart of "without replacement": not a rule of "subtract one every step", but the consequence of taking from the same set again and again without putting things back. The locker-code question shows the opposite direction: even though the problem is about "3 digits", the digits MAY repeat, so this is actually a case WITH replacement. The words "code", "digit" and "draw" do not decide the model; the structure does (exactly the theme of C05). The last part, looking for an n that makes nᵏ and n(n−1)…(n−k+1) equal, cannot succeed for k≥2, and the exhaustive test you just ran (n=1 to 8) proves that by direct checking, not just by claiming it. An honest note: that exhaustive test proves the claim for the 8 values of n that were actually checked. It is a decision by enumeration, not automatically a proof for ALL n. As it happens, for this particular inequality a simple algebraic argument (nᵏ always has k factors equal to n, while n(n−1)…(n−k+1) has smaller factors once k≥2) does extend it to every n, but that is a different kind of guarantee from "we tried and none were equal".',
} as const satisfies Terjemahan<typeof lessonC06>
