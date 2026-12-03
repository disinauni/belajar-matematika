import { PohonPemilihanExercise } from '../components/PohonPemilihanExercise.js'
import { lessonC02 } from '../content/c02-pohon-pemilihan.js'
import { lessonC02En } from '../content/en/c02-pohon-pemilihan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC02({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC02En : lessonC02
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <PohonPemilihanExercise
        id="c02-pohon-pemilihan"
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
