import { OrdeBesaranExercise } from '../components/OrdeBesaranExercise.js'
import { lessonC37 } from '../content/c37-orde-besaran.js'
import { lessonC37En } from '../content/en/c37-orde-besaran.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC37({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC37En : lessonC37
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <OrdeBesaranExercise
        id="c37-orde-besaran"
        title={k.judulLatihan}
        description={k.description}
        butirEst={k.butirEst}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
