import { SelisihBinomialExercise } from '../components/SelisihBinomialExercise.js'
import { lessonC39 } from '../content/c39-binomial-luar.js'
import { lessonC39En } from '../content/en/c39-binomial-luar.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC39({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC39En : lessonC39
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <SelisihBinomialExercise
        id="c39-binomial-luar"
        title={k.judulLatihan}
        description={k.description}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        potongan={k.potongan}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
