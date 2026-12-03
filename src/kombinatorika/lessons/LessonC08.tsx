import { KomplemenExercise } from '../components/KomplemenExercise.js'
import { lessonC08 } from '../content/c08-komplemen.js'
import { lessonC08En } from '../content/en/c08-komplemen.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC08({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC08En : lessonC08
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <KomplemenExercise
        id="c08-komplemen"
        title={k.judulLatihan}
        description={k.description}
        kriteriaUtama={k.kriteriaUtama}
        banyakLemparanMaks={k.banyakLemparanMaks}
        predPrompt={k.predPrompt}
        predOpsi={k.predOpsi}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
