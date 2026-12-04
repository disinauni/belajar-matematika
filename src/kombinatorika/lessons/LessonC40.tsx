import { SatuBilanganExercise } from '../components/SatuBilanganExercise.js'
import { lessonC40 } from '../content/c40-satu-bilangan.js'
import { lessonC40En } from '../content/en/c40-satu-bilangan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC40({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC40En : lessonC40
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <SatuBilanganExercise
        id="c40-satu-bilangan"
        title={k.judulLatihan}
        description={k.description}
        tripel={k.tripel}
        targetManip={k.targetManip}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
