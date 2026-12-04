import { BinomialExercise } from '../components/BinomialExercise.js'
import { lessonC22 } from '../content/c22-binomial.js'
import { lessonC22En } from '../content/en/c22-binomial.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC22({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC22En : lessonC22
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <BinomialExercise
        id="c22-binomial"
        title={k.judulLatihan}
        description={k.description}
        strukN={k.strukN}
        strukK={k.strukK}
        opsiAsal={k.opsiAsal}
        symPrompt={k.symPrompt}
        periksaSym={k.periksaSym}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
