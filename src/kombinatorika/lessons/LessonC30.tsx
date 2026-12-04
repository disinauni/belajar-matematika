import { GridExercise } from '../components/GridExercise.js'
import { lessonC30 } from '../content/c30-grid.js'
import { lessonC30En } from '../content/en/c30-grid.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC30({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC30En : lessonC30
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <GridExercise
        id="c30-grid"
        title={k.judulLatihan}
        description={k.description}
        m={k.m}
        n={k.n}
        kataManip={k.kataManip}
        tripel={k.tripel}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
