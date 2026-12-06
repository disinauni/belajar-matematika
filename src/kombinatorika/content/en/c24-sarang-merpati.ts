import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { IdPotonganMerpati } from '../../lib/merpati.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC24 } from '../c24-sarang-merpati.js'

/** English translation of kom.C24. */
export const lessonC24En = {
  title: 'The Pigeonhole Principle: It Exists, Without Knowing Which',
  judulLatihan: 'Exercise: There Is One, but Which?',

  peraga: {
    label: 'Demo: Spread the Pigeons',
    pemicu: 'There are 7 pigeons and 6 pigeonholes. Can you place every pigeon without any pigeonhole holding two?',
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Up to C23, every question had the form "how many?". This time the question is different.',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'The question just now was not "how many?" but "is it CERTAIN?". We do not count how many placements have a doubled pigeonhole; we only want to know whether EVERY placement has one. Your attempt ended with a doubled pigeonhole. But your attempt is not every placement.',
    'The machine below tries hundreds of placements, half of them deliberately spread out as far as possible. With 7 pigeons and 6 pigeonholes, every attempt has a doubled pigeonhole. But notice the machine\'s honesty: hundreds of attempts are not all placements, and the machine cannot prove "always". On the other hand, give it enough pigeonholes and the machine immediately finds a placement with no doubled pigeonhole. One example is enough to REFUTE; no number of examples is enough to PROVE.',
    'The proof uses a method we have not used in this branch before: an indirect proof. SUPPOSE the opposite is true: there is no doubled pigeonhole, so every pigeonhole holds at most one pigeon. In that case (if–then), the number of pigeons is at most 6 × 1 = 6. But there are 7. The supposition leads us to something impossible, so the supposition is false: there must be a doubled pigeonhole. And notice what this proof does NOT say: it does not name which pigeonhole, or which pigeons. It only guarantees that one exists.',
  ] as const,

  description:
    'Guess first in the model and try spreading the pigeons yourself. Then watch the machine fail to prove but succeed in refuting, build the "suppose the opposite" argument, tell "there is one" apart from "which one", then find the pigeons and pigeonholes yourself in a number problem.',

  potongan: [
    { id: 'andaikan', teks: 'Suppose no pigeonhole holds 2 or more pigeons: every pigeonhole holds at most 1.' },
    { id: 'paling-banyak', teks: 'If every pigeonhole holds at most 1, then all the pigeons together number at most n × 1 = n.' },
    { id: 'kontradiksi', teks: 'But there are n + 1 pigeons, more than n: impossible.' },
    { id: 'simpul', teks: 'So the supposition is false: some pigeonhole holds at least 2 pigeons.' },
    { id: 'yang-mana', teks: 'So the first pigeon and the last pigeon must be in the same pigeonhole.' },
    { id: 'coba', teks: 'The machine has already tried 500 placements and every one of them had a doubled pigeonhole.' },
    { id: 'terbalik', teks: 'Suppose some pigeonhole holds 2 pigeons; then there are more pigeons than pigeonholes.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganMerpati>[],

  pgPrompt: 'A class has 13 students. What is CERTAIN to be true?',
  pgOpsi: [
    { id: 'ada', teks: 'There are (at least) two students born in the same month', benar: true },
    { id: 'januari', teks: 'There are two students born in January', benar: false },
    { id: 'setiap', teks: 'Every month has a student born in that month', benar: false },
    { id: 'data', teks: 'Nothing can be certain without looking at their birth dates', benar: false },
  ] as const satisfies readonly OpsiPG[],

  bebasPrompt:
    'Choose 10 different whole numbers from 1 to 100. Explain why there are CERTAIN to be two of them whose difference is divisible by 9. What are the pigeons, what are the pigeonholes, and can you tell which two numbers before seeing the choice?',

  explanation:
    'The pigeons are the 10 numbers; the pigeonholes are the 9 possible remainders on division by 9 (0, 1, …, 8). Ten numbers into nine remainders: two of them have the same remainder, and two numbers with the same remainder have a difference divisible by 9. This proof counts nothing and does not point to which numbers; that contrasts with the whole branch so far. Two things people often slip on: "one more" is already enough (n + 1 pigeons into n pigeonholes, no need for many more), and the principle is not about birds or boxes: it appears wherever there are more objects than categories. The hardest part is always the same: finding for yourself what the pigeonholes are.',
} as const satisfies Terjemahan<typeof lessonC24>
