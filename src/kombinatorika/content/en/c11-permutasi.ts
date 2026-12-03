import type { Terjemahan } from '../../lib/bahasa.js'
import type { lessonC11 } from '../c11-permutasi.js'

/** English translation of kom.C11. */
export const lessonC11En = {
  title: 'Permutations of n Different Objects = n!',
  judulLatihan: 'Exercise: Derive It Yourself, Predict, Exhaustive Test',

  pembuka: [
    'n! is not a separate formula to memorise. It is the DIRECT result of the multiplication rule you already know, applied to options that SHRINK each time a seat is filled: the first seat has n options, the second seat has n−1 (one is already used), and so on until the last seat has only 1 option left. Multiply them all, and that is n!.',
    'Watch out for one simple trap: n! is NOT "n times n". Those are two very different things. n times n is just two equal factors, while n! is n factors that GO DOWN one at a time to 1 (n × (n−1) × (n−2) × ... × 1).',
    'Before seeing the answer, make a guess first: if 7 different objects are arranged in a row, how many arrangements do you think there are? Tens? Hundreds? Thousands? Keep your guess in mind; the prediction exercise below will test it.',
    'The factorial is not "a new operation that needs its own reason", like the addition or multiplication you once learned separately. It is a RESULT OF COUNTING: something you can build yourself step by step, exactly as the model below shows. The previous lesson settled WHEN order matters. Now: if order ALWAYS matters and ALL the objects are used, how many ways are there to arrange them?',
  ] as const,

  description:
    'Fill the seats one at a time in the model and watch the number of options and their product grow live. Then derive the shrinking list of options yourself, predict the number, and prove it with an exhaustive test.',

  strukN: 5,

  numPrompt: 'How many ways are there to arrange 7 different objects in a row?',
  numTarget: 5040,

  dragN: 6,

  explanation:
    'The factorial is not a new operation that needs its own reason. It is a direct result of counting: options that shrink one at a time, multiplied together. That is what you just derived yourself (not merely were told), and that is what the machine just proved with an exhaustive test: generating ALL 6! = 720 arrangements and matching their count against your guess, rather than simply trusting the formula. On a sense of size: 7! = 5040, NOT "hundreds" as people often guess. Factorials grow far faster than everyday intuition, because each new object multiplies, rather than adds to, all the possibilities that already exist.',
} as const satisfies Terjemahan<typeof lessonC11>
