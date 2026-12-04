import type { ButirEst } from '../../components/LedakanExercise.js'
import type { Terjemahan } from '../../lib/bahasa.js'
import { lessonC32 } from '../c32-ruang-cari.js'

/** English translation of kom.C32. The task names match KEGIATAN_EN in lib/ruang-cari.ts. */
export const lessonC32En = {
  title: 'Search Spaces: The Number of Possibilities Is Not the Number of Steps',
  judulLatihan: 'Exercise: The Space You Need Not Explore',

  pembuka: [
    'You have some household tasks to schedule, with rules: shopping before cooking, washing clothes before hanging them out, sweeping before mopping. A computer can search for every valid schedule. The most direct way: generate EVERY order (n! from C11), then check the rules one by one. This is called "brute force" — and it is not wrong. It always finds every answer. There is only one problem: its price.',
    'The number of possibilities is called the size of the SEARCH SPACE. C31 has already shown that this space can explode. But a good algorithm does not have to walk through the whole space. If we build the schedule from the front, then as soon as "cooking" is tried before "shopping", there is no point completing that order — every continuation of it is certain to break the rule. That whole branch is pruned without ever being generated, and no answer is lost, because what is thrown away is a branch that is CERTAIN to be empty.',
    'To decide whether a search is feasible, we rarely need the exact number. The order of magnitude is enough: a thousand, a million, or a billion billion? Slide n in the demo, compare the two columns, then practise guessing the order of a search space from the description of the problem alone.',
  ] as const,

  description:
    'Compare "check everything" with "prune" on the same schedule, estimate the order of a search space from its description, guess how many times more work there is, then compute.',

  butirEst: [
    { prompt: 'Arranging the order in which 12 contestants perform. What is the order of the number of orders? (about 10 to the power of what)', log10: lessonC32.butirEst[0].log10 },
    { prompt: 'Choosing a team of 5 from 40 students (order does not matter). What is the order of the number of teams?', log10: lessonC32.butirEst[1].log10 },
  ] as const satisfies readonly ButirEst[],

  predDari: 8,
  predKe: 10,

  numPrompt: 'How many orders does the "check everything" strategy check for 10 tasks?',
  numTarget: 3628800,
  umpanBalikNum: (x: number): string | null =>
    x === 113400
      ? 'That is the number of VALID schedules. "Check everything" checks every order, valid or not.'
      : x === 1024 || x === 100
        ? 'That is a power, not a factorial — the arrangements of 10 different tasks are 10!.'
        : x === 40320
          ? 'That is 8!. From 8 to 10 you multiply by 9 and then by 10.'
          : null,

  explanation:
    '10! = 3,628,800 orders checked, to find 113,400 valid schedules — which the pruning strategy also finds with about a tenth of the checks. Three things to take away: (1) the size of the search space is an UPPER bound on the work, not the work itself; (2) brute force is not wrong, only expensive — and sometimes it is the only way to be sure; (3) even pruning does not escape C31: pruning also grows many times over each time n goes up, only more slowly. Pruning moves the limit; it does not remove it.',
} as const satisfies Terjemahan<typeof lessonC32>
