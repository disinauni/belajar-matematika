import { LedakanExercise } from '../components/LedakanExercise.js'
import { lessonC31 } from '../content/c31-ledakan.js'
import { lessonC31En } from '../content/en/c31-ledakan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC31({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC31En : lessonC31
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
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
      />
    </div>
  )
}
