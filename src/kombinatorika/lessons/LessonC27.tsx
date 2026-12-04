import { MelingkarExercise } from '../components/MelingkarExercise.js'
import { lessonC27 } from '../content/c27-melingkar.js'
import { lessonC27En } from '../content/en/c27-melingkar.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC27({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC27En : lessonC27
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <MelingkarExercise
        id="c27-melingkar"
        title={k.judulLatihan}
        description={k.description}
        nama={k.nama}
        pasangan={k.pasangan}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
