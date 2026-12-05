import type { Terjemahan } from '../../lib/bahasa.js'
import type { SituasiPercabangan } from '../../lib/percabangan.js'
import type { OpsiPG } from '../../lib/pilihan-ganda.js'
import type { lessonC05 } from '../c05-struktur-soal.js'

/**
 * English translation of kom.C05. As in the Indonesian original, PG1
 * (and -> multiply) MUST come before PG2 (or -> add); do not swap them.
 */
export const lessonC05En = {
  title: 'When to Multiply, When to Add: Problem Structure, Not Keywords',
  judulLatihan: 'Exercise: Choose the Structure, Multiple Choice, Reflection',

  situasi: {
    teks: 'A café offers two breakfast packages. Package A has 3 menu choices. Package B has 4 menu choices. Each customer chooses ONE package, then ONE menu item from that package. How many possible orders are there?',
    labelKasus: ['Package A', 'Package B'],
    opsiPerKasus: [
      ['Fried rice', 'Chicken porridge', 'Toast'],
      ['Tea', 'Coffee', 'Milk', 'Water'],
    ],
    benar: 'berkasus',
  } as const satisfies SituasiPercabangan,

  peraga: {
    label: 'Demo: Café Cashier',
  },

  pembuka: [
    'So far you have two tools: the multiplication rule (C03, for successive independent steps) and the addition rule (C04, for mutually exclusive cases). The question not yet answered: when you meet a new problem, how do you KNOW which tool to use?',
    'There is a shortcut that is often taught: if the problem says "and", multiply; if it says "or", add. This shortcut is RIGHT often enough to feel reliable. But it is not the real rule. It is only a correlation that happens to fit often, and a problem designed to tell real understanding apart will make it fail exactly.',
    'There is one more thing that is easy to miss: a problem does not always have ONE operation. Imagine a layered situation: first you choose one of several CASES, and INSIDE EACH of those cases there are still more steps in sequence to choose. A problem like that needs addition AND multiplication together, not one or the other.',
    'Below is one situation that can be drawn as TWO trees: one reads it as steps in sequence (multiply), one reads it as cases (add). Guess first, then open them one at a time. Look carefully: the right one is NOT the tree with more leaves. You have to read the leaves one by one and ask: does this reading make sense as one real order?',
    'Finally, this is what makes this lesson different from all the earlier ones: if you choose the wrong operation here, your answer will still be a number that sounds reasonable. No alarm will go off by itself. The only way to be sure is to check the structure, not to accept whatever number comes out.',
  ] as const,

  description:
    'First guess how many orders are possible, then open the two readings of the café situation one at a time: sequential and case-based. Choose the reading that really fits the situation (not the one with more leaves). After that, answer two multiple-choice questions, then write down your own reasoning.',

  pg1Prompt:
    'A café offers 2 kinds of bread AND 3 fillings. Each sandwich is made of one bread and one filling. How many different sandwiches can be made?',
  pg1Opsi: [
    { id: 'benar', teks: '6', benar: true },
    { id: 'salah-tambah', teks: '5', benar: false },
    { id: 'salah-roti', teks: '2', benar: false },
    { id: 'salah-isi', teks: '3', benar: false },
  ] as const satisfies readonly OpsiPG[],

  pg2Prompt:
    'A café offers a bread package (2 choices) OR a filling-only package (3 choices); customers choose ONE of the two kinds of package. How many package choices are possible?',
  pg2Opsi: [
    { id: 'benar', teks: '5', benar: true },
    { id: 'salah-kali', teks: '6', benar: false },
    { id: 'salah-roti', teks: '2', benar: false },
    { id: 'salah-isi', teks: '3', benar: false },
  ] as const satisfies readonly OpsiPG[],

  refleksiPrompt:
    'Write in your own words: why is the café situation above (Package A / Package B) case-based rather than sequential? Try to explain it through what real customers do (can one order be both "from Package A" and "from Package B"?), not just through the words "package" or "menu" in the problem.',

  hints: [
    'Can one customer order from Package A and Package B in the same order? If not, that is a sign of cases, not of steps in sequence.',
    'Read one leaf of the "Sequential" tree out loud. Does the sentence make sense as one real order, or does it contradict itself?',
  ] as const,

  explanation:
    'The "Case-based" reading is right because choosing a package and choosing a menu item are NOT two successive independent steps: once a customer chooses Package A, their menu choices are LIMITED to Package A\'s menu, not both menus combined. That is why the answer is 3+4=7, not 3×4=12: every leaf of the "Sequential" tree that reads "Package A: ... + Package B: ..." actually describes an order that cannot exist. Notice also that the multiple-choice questions were worded almost identically, yet one needed multiplication (because bread and filling really are chosen in sequence, independently of each other) and one needed addition (because the two packages exclude each other). The "and = multiply, or = add" heuristic happened to fit both questions, but that fit is not the real reason; the real reason always lies in the structure of the situation. An honest note about the final reflection step: this system does NOT check whether the reasoning you wrote is actually right. That is something only a person can judge. Finishing that step only means you wrote something, not that your reasoning has been tested. Practising writing down your reasons is still valuable, whoever ends up reading them.',
} as const satisfies Terjemahan<typeof lessonC05>
