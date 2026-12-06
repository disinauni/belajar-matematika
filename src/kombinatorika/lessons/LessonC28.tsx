import { StrategiExercise } from '../components/StrategiExercise.js'
import { lessonC28 } from '../content/c28-strategi.js'
import { lessonC28En } from '../content/en/c28-strategi.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC28({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC28En : lessonC28
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
      </div>

      <StrategiExercise
        id="c28-strategi"
        title={k.judulLatihan}
        description={k.description}
        papan={k.papan}
        potongan={k.potongan}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        predPrompt={k.predPrompt}
        predJalur={k.predJalur}
        explanation={k.explanation}
        lang={lang}
        peraga={k.peraga}
        sesudahPeraga={k.sesudahPeraga}
      />
    </div>
  )
}
