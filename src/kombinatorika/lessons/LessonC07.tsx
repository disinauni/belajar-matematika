import { PembatasanExercise } from '../components/PembatasanExercise.js'
import { lessonC07 } from '../content/c07-pembatasan.js'
import { lessonC07En } from '../content/en/c07-pembatasan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC07({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC07En : lessonC07
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
      </div>

      <PembatasanExercise
        id="c07-pembatasan"
        title={k.judulLatihan}
        description={k.description}
        pembatasan={k.pembatasan}
        strukSeed={k.strukSeed}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        manipUrutanKursi={k.manipUrutanKursi}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{ ...k.peraga, opsiTebakan: [3, 4, 5, 6] }}
        sesudahPeraga={k.sesudahPeraga}
      />
    </div>
  )
}
