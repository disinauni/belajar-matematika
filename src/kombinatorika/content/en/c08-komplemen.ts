import type { Terjemahan } from '../../lib/bahasa.js'
import type { KriteriaDadu } from '../../lib/komplemen.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC08 } from '../c08-komplemen.js'

/** English translation of kom.C08. */
export const lessonC08En = {
  title: "Counting Through the Complement ('At Least One')",
  judulLatihan: 'Exercise: Predict, Complement Bar, Predict a Number, Multiple Choice',

  kriteriaUtama: { sisiDadu: 6, banyakLemparan: 4, banyakSisiDicari: 1 } as const satisfies KriteriaDadu,
  banyakLemparanMaks: 10,

  pembuka: [
    'The negation of "at least one die shows a 6" is NOT "some die does not show a 6". Its negation is "NO die shows a 6", not a single one, none at all. This is a logic mistake, not a counting mistake, and it slips through easily because the two sound alike.',
    'Why bother counting through the opposite (the complement)? NOT because the result happens to be smaller, but because the opposite is EASIER TO COUNT. Counting "at least one 6 in 4 rolls" directly means adding up the cases "exactly 1 six", "exactly 2", "exactly 3", "exactly 4": four separate cases. Counting the opposite, "no 6 at all", is a single clean calculation: every roll has 5 options (not 6), multiplied over the number of rolls.',
    '"The rest" only means something once you have said the rest of WHAT. The universe (all possible outcomes) has to be counted and written down first; only then do "does not satisfy" and "satisfies" each mean something as a part of it. Look at the bar below: the universe is always shown first, before it is split into its two parts.',
    'What gets subtracted must be clear too: ALWAYS the universe minus the part that does not satisfy the condition. Two numbers, both labelled, not a number that "looks right" or is half remembered.',
    'Finally, this resembles another trick you may already have met: proving something by showing its opposite is IMPOSSIBLE (contradiction). This is NOT that. The opposite does not need to be impossible; it only needs to be EASIER TO COUNT. Nothing is refuted here, only subtracted.',
  ] as const,

  description:
    'First predict which part is smaller, BEFORE the system counts it. If you are right, the complement bar is revealed. Try changing the number of rolls and watch the split change live. Then predict a number for a new scenario, and finish with one logic question.',

  predPrompt:
    'A die is rolled 4 times. Which part do you think is SMALLER: the outcomes where "at least one roll shows a 6", or the outcomes where "no roll at all shows a 6"?',
  predOpsi: [
    { id: 'tidak-memenuhi', teks: 'No 6 at all (smaller)', benar: true },
    { id: 'memenuhi', teks: 'At least one 6 (smaller)', benar: false },
  ] as const satisfies readonly OpsiPG[],

  numPrompt:
    'A die is rolled 3 times. In how many outcomes does AT LEAST ONE roll show an even number (2, 4, or 6)?',
  numTarget: 189,

  pgPrompt: 'The correct negation of "at least one die shows a 6" is...',
  pgOpsi: [
    { id: 'benar', teks: 'No die shows a 6', benar: true },
    { id: 'salah-negasi-sebagian', teks: 'At least one die does not show a 6', benar: false },
    { id: 'salah-palingbanyak', teks: 'At most one die shows a 6', benar: false },
    { id: 'salah-semua', teks: 'Every die shows a 6', benar: false },
  ] as const satisfies readonly OpsiPG[],

  hints: [
    'First count the universe (every possible outcome of the rolls). Then count the outcomes that do NOT satisfy the condition. That is the easier part, because it is a single condition ("never appears"), not many cases ("appears once, twice, three times, four times").',
    'For 4 rolls of a die: every roll that "does not show a 6" has 5 possibilities. Multiply over the number of rolls.',
  ] as const,

  explanation:
    'The bar above shows something surprising: for 4 rolls, "at least one 6" (671) is actually BIGGER than "no 6 at all" (625), the opposite of many people\'s intuition that rolling a 6 is "rare". But notice: we still count through the complement here NOT because the result happens to be smaller (in this scenario it is NOT), but because the complement is always easier to count: one clean power (5⁴) instead of adding four separate cases. Do not mix them up: "easier to count" and "smaller result" are two different things, and this problem is designed so that they do not always go together. The multiple-choice question tested the logic side separately: the negation of "at least one" is "none at all", not "some are not", and not "at most one". Keep these two lessons apart: when to use the complement (a counting skill) and how to negate correctly (a logic skill). Both are often needed together, but they are not the same thing.',
} as const satisfies Terjemahan<typeof lessonC08>
