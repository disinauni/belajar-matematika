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

  /** Pengait di atas latihan (#80): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'Every morning you pair one shirt with one pair of trousers from the same wardrobe. Can you be sure you have tried every outfit?',

  /** Prosa "yang barusan terjadi" (#80), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'Your list sorted itself: all the Red shirt outfits first, then the Blue shirt, and for each shirt the trousers always came in the order Black, Brown, Grey. Because the order is fixed, a missing outfit showed up right away as a dashed card in its place, not as something you had to remember yourself.',
    'Compare that with writing down whatever comes to mind and stopping when you run out of ideas. It feels like a reasonable way to work, but it gives you no way to check yourself: you stop because you are tired of thinking, not because you know the list is complete.',
    '"Systematic" does not mean "written neatly in a table" either. What made that list systematic is its rule: fix one shirt, run through every pair of trousers from start to finish, and only then move on to the next shirt. Use that rule when you write on paper, and a missed outfit will show up as a jump between two consecutive rows, just like the dashed card.',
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
