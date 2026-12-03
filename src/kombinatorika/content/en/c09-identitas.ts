import type { Terjemahan } from '../../lib/bahasa.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC09 } from '../c09-identitas.js'

/** English translation of kom.C09. */
export const lessonC09En = {
  title: 'Distinguishable vs Indistinguishable Objects',
  judulLatihan: 'Exercise: Match, Remove Names, Paired Multiple Choice',

  pembuka: [
    '"Distinguishable" sounds like a physical fact: two red balls are still two objects, there are clearly two of them. But that is not the question. The question is: if you swap the positions of those two red balls, is the result counted as the SAME or as DIFFERENT? That is not something you observe in the objects. It is a decision you make about how to count them.',
    'And almost no problem states this decision outright. A problem will not say "treat these two balls as indistinguishable"; you have to decide it yourself, from the context. That is what this lesson teaches: not a shortcut to a formula, but how to decide BEFORE counting anything.',
    'Watch out for one trap: identical objects do NOT automatically mean "divide every formula by 2". Try the model below: making the shirts unnamed by colour collapses 6 rows into 3, because EXACTLY 2 shirt options stop meaning anything. If 3 options were unnamed, the result would collapse to a third, not a half. There is no universal rule "always divide by 2"; it depends on how many things you decide are identical.',
    'The opposite trap exists too: objects that are CLEARLY different (people, for instance) are sometimes thought to count as the same when "their role is the same". Two people who are both extras in a scene are still two different people who can be told apart; sharing a role does not erase who they are.',
  ] as const,

  description:
    'Flip the switch in the model to watch the rows collapse from 6 to 3. Then match each situation with its result, remove object names until the list has 10 rows left, and finish two paired multiple-choice questions.',

  cocokPasangan: [
    {
      id: 'orang-kursi',
      situasi: '3 different people (Ana, Budi, Cinta) sit side by side on 3 different chairs.',
      verdict: 'Distinguishable → 6 seatings',
    },
    {
      id: 'bola-kotak',
      situasi: '3 identical balls (impossible to tell apart) are put into 3 different boxes, 1 ball per box.',
      verdict: 'Indistinguishable → 1 way',
    },
    {
      id: 'kelereng-kantong',
      situasi: '2 of 3 different marble colours (Red, Blue, Green) are put in the Left Pocket and the Right Pocket (the position matters).',
      verdict: 'Distinguishable → 6 placements',
    },
    {
      id: 'kado-orang',
      situasi: '2 identical gifts (twins, impossible to tell apart) are handed to 2 of 3 different people (Ana, Budi, Cinta).',
      verdict: 'Same objects, different recipients → 3 ways',
    },
  ],

  pg1Prompt: '4 padlocks in DIFFERENT COLOURS (Red, Blue, Green, Yellow) are hung on 4 different hooks on a board. How many ways are there to hang them?',
  pg1Opsi: [
    { id: 'benar', teks: '24', benar: true },
    { id: 'salah-4', teks: '4', benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-1', teks: '1', benar: false },
  ] as const satisfies readonly OpsiPG[],

  pg2Prompt: '4 IDENTICAL padlocks (all the same, impossible to tell apart) are hung on 4 different hooks labelled 1-4. How many ways are there to hang them?',
  pg2Opsi: [
    { id: 'benar', teks: '1', benar: true },
    { id: 'salah-24', teks: '24', benar: false },
    { id: 'salah-12', teks: '12', benar: false },
    { id: 'salah-4', teks: '4', benar: false },
  ] as const satisfies readonly OpsiPG[],

  explanation:
    'Notice: the two multiple-choice questions you just answered have an identical PHYSICAL SETUP: 4 padlocks, 4 hooks. Only one thing changed: the identity decision. When the padlocks have different colours, the answer is 24. When the padlocks are identical, the answer is just 1. Not 12 (not "24 divided by 2"), because there is no single "pair" that can be swapped here: ALL FOUR padlocks are interchangeable, so all 24 arrangements collapse into one and the same result. The answer of this lesson is not a number; it is a decision. None of the exercises above tested whether you can calculate. They tested whether you know WHEN to decide "distinguishable" or "not", before counting anything.',
} as const satisfies Terjemahan<typeof lessonC09>
