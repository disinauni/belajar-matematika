import { SarangMerpatiExercise } from '../components/SarangMerpatiExercise.js'
import { lessonC24 } from '../content/c24-sarang-merpati.js'
import { lessonC24En } from '../content/en/c24-sarang-merpati.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC24({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC24En : lessonC24
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
      </div>

      <SarangMerpatiExercise
        id="c24-sarang-merpati"
        title={k.judulLatihan}
        description={k.description}
        potongan={k.potongan}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
        peraga={k.peraga}
        sesudahPeraga={k.sesudahPeraga}
      />
    </div>
  )
}
