import { DuaCaraExercise } from '../components/DuaCaraExercise.js'
import { lessonC17 } from '../content/c17-dua-cara.js'
import { lessonC17En } from '../content/en/c17-dua-cara.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC17({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC17En : lessonC17
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <DuaCaraExercise
        id="c17-dua-cara"
        title={k.judulLatihan}
        description={k.description}
        nama={k.nama}
        k={k.k}
        perbandingan={k.perbandingan}
        opsiHimpunan={k.opsiHimpunan}
        opsiCara={k.opsiCara}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
