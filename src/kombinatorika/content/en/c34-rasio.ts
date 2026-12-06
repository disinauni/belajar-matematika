import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC34 } from '../c34-rasio.js'

/** English translation of kom.C34. */
export const lessonC34En = {
  title: 'Probability as a Ratio of Two Counts',
  judulLatihan: 'Exercise: Two Sets, One List',

  peraga: {
    label: 'Demo: Filter the Same List',
    pemicu: 'Out of 5 students — Ana, Bela, Cici (girls), Dodi, Eko (boys) — 2 are chosen at random. What is the probability that both are girls?',
  },

  /** Pengait di atas latihan (#98): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Two out of five students are chosen at random to represent the class.',

  /** Prosa "yang barusan terjadi" (#98), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'C33 set the condition: if the sample space is equally likely, the probability of an event = the number of outcomes that satisfy it ÷ the number of all outcomes. This formula is very short, and precisely because it is short it is the one that most often goes wrong without anyone noticing. The result is almost always a number between 0 and 1 that looks reasonable, whether the counts are right or not.',
    'The denominator: the number of ways to choose 2 out of 5 (C14), the ten cards you just saw. The numerator: the number of ways to choose 2 out of the 3 girls. What just happened is the most important thing about this formula: the numerator is not a new list. It is the SAME list as the denominator, filtered — its three cards slid out of those ten cards themselves. The model below does the same for other events.',
    'One habit prevents almost every mistake: before writing a number, NAME both sets. "The number of unordered pairs in which both are girls, divided by the number of all unordered pairs." If the two names describe different kinds of object beyond the condition itself, the ratio is broken, even when every number in it is right.',
  ] as const,

  description:
    'Guess the probability first, then filter the ten pairs down to the event. After that, name the numerator and the denominator as two sets, work out a probability as a fraction, then check other people’s work.',

  syaratStruk: 'dua-putri',
  numPrompt: 'Cards numbered 1 to 7; 3 are drawn at once, at random. What is the probability that all three are odd? (write it as a fraction)',
  numTarget: [4, 35],
  umpanBalikNum: (p: number, q: number): string | null =>
    q === 210
      ? `The denominator 210 = 7 × 6 × 5 counts ORDERS of drawing, while the numerator ${p} counts groups. Two kinds of object: choose one and use it in both places.`
      : q === 35 && p === 24
        ? 'The numerator 24 = 4 × 3 × 2 counts orders, the denominator 35 = C(7,3) counts groups. Two kinds of object.'
        : p === 4 && q === 7
          ? 'That is the probability that ONE card is odd. Three are drawn at once.'
          : null,

  pgPrompt: 'The problem: out of 5 students (3 girls, 2 boys), 2 are chosen. What is the probability that both are girls? Four students answer. Whose answer is valid?',
  pgOpsi: [
    { id: 'a', teks: 'Wati: 6/10, since there are 3 × 2 = 6 ways to choose two girls, out of C(5,2) = 10 pairs', benar: false },
    { id: 'b', teks: 'Yudi: 3/20, since there are C(3,2) = 3 pairs of girls, out of 5 × 4 = 20 orders', benar: false },
    { id: 'c', teks: 'Sari: 6/20, since there are 3 × 2 = 6 girl-girl orders, out of 5 × 4 = 20 orders', benar: true },
    { id: 'd', teks: 'Tono: 2/5, two seats, five students', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Sari wrote 6/20, not 3/10, and that is valid, because 6 and 20 both count ORDERS. Wati and Yudi each have two correct counts (6 orders and 10 pairs; 3 pairs and 20 orders), but their ratios mean nothing: the results are 0.6 and 0.15, two numbers that look reasonable and are both wrong. For the cards: C(4,3)/C(7,3) = 4/35, or 24/210 with orders in both places. That is why a number alone is not enough: a correct number does not show whether the numerator and the denominator count the same kind of object. That is the job of C35.',
} as const satisfies Terjemahan<typeof lessonC34>
