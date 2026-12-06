import { LedakanExercise } from '../components/LedakanExercise.js'
import { lessonC31 } from '../content/c31-ledakan.js'
import { lessonC31En } from '../content/en/c31-ledakan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC31({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC31En : lessonC31
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
      </div>

      <LedakanExercise
        id="c31-ledakan"
        title={k.judulLatihan}
        description={k.description}
        butirPred={k.butirPred}
        butirEst={k.butirEst}
        tripel={k.tripel}
        explanation={k.explanation}
        lang={lang}
        peraga={k.peraga}
        sesudahPeraga={k.sesudahPeraga}
      />
    </div>
  )
}
