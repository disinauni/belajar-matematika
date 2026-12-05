import type { Terjemahan } from '../../lib/bahasa.js'
import type { lessonC02 } from '../c02-pohon-pemilihan.js'
import { lessonC01En } from './c01-kemeja-celana.js'

/** English translation of kom.C02. Same shirt-and-trousers scenario as C01. */
export const lessonC02En = {
  title: 'Tree Diagrams as a Record of the Choosing Process',
  judulLatihan: 'Exercise: Tree and List Together',
  kategori: lessonC01En.kategori,

  peraga: {
    label: 'Demo: A Growing Tree',
    pemicu: 'Every choice you make grows one branch line. Once all 6 outfits are in, how many branch lines does the tree have?',
  },

  pembuka: [
    'In the previous lesson you proved that there are 6 shirt-and-trousers combinations by listing them one by one. Now: the same method, drawn differently.',
    'Imagine that every time you CHOOSE, you draw a branch. First you choose a shirt: there are 2 options, so 2 branches come out of the starting point. From EACH shirt branch you then choose the trousers: 3 options, so 3 new branches come out of every shirt branch. The very end points, where no decisions are left to make, are called LEAVES. One leaf = one complete outcome.',
    'Look carefully: 2 branches at the first level do NOT mean 2 outcomes. Those 2 shirt branches are only half of the decision. Complete outcomes are at the leaves, and there are 6 leaves, the same as the list in the previous lesson, just drawn differently.',
    'This tree is not a picture to SHOW an outcome you already know. It is a record of the PROCESS of making decisions, step by step, until no decisions remain. Every time you add a row to the list, watch the tree next to it: new branches and leaves appear following your choices; they are not sitting there from the start waiting to be filled in.',
    'One more thing to set straight: in this problem we choose the shirt first and the trousers second only because that is how the problem happens to be written. If you chose the trousers first and then the shirt, the tree would look different (its levels would swap), but its leaves would still be exactly the same 6 outcomes. The order of the levels is a choice about how to draw, not a rule built into the problem.',
  ] as const,

  description:
    'Guess first, then choose from the wardrobe as before and click "Add to List". This time, watch the tree grow together with the list below it. Both record the same thing, just drawn differently. When you are sure the list is complete, click "I\'m Sure It\'s Complete!", then finish the exercise of matching leaves with their pairs.',

  hints: [
    'In the tree, count how many BRANCHES there are at the first level (after the starting point). That is the number of shirt options, not the number of outcomes.',
    'Complete outcomes are at the LEAVES, not the branches. How many leaves have grown so far?',
    'If the list shows a gap, the matching branch in the tree is also incomplete. Try lining up their positions.',
  ] as const,

  explanation:
    'The two panels you just filled record EXACTLY THE SAME OBJECT. A list of 6 rows and a tree with 6 leaves are not two different facts that happen to agree; they are one fact drawn in two ways. Branches mark DECISIONS (which shirt, then which trousers); leaves mark OUTCOMES (one complete pair). The difference matters: later you will meet problems where the number of branches at a level is NOT the same under every branch above it. The tree will look "lopsided", counting leaves becomes the only method that stays correct, and simply multiplying becomes a trap. Keep that question for later. For now, carry one insight into the next step: once the pattern is UNIFORM under every branch (as in this problem), counting leaves one by one starts to feel excessive, and that feeling of "excessive" is exactly why multiplication will make sense, not as a rule to memorise, but as a shortcut you DISCOVER yourself.',
} as const satisfies Terjemahan<typeof lessonC02>
