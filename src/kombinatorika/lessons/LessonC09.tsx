import { IdentitasExercise } from '../components/IdentitasExercise.js'
import { lessonC09 } from '../content/c09-identitas.js'
import { lessonC09En } from '../content/en/c09-identitas.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC09({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC09En : lessonC09
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <IdentitasExercise
        id="c09-identitas"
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
