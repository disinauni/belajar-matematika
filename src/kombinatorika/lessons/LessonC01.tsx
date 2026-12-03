import { DaftarKombinasiExercise } from '../components/DaftarKombinasiExercise.js'
import { lessonC01 } from '../content/c01-kemeja-celana.js'
import { lessonC01En } from '../content/en/c01-kemeja-celana.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC01({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC01En : lessonC01
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <DaftarKombinasiExercise
        id="c01-kemeja-celana"
        title={k.judulLatihan}
        description={k.description}
        kategori={k.kategori}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
