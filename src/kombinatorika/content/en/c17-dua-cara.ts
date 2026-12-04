import type { OpsiSlot } from '../../components/IsianDuaCaraExercise.js'
import type { PerbandinganDuaCara } from '../../components/UjiDuaCaraExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { lessonC17 } from '../c17-dua-cara.js'

const NAMA = ['Ana', 'Budi', 'Cinta', 'Dedi'] as const

/** English translation of kom.C17. */
export const lessonC17En = {
  title: 'Counting Two Ways: The Results Must Agree',
  judulLatihan: 'Exercise: One Set, Two Ways to Count It',

  pembuka: [
    `From ${NAMA.length} people (${NAMA.join(', ')}) we form a committee of 2, and one of them becomes the chair. There are two natural ways to list every possibility. The first way: choose the committee first, then decide who chairs it. The second way: choose the chair first, then choose one more member from the rest. The model below draws both as two trees, with no numbers yet.`,
    'Notice what happens when you highlight one object: the exact same object appears in the other tree. Every object in the left tree is in the right tree, and the other way round. That means both ways count THE SAME SET. And if two ways count the same set, the results must agree, without needing to calculate anything. The matching numbers are not a pleasant coincidence, nor merely "a way to check the answer". They are a proof: k × C(n,k) and n × C(n−1,k−1) are two ways of writing the same number.',
    'Watch out for the most common temptation here. Trying n = 3, 4, 5 and seeing the numbers match feels convincing, but that is checking a few cases, not proving. There are three different things: MEASURING one case, CHECKING many cases, and PROVING for every case. Even the machine below, which checks every n up to 6, still belongs to the second kind. What takes us to the third kind is a sentence: "both ways count the same set". That sentence is true for any n, with no need to try it.',
    'The reverse matters too: two counts that HAPPEN to be equal do not necessarily count the same set. The machine will show you a third way whose number matches exactly, even though the objects it counts are completely different. Equal numbers prove nothing; the same set proves everything.',
  ] as const,

  description:
    'Highlight objects in both trees and make sure for yourself that every object appears in both. Then let the machine compare the SETS (not the numbers), put together the sentence of the proof, and explain it in your own words.',

  nama: NAMA,
  k: 2,

  perbandingan: [
    { id: 'panitia-vs-ketua', judul: 'Committee first  vs  Chair first', a: 'panitia-dulu', b: 'ketua-dulu' },
    { id: 'panitia-vs-luar', judul: 'Committee first  vs  Committee, then mark one person OUTSIDE it', a: 'panitia-dulu', b: 'orang-luar' },
  ] as const satisfies readonly PerbandinganDuaCara[],

  opsiHimpunan: [
    { id: 'pasangan', teks: 'pairs (committee, its chair)' },
    { id: 'panitia', teks: 'committees of 2 on their own' },
    { id: 'luar', teks: 'pairs (committee, one person outside it)' },
  ] as const satisfies readonly OpsiSlot[],
  opsiCara: [
    { id: 'panitia', teks: 'the committee' },
    { id: 'ketua', teks: 'the chair' },
    { id: 'angka', teks: 'the calculated result' },
  ] as const satisfies readonly OpsiSlot[],

  bebasPrompt:
    'Why are k × C(n,k) and n × C(n−1,k−1) CERTAIN to be equal for every n, not just up to the n = 6 the machine checked? Name the set that both of them count.',

  explanation:
    'A proof by counting two ways always has the same shape: point to ONE set, count it with two different groupings, then state that the results must agree because what is being counted is the same set. Here the set is the pairs (committee, its chair): grouping by committee gives k × C(n,k), grouping by chair gives n × C(n−1,k−1). The machine checking up to n = 6 is useful for catching mistakes, but it is not a proof; the proof is the sentence that holds for any n. And the third way showed the other side: at n = 4 both numbers are 12, yet not a single object is the same. Matching numbers are never enough.',
} as const satisfies Terjemahan<typeof lessonC17>
