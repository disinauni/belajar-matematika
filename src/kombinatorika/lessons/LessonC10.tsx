import { UrutanExercise } from '../components/UrutanExercise.js'
import { lessonC10 } from '../content/c10-urutan.js'
import { lessonC10En } from '../content/en/c10-urutan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC10({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC10En : lessonC10
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <UrutanExercise
        id="c10-urutan"
        title={k.judulLatihan}
        description={k.description}
        cocokPasangan={k.cocokPasangan}
        pg1Prompt={k.pg1Prompt}
        pg1Opsi={k.pg1Opsi}
        pg2Prompt={k.pg2Prompt}
        pg2Opsi={k.pg2Opsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
