import { SebaranBinomialExercise } from '../components/SebaranBinomialExercise.js'
import { lessonC36 } from '../content/c36-sebaran-binomial.js'
import { lessonC36En } from '../content/en/c36-sebaran-binomial.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC36({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC36En : lessonC36
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <SebaranBinomialExercise
        id="c36-sebaran-binomial"
        title={k.judulLatihan}
        description={k.description}
        predN={k.predN}
        predP={k.predP}
        replikasi={k.replikasi}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
