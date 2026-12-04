import { PascalExercise } from '../components/PascalExercise.js'
import { lessonC20 } from '../content/c20-pascal.js'
import { lessonC20En } from '../content/en/c20-pascal.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC20({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC20En : lessonC20
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <PascalExercise
        id="c20-pascal"
        title={k.judulLatihan}
        description={k.description}
        nama={k.nama}
        potongan={k.potongan}
        kriteria={k.kriteria}
        numPrompt={k.numPrompt}
        numN={k.numN}
        numK={k.numK}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
