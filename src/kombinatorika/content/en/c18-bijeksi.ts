import type { PotonganArgumen } from '../../components/ArgumenKelasExercise.js'
import type { OpsiAturan } from '../../components/UjiAturanExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import type { IdPotonganBijeksi } from '../../lib/bijeksi.js'
import type { lessonC18 } from '../c18-bijeksi.js'

/** English translation of kom.C18. */
export const lessonC18En = {
  title: 'Bijective Arguments: Pairing Up, Not Calculating',
  judulLatihan: "Exercise: Pair Up, Don't Calculate",

  peraga: {
    label: 'Demo: People and Chairs',
    pemicu: 'In a room, people and chairs are scattered all over the place. Without counting: which are there more of?',
  },

  /** Pengait di atas latihan (#92): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Two collections of things can be compared without counting a single one.',

  /** Prosa "yang barusan terjadi" (#92), tampil setelah peraga dicoba. */
  sesudahPeraga: [
    'What just happened is a pairing: nothing was counted, every person was simply paired with one chair. In C17 we proved that two counts are equal because both count the same set. Now the situation is different: two DIFFERENT sets, for example committees of 1 person from Ana, Budi, Cinta, Dedi, and groups of 3 people from them. The way to prove they are equally many is the same as in the room: pair them up.',
    'A pairing proves "equally many" if it meets two conditions, and you just saw both in the room. ONE-TO-ONE: no two objects on the left land on the same object on the right (no two people on one chair). ONTO: no object on the right is left without a partner (no empty chair). If it is only one-to-one, you only know the left is not bigger than the right; if it is only onto, you only know the reverse. Both at once, and only then, gives equally many. (You already did this in C15 without the name: pairing a set with its complement.)',
    'What you hand in for this lesson is not a number but a RULE for pairing. And the rule does not have to be "natural". A pairing that looks odd is still valid as long as it is one-to-one and onto; on the other hand, a pairing that looks neat can still collide in a case you did not try. That is why the rule is handed to the machine, which runs it on every small case at once.',
  ] as const,

  description:
    'Guess first in the model and ask the audience to sit. Then draw lines until every committee has exactly one partner, choose a rule the machine can run for every n, put together the statement of the proof, and explain why the rule holds for any n.',

  nama: ['Ana', 'Budi', 'Cinta', 'Dedi'] as const,
  k: 1,

  aturan: [
    { id: 'tambah-pertama', teks: 'Add the first people on the list (Ana, Budi, …) who are not there yet, until the size is n−k' },
    { id: 'komplemen-ana-budi', teks: 'Take the people who were NOT chosen, but if Ana is among them and Budi is not, swap Ana for Budi' },
    { id: 'komplemen', teks: 'Take the people who were NOT chosen' },
    { id: 'geser-komplemen', teks: 'Shift every chosen person to the next person on the list (the last one goes back to Ana), then take the people who were not chosen' },
  ] as const satisfies readonly OpsiAturan[],

  potongan: [
    { id: 'setiap', teks: 'For every set of k people on the left,' },
    { id: 'aturan', teks: 'the rule "take the ones not chosen" gives it exactly one set of n−k people on the right.' },
    { id: 'tak-tabrak', teks: 'Two different sets on the left never get the same partner (one-to-one).' },
    { id: 'tak-sisa', teks: 'Every set on the right is the partner of some set on the left (onto).' },
    { id: 'simpul', teks: 'So both columns are equally many: C(n,k) = C(n,n−k).' },
    { id: 'contoh', teks: 'For n = 4 and n = 5 the counts have already been checked to be equal.' },
    { id: 'cukup-tabrak', teks: 'Since nothing collides, that is already enough to conclude they are equally many.' },
  ] as const satisfies readonly PotonganArgumen<IdPotonganBijeksi>[],

  bebasPrompt:
    'For any n, why does the rule "take the ones not chosen" never collide and never leave anything over? Explain without naming a particular n.',

  explanation:
    'A bijective argument calculates nothing: it presents a rule, then shows the rule is one-to-one (two different sets have different complements, because from the complement you can recover the original set) and onto (every set of n−k people is the complement of the set of k people that remain). The machine checking catches failing rules quickly ("add the first people" already collides at n = 3), but passing 15 cases does not mean passing for every n; what makes the complement rule hold in general is the "can be recovered" reason above. And the unnatural "shift, then complement" rule passes too: being natural is not a requirement.',
} as const satisfies Terjemahan<typeof lessonC18>
