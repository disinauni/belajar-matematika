import { SimetriExercise } from '../components/SimetriExercise.js'
import { lessonC15 } from '../content/c15-simetri.js'
import { lessonC15En } from '../content/en/c15-simetri.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC15({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC15En : lessonC15
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <SimetriExercise
        id="c15-simetri"
        title={k.judulLatihan}
        description={k.description}
        namaPeraga={k.namaPeraga}
        kPeragaAwal={k.kPeragaAwal}
        tripel={k.tripel}
        cocokSeed={k.cocokSeed}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
