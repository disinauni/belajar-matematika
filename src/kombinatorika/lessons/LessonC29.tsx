import { TanggaExercise } from '../components/TanggaExercise.js'
import { lessonC29 } from '../content/c29-tangga.js'
import { lessonC29En } from '../content/en/c29-tangga.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC29({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC29En : lessonC29
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <TanggaExercise
        id="c29-tangga"
        title={k.judulLatihan}
        description={k.description}
        predPrompt={k.predPrompt}
        umpanBalikPred={k.umpanBalikPred}
        potongan={k.potongan}
        symPrompt={k.symPrompt}
        periksaSym={k.periksaSym}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
