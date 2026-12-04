import { KunciIdentitasExercise } from '../components/KunciIdentitasExercise.js'
import { lessonC35 } from '../content/c35-objek-sama.js'
import { lessonC35En } from '../content/en/c35-objek-sama.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC35({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC35En : lessonC35
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <KunciIdentitasExercise
        id="c35-objek-sama"
        title={k.judulLatihan}
        description={k.description}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
