import type { Terjemahan } from '../../lib/bahasa.js'
import type { lessonC11 } from '../c11-permutasi.js'

/** English translation of kom.C11. */
export const lessonC11En = {
  title: 'Permutations of n Different Objects = n!',
  judulLatihan: 'Exercise: Derive It Yourself, Predict, Exhaustive Test',

  peraga: {
    label: 'Demo: Four Seats',
    pemicu: 'Ana, Budi, Cinta and Dedi are going to sit in a row of 4 seats. How many ways can they sit?',
    opsiTebakan: [4, 8, 12, 16, 24],
  },

  /** Pengait di atas latihan (#88): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Four friends and four seats in a row. Who sits on the far left, and who sits next to them?',

  /** Prosa "yang barusan terjadi" (#88), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What you just saw is the multiplication rule you already know, applied to options that SHRINK each time a seat is filled: the first seat has 4 options, the second seat has 3 left (one person is already seated), then 2, then 1. Every new seat splits every dot into as many people as are still standing. Multiply them all, and that is 4! = 24. So n! is not a separate formula to memorise.',
    'Watch out for one simple trap: n! is NOT "n times n". Those are two very different things. n times n is just two equal factors, while n! is n factors that GO DOWN one at a time to 1 (n × (n−1) × (n−2) × ... × 1).',
    'Factorials grow much faster than you would expect. If 7 different objects are arranged in a row, how many arrangements do you think there are? Tens? Hundreds? Thousands? Keep your guess in mind; the prediction exercise below will test it.',
    'The factorial is not "a new operation that needs its own reason", like the addition or multiplication you once learned separately. It is a RESULT OF COUNTING: something you can build yourself step by step, exactly as you just did. The previous lesson settled WHEN order matters; here order ALWAYS matters and ALL the objects are used.',
  ] as const,

  description:
    'Guess first in the model, then seat people one at a time and watch the dots of ways branch out. After that, derive the shrinking list of options yourself, predict the number, and prove it with an exhaustive test.',

  strukN: 5,

  numPrompt: 'How many ways are there to arrange 7 different objects in a row?',
  numTarget: 5040,

  dragN: 6,

  explanation:
    'The factorial is not a new operation that needs its own reason. It is a direct result of counting: options that shrink one at a time, multiplied together. That is what you just derived yourself (not merely were told), and that is what the machine just proved with an exhaustive test: generating ALL 6! = 720 arrangements and matching their count against your guess, rather than simply trusting the formula. On a sense of size: 7! = 5040, NOT "hundreds" as people often guess. Factorials grow far faster than everyday intuition, because each new object multiplies, rather than adds to, all the possibilities that already exist.',
} as const satisfies Terjemahan<typeof lessonC11>
