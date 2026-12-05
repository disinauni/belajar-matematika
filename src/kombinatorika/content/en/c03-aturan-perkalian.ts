import type { Terjemahan } from '../../lib/bahasa.js'
import type { LangkahStruk } from '../../lib/struk-langkah.js'
import type { Kategori } from '../../lib/types.js'
import type { lessonC03 } from '../c03-aturan-perkalian.js'
import { lessonC01En } from './c01-kemeja-celana.js'

/** English translation of kom.C03. */
export const lessonC03En = {
  title: 'The Multiplication Rule: Successive Independent Choices',
  judulLatihan: 'Exercise: Predict, Multiply, and Order the Steps',
  kategoriAwal: lessonC01En.kategori,
  kategoriTambahan: [
    { label: 'Shirt', options: ['Red', 'Blue', 'Green'] },
    { label: 'Trousers', options: ['Black', 'Brown', 'Grey'] },
  ] as const satisfies readonly Kategori[],

  peraga: {
    label: 'Demo: A New Shirt',
  },

  /** Pengait di atas latihan (#82): situasinya saja, tanpa istilah dan tanpa angka jawaban. */
  pengait: 'The shirt-and-trousers tree from C02 has grown in full. Then a new shirt arrives in the wardrobe.',

  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  sesudahPeraga: [
    'The Green branch grew 3 leaves, just like the Red and Blue branches, because the trousers are the same whichever shirt you pick. If every branch has the SAME number of leaves, you do not need to count the leaves one by one: just multiply the number of shirt options by the number of trouser options, 3 × 3 = 9. Click "Summarize" to watch the list collapse into one multiplication, on screen, not just described.',
    'But this shortcut has a CONDITION, and the condition has to be understood now, not later: the number of options at the second step (the trousers) must be EXACTLY THE SAME whichever shirt was chosen first. If the Green shirt only went with 2 of the 3 pairs of trousers, its branch would have only 2 leaves and 3 × 3 = 9 would be WRONG. You would have to go back to counting leaves one by one, because the branches are no longer uniform. Keep this condition in mind: it will be tested again later.',
    'One more warning: the multiplication rule is NOT "multiply every number you see in the problem". It only applies to the number of options at steps that are truly independent of each other. Other numbers in a problem (prices, distances, ages, anything) do not automatically get multiplied just because the problem is about counting.',
  ] as const,

  description:
    'The 2 × 3 tree from C02 has already grown below; click "Summarize" to watch its 6 leaves turn into a single multiplication. Then guess how many outfits there are once the Green shirt arrives; as soon as your answer is right, its new branch grows on the same tree.',

  predPrompt:
    'A Green shirt goes into the wardrobe; there are still 3 pairs of trousers. How many outfits are there now? Answer first, then the tree grows.',

  strukScenario:
    'Imagine a breakfast stall. First you choose one of 2 kinds of bread, then one of 3 toppings, and finally one of 2 drinks. Put the choosing steps back in the order the story tells them.',

  strukLangkah: [
    { id: 'roti', label: 'Choose bread (2 options)' },
    { id: 'topping', label: 'Choose a topping (3 options)' },
    { id: 'minuman', label: 'Choose a drink (2 options)' },
  ] as const satisfies readonly LangkahStruk[],

  hints: [
    'Do not count leaves one by one yet. Look at how many branches there are at the first level, and how many at the second level (under EACH first branch, since they are uniform).',
    'Multiply the number of options at each step: the number of shirt options NOW (not the old one) times the number of trouser options.',
    'The shirts now have 3 options (Red, Blue, Green). The trousers still have 3. What is 3 × 3?',
  ] as const,

  explanation:
    'The multiplication rule is not a memorised trick. It is a legitimate shortcut AS LONG AS one condition holds: the number of options at each step does not change, whatever was chosen at the earlier steps. Once you break that condition (one step loses some of its options depending on an earlier step, or two steps turn out to choose from the same set without replacement), 2 × 3 no longer answers the same question, and counting leaves one by one becomes the only method that stays correct. Remember this: later you will meet problems where this condition is broken quietly, and recognising that break matters far more than remembering the formula "just multiply". The step-ordering exercise you just finished is not just a variation either. It trains you to break ONE big decision (choosing a breakfast) into a sequence of independent steps, which is exactly the way of thinking that makes the multiplication rule sensible in the first place.',
} as const satisfies Terjemahan<typeof lessonC03>
