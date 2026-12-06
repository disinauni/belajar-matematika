import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { PenandaLangkah } from '../../components/DuaBuktiExercise.js'
import type { HasilIsianSym } from '../../components/IsianSymExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { periksaSymPascal, type IdLangkahAljabar } from '../../lib/dua-bukti.js'
import type { IdPotonganPascal } from '../../lib/pascal.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC21 } from '../c21-dua-bukti.js'
import { lessonC20En } from './c20-pascal.js'

/** English translation of kom.C21. */
export const lessonC21En = {
  title: 'Two Proofs of One Identity',
  judulLatihan: 'Exercise: One Identity, Two Proofs',

  peraga: {
    label: 'Demo: Two Proofs Side by Side',
    pemicu: 'Both proofs below show C(5,k) = C(4,k−1) + C(4,k). For k = 0, a team with no members, which proof still works?',
  },

  /** Pengait di atas latihan (#90): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'One identity can be proved by counting, or by working the formula. Are the two equally strong?',

  /** Prosa "yang barusan terjadi" (#90), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'In C20 we proved C(n,k) = C(n−1,k−1) + C(n−1,k) by counting: mark one object, split all the sets by whether they contain it or not. Next to it just now, the same identity was proved in a completely different way: write every C as a fraction of factorials, then work through the algebra until both sides are equal.',
    'Both are complete proofs. The algebraic proof is often seen as "the real one" and the combinatorial proof as "just an explanation"; that is mistaken. The difference lies in the question each one answers. The combinatorial proof answers WHY both sides are equal: because both count the same set. The algebraic proof MAKES SURE both sides are equal, step by step, without needing to know what is being counted. The first is usually shorter and explains; the second is more mechanical and can be used even when no counting story has been found, and for some identities that story really is hard to find.',
    'The algebraic proof has its own trap, and you just saw it. The formula C(n−1,k−1) = (n−1)! / ((k−1)!(n−k)!) only makes sense if k ≥ 1; at k = 0 you get (−1)!, which does not exist. So the algebraic proof must STATE its condition (1 ≤ k ≤ n−1) and handle the edges separately. The combinatorial proof does not trip here: "the sets that contain the last object" still makes sense at k = 0, there are simply none. And as always: matching both sides for a few n is not a proof, whichever way you do it.',
  ] as const,

  description:
    'Guess first in the model, then change k all the way to the edge and see which proof trips up. After that, build both proofs for the same identity, see which question each step answers, write the key algebra step yourself, and then decide which proof explains and which one makes sure.',

  potonganKombinatorial: lessonC20En.potongan,

  potonganAljabar: [
    { id: 'syarat', teks: 'Take 1 ≤ k ≤ n−1, so that every factorial below makes sense.' },
    { id: 'tulis', teks: 'Write the left side: (n−1)! / ((k−1)!(n−k)!) + (n−1)! / (k!(n−1−k)!).' },
    { id: 'samakan', teks: 'Bring both to the common denominator k!(n−k)!: multiply the first fraction by k/k and the second by (n−k)/(n−k).' },
    { id: 'jumlah', teks: 'Add the numerators: (n−1)!·k + (n−1)!·(n−k) = (n−1)!·n = n!.' },
    { id: 'simpul', teks: 'So the left side = n! / (k!(n−k)!) = C(n,k).' },
    { id: 'cek-numerik', teks: 'For n = 5, k = 2: 4 + 6 = 10 = C(5,2), so the identity is true.' },
    { id: 'coret-k', teks: 'Cancel k! against (k−1)! so that only k is left, then add the two fractions directly.' },
  ] as const satisfies readonly PotonganArgumen<IdLangkahAljabar>[],

  penandaKombinatorial: [
    { id: 'tandai', pertanyaan: 'Which set is being counted, and from which angle?' },
    { id: 'memuat', pertanyaan: 'How many are in the first case, and why?' },
    { id: 'tidak', pertanyaan: 'How many are in the second case, and why?' },
    { id: 'lepas', pertanyaan: 'May the two counts be added?' },
    { id: 'simpul', pertanyaan: 'So why are both sides equal?' },
  ] as const satisfies readonly PenandaLangkah<IdPotonganPascal>[],

  penandaAljabar: [
    { id: 'syarat', pertanyaan: 'For which k does the formula make sense?' },
    { id: 'tulis', pertanyaan: 'What is the factorial form of the left side?' },
    { id: 'samakan', pertanyaan: 'How do two fractions become one?' },
    { id: 'jumlah', pertanyaan: 'What is the numerator?' },
    { id: 'simpul', pertanyaan: 'Is the result equal to the right side?' },
  ] as const satisfies readonly PenandaLangkah<IdLangkahAljabar>[],

  symPrompt:
    'Write C(n−1,k−1) + C(n−1,k) as ONE fraction with denominator k!(n−k)!; the numerator does not have to be simplified. The machine checks it at every 1 ≤ n ≤ 8 and 0 ≤ k ≤ n, including the edges k = 0 and k = n.',

  periksaSym: (input: string): HasilIsianSym => {
    const { status, hasil } = periksaSymPascal(input)
    const t = hasil.titikGagal
    const pesan: Record<typeof status, string> = {
      benar: 'Equivalent at every point, including the edges k = 0 and k = n. This single-fraction form makes sense everywhere, even though the steps leading to it need 1 ≤ k ≤ n−1.',
      'tepi-tak-bermakna': `At ${t ? `n = ${t.n}, k = ${t.k}` : 'an edge'} your expression makes no sense: it contains the factorial of a negative number, like (k−1)! at k = 0. If you copied the two raw fractions, that is why: combine them first into one fraction with denominator k!(n−k)!.`,
      'tidak-setara': `Not yet equivalent to C(n,k)${t ? `, for example at n = ${t.n}, k = ${t.k}` : ''}. Check the factor each numerator is multiplied by when you bring them to a common denominator.`,
      'tak-terbaca': 'The expression cannot be read yet. Check the brackets and that every operation has a sign, e.g. (n-1)!*k.',
      'peubah-asing': 'Use only n and k.',
    }
    return { benar: status === 'benar', pesan: pesan[status], status }
  },

  pgPrompt: 'You now have two proofs of C(n,k) = C(n−1,k−1) + C(n−1,k). Which statement is accurate?',
  pgOpsi: [
    { id: 'tepat', teks: 'Both are complete proofs; the combinatorial one explains WHY (one set split in two), the algebraic one MAKES SURE both sides are equal', benar: true },
    { id: 'aljabar-saja', teks: 'Only the algebraic proof is a real proof; the combinatorial proof is just an informal explanation', benar: false },
    { id: 'komb-saja', teks: 'Only the combinatorial proof is a real proof; the algebra is just calculation', benar: false },
    { id: 'numerik', teks: 'Both only become convincing after being checked for many n, like 4 + 6 = 10', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Two proofs, one identity, two different questions. The combinatorial proof answers "why?" (both sides count the same set) and does not trip at the edges, because "no sets at all" still makes sense. The algebraic proof answers "are they equal?", and for that it needs the condition 1 ≤ k ≤ n−1, which has to be said out loud, because (k−1)! does not exist at k = 0. Interestingly, the end result of the algebra, one fraction with denominator k!(n−k)!, makes sense again at the edges: the road needs the condition, the destination does not. Both are complete proofs; matching numbers for a few n is neither of them.',
} as const satisfies Terjemahan<typeof lessonC21>
