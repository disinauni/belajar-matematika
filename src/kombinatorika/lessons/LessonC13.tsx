import { PermutasiRExercise } from '../components/PermutasiRExercise.js'
import { lessonC13 } from '../content/c13-permutasi-r.js'
import { lessonC13En } from '../content/en/c13-permutasi-r.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC13({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC13En : lessonC13
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <PermutasiRExercise
        id="c13-permutasi-r"
        title={k.judulLatihan}
        description={k.description}
        namaPeraga={k.namaPeraga}
        rPeragaAwal={k.rPeragaAwal}
        strukN={k.strukN}
        strukR={k.strukR}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
