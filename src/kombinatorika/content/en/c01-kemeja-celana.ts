import type { Terjemahan } from '../../lib/bahasa.js'
import type { Kategori } from '../../lib/types.js'
import type { lessonC01 } from '../c01-kemeja-celana.js'

/** English translation of kom.C01. The Indonesian file stays the source of truth. */
export const lessonC01En = {
  title: 'Systematic Counting: Shirts and Trousers',
  judulLatihan: 'Exercise: List Every Combination',
  kategori: [
    { label: 'Shirt', options: ['Red', 'Blue'] },
    { label: 'Trousers', options: ['Black', 'Brown', 'Grey'] },
  ] as const satisfies readonly Kategori[],

  peraga: {
    label: 'Demo: Wardrobe',
    pemicu: 'The wardrobe holds 2 shirts and 3 pairs of trousers. How many different outfits can you wear?',
  },

  pembuka: [
    'Imagine you own 2 shirts (Red, Blue) and 3 pairs of trousers (Black, Brown, Grey). Every morning you pair one shirt with one pair of trousers. How many different outfits could you wear?',
    'You could start by writing down every possibility one by one. But notice: if you write them haphazardly, in whatever order they come to mind, how do you know when to stop? How can you be sure that no outfit has been missed, and that none has been written twice?',
    '"List whatever comes to mind and stop when you run out of ideas" feels like a reasonable way to work, but it gives you no way to check yourself. You stop because you are tired of thinking, not because you know the list is complete.',
    '"Systematic" does not mean "written neatly in a table" either. You can write neatly and still lose an outfit, or write messily and still be complete, as long as the method is systematic in the real sense: ordered by a rule that guarantees you meet every possibility exactly once.',
    'The simplest rule: fix one category first (say, the shirt), then run through the other category (the trousers) from start to finish, and only then move on to the next shirt. Follow this rule with discipline and your list is automatically ordered. Once it is ordered, gaps (missed outfits) become visible: they show up as a "jump" between two consecutive entries.',
    'One more thing: "Red + Black" and "Black + Red" are not two ways of writing two different things; both describe the same PAIR. But "Red + Black" and "Red + Brown" really are two different pairs. What we are counting here is pairs, not the order in which a pair is written.',
  ] as const,

  description:
    'Guess first, then take one shirt and one pair of trousers from the wardrobe and click "Add to List". Your list sorts itself; a dashed card means an outfit is missing at that spot. When you are sure the list is complete, click "I\'m Sure It\'s Complete!".',

  hints: [
    'Try fixing the shirt first: pair Red with EVERY pair of trousers, then move on to Blue.',
    'There are 2 shirts and 3 pairs of trousers. If every shirt is paired with every pair of trousers, how many pairs are possible in total?',
    'If your list shows a gap marker, there is a valid pair missing between those two rows. Look for the pair that should be there if you follow the fix-one-category-first rule.',
  ] as const,

  explanation:
    'You have just proved something without needing any extra proof: your list, once it is complete and free of duplicates, IS the answer and at the same time IS the proof that the answer is right. There is no separate step of "now prove that 6 is correct". As soon as you have 6 different rows and the system finds no more gaps or duplicates, that is the proof. This is special, and it will not last. From the next step on this path, the answer and its justification will separate: you will get numbers by calculating, not by re-counting every row, and once they separate they never meet again for the rest of this material. That is why this lesson must not be skipped even though it feels like "just listing": it is the only place where you will see, with your own eyes, what the number "6" actually refers to.',
} as const satisfies Terjemahan<typeof lessonC01>
