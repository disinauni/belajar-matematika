import type { HasilIsianSym } from '../../components/IsianSymExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { kaliDicacahOrde, periksaSymIE } from '../../lib/inklusi-eksklusi.js'
import { lessonC23 } from '../c23-inklusi-eksklusi.js'

/** English translation of kom.C23. */
export const lessonC23En = {
  title: 'Inclusion–Exclusion: Removing What Was Counted Twice',
  judulLatihan: 'Exercise: Every Region Exactly Once',

  peraga: {
    label: 'Demo: How Often Is Each Region Counted?',
    pemicu: '12 students are in Music, 10 in Sports, 8 in Art. The three single terms are already on: 12 + 10 + 8 = 30, and the ×n number in each region shows how many times that region has been counted. How many students are in at least one club?',
    opsiTebakan: [18, 20, 24, 30],
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'A class has three clubs, and some students are in more than one.',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'Adding 12 + 10 + 8 = 30 is overcounting in the style of C19: students in two clubs are counted twice, those in all three are counted three times. And 30 does not look strange.',
    'The fix comes in stages. Subtract every intersection of two sets: now students in exactly two clubs are counted once again. But look at what happens to a student in ALL THREE: they are in all three single terms (+3) and in all three pairwise intersection terms (−3). They drop to 0, lost from the count. The term +|M∩S∩A| brings them back. That is the whole reason for the ± signs: every term corrects the wrong count left by the stage before, not a pattern to memorise.',
    'This is also the end of the "or" story from C04: the addition rule only holds for cases that are disjoint. If the cases overlap, the price of the overlap has to be paid: subtracted, then corrected again. The formula is right exactly when every region is counted exactly once, which is what you just reached in the model.',
  ] as const,

  description:
    'Guess first in the model, then switch on term after term until every region is counted exactly once. After that, explain why the triple intersection is added back, write the general form, test your understanding on four sets, then build your own Venn diagram.',

  nama: ['Music', 'Sports', 'Art'] as const,
  wilayah: lessonC23.wilayah,

  symPrompt:
    'Write |A∪B∪C| using a = |A|, b = |B|, c = |C|, p = |A∩B|, q = |A∩C|, r = |B∩C|, t = |A∩B∩C|.',

  periksaSym: (input: string): HasilIsianSym => {
    const { status } = periksaSymIE(input)
    const pesan: Record<typeof status, string> = {
      benar: 'Equivalent to the inclusion–exclusion form for every value of a, …, t checked.',
      'irisan-tiga-dikurangi': 'Almost, but t has the wrong sign. Remember your table: after the pairwise terms, the middle region is already at 0. Subtracting t makes it −1.',
      'irisan-tiga-lupa': 'The middle region is still counted 0 times: after p, q, r are subtracted, the students in all three clubs are lost. What brings them back?',
      'atau-eksklusif': 'That is only true if nobody is in two clubs, reading "or" as exclusive. In this problem the intersections exist.',
      'tidak-setara': 'Not yet equivalent. For every region, count how many times your form counts it: it has to be exactly once.',
      'tak-terbaca': 'The expression cannot be read yet. Check the brackets and that every operation has a sign, e.g. a+b-p.',
      'peubah-asing': 'Use only a, b, c, p, q, r, t.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  numPrompt:
    'Now there are FOUR sets A, B, C, D. With the same pattern (add the four single terms, subtract the six pairwise intersections, add the four triple intersections), how many times has someone who is in ALL FOUR sets been counted?',
  numTarget: kaliDicacahOrde(4, 3), // 4 − 6 + 4 = 2
  umpanBalikNum: (x: number): string | null =>
    x === 1
      ? 'That is a memorised answer: "the pattern is bound to sort it out". Count it: how many single terms, how many pairwise intersections, how many triple intersections are they in?'
      : x === 0
        ? 'Count each stage: they are in 4 single terms, in C(4,2) pairwise intersections, and in C(4,3) triple intersections.'
        : null,

  targetManip: 10,

  explanation:
    'With four sets, someone in all four is counted 4 − 6 + 4 = 2 times after the triple intersections, so the four-way intersection has to be SUBTRACTED. Anyone who memorised "+, −, +" stops here; anyone who counts "how many times has this region been counted so far" knows exactly the next step, for any number of sets. The inclusion–exclusion formula is not a pattern of signs; it is bookkeeping that guarantees every region is counted exactly once, and that is why it always equals the sum of the regions, as you saw in every arrangement above.',
} as const satisfies Terjemahan<typeof lessonC23>
