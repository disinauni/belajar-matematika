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

  pembuka: [
    'In C01 you proved there are 6 shirt-and-trousers combinations with a list. In C02 you proved the same number with a tree: 2 branches, each with 3 leaves. Now, the last step: a shortcut to get that 6 WITHOUT writing a single list or growing a single tree.',
    'If every shirt branch has the SAME number of leaves (3, because the trousers are the same whichever shirt you pick), you do not need to count the leaves one by one. Just multiply: the number of shirt options (2) by the number of trouser options (3), 2 × 3 = 6. Try clicking the "Summarize" button under the recap list: you will see its 6 rows "collapse" into one multiplication, on screen, not just described.',
    'But this shortcut has a CONDITION, and the condition has to be understood now, not later: the number of options at the second step (the trousers) must be EXACTLY THE SAME no matter which shirt was chosen first. If, say, the Green shirt only went with 2 of the 3 pairs of trousers (not 3), then 2 × 3 = 6 would be WRONG. You would have to go back to counting leaves one by one, because the branches are no longer uniform. Keep this condition in mind: it will be tested again later.',
    'One more warning: the multiplication rule is NOT "multiply every number you see in the problem". It only applies to the number of options at steps that are truly independent of each other. Other numbers in a problem (prices, distances, ages, anything) do not automatically get multiplied just because the problem is about counting.',
  ] as const,

  description:
    'Click "Summarize" on the recap list to watch the 6 combinations turn into a single multiplication. Then, before the system grows the tree, make a prediction: if the shirts get one extra colour (Green), how many combinations are there now? Answer first, and then the system will prove it.',

  predPrompt:
    'Imagine you add one more shirt colour: Green. Now there are 3 shirt options (Red, Blue, Green) and still 3 trouser options. How many shirt-and-trousers combinations are there now? Write the number BEFORE looking at the tree or the list.',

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
