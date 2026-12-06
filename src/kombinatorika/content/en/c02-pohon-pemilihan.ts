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

  /** Pengait di atas latihan (#82): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'The same wardrobe from C01: 2 shirts and 3 pairs of trousers. This time every choice you make leaves a trace.',

  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'The tree grew with your choices: every shirt you picked grew one branch from the starting point, and every pair of trousers grew a new branch from that shirt branch. The very end points, where no decisions are left to make, are called LEAVES. One leaf = one complete outcome.',
    'That is why the number of branch lines is not the number of outcomes. There are 2 shirt lines and 6 trouser lines, so 8 lines, but only 6 leaves. The 2 shirt branches are only half of the decision; complete outcomes live only at the leaves, and the leaves match the 6 rows of your list exactly.',
    'This tree is not a picture to show an outcome you already know, either. It is a record of the PROCESS of making decisions, step by step, until no decisions remain. That is why its branches appeared one at a time, following your choices, instead of sitting there from the start waiting to be filled in.',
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
