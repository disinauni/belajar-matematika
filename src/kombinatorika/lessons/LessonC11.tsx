import { PermutasiExercise } from '../components/PermutasiExercise.js'
import { lessonC11 } from '../content/c11-permutasi.js'
import { lessonC11En } from '../content/en/c11-permutasi.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC11({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC11En : lessonC11
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
      </div>

      <PermutasiExercise
        id="c11-permutasi"
        title={k.judulLatihan}
        description={k.description}
        strukN={k.strukN}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        dragN={k.dragN}
        explanation={k.explanation}
        lang={lang}
        peraga={k.peraga}
        sesudahPeraga={k.sesudahPeraga}
      />
    </div>
  )
}
