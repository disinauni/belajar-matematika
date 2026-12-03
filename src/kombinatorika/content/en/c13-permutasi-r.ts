import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC13 } from '../c13-permutasi-r.js'

/** English translation of kom.C13. */
export const lessonC13En = {
  title: 'Permutations of r from n',
  judulLatihan: 'Exercise: Stop at r, Calculate, Do Not Swap',

  pembuka: [
    'In the n! lesson you arranged ALL the objects: n people, n seats. Now there are fewer seats than people: n people, but only r seats. The multiplication rule is exactly the same: the first seat has n options, the second seat n−1, and so on. Only one thing is different: you STOP when you run out of seats. So the product has exactly r factors, no more, no fewer.',
    'You may have seen the formula n!/(n−r)!. It is not a new object. It is just a compact way of writing that product of r factors: n! is the FULL row as if everyone sat down, and (n−r)! is the tail of that row, the part for the people who never actually get a seat. Dividing by (n−r)! means crossing out the tail that never happened. Not "removing the order"; order matters here from start to finish.',
    'One slippery trap: if n and r swap places in the formula, the result is often still a reasonable-looking number, so no alarm goes off. The safest check is not memorising the formula but asking: are there r factors, and do they start from n?',
    'And what if r equals n? It is not a special case. The tail is empty and the denominator is 0!, which you derived yourself in the previous lesson to be 1. Try sliding r in the model until it equals n and see what is left outside the row.',
  ] as const,

  description:
    'Set the number of seats in the model, fill them one at a time, and see that the people without a seat stay visible outside the row. Then write the product yourself (and stop at the right moment), calculate one problem, and choose the answer that is not fooled by a swapped formula.',

  namaPeraga: ['Ana', 'Budi', 'Cinta', 'Dedi', 'Eka'] as const,
  rPeragaAwal: 3,

  strukN: 7,
  strukR: 3,

  numPrompt: 'There are 8 runners in a final. Gold, silver and bronze medals go to three different runners. How many possible line-ups of medal winners are there?',
  numTarget: 336,

  pgPrompt: 'A club has 9 members. They choose a chair, a vice-chair, a secretary and a treasurer: four different positions, with each person holding at most one position. How many ways are there?',
  pgOpsi: [
    {
      id: 'benar',
      teks: '9 × 8 × 7 × 6 = 3024',
      benar: true,
    },
    {
      id: 'salah-tertukar',
      teks: '9! ÷ 4! = 15120',
      benar: false,
    },
    {
      id: 'salah-c14',
      teks: '9! ÷ (4! × 5!) = 126',
      benar: false,
    },
    {
      id: 'salah-pengembalian',
      teks: '9 × 9 × 9 × 9 = 6561',
      benar: false,
    },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Permutations of r from n are not a new formula. They are the same multiplication rule as n!, only stopping after r seats. That is why the most honest check is to count the factors: there must be exactly r of them, starting from n and going down one at a time. The form n!/(n−r)! writes the same thing: the numerator is the full row, the denominator is the tail for the people who get no seat, and the two cancel each other. The answer 15120 in the club problem is a correct answer, but for FIVE positions, not four: swapping r and n−r quietly changes the problem. The answer 126 is also a correct answer to a different problem: choosing four committee members WITHOUT positions, when order does not matter. That kind of division has its own reason, and that reason is the subject of the next lesson.',
} as const satisfies Terjemahan<typeof lessonC13>
