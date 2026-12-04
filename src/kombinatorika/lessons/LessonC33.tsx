import { DuaRuangExercise } from '../components/DuaRuangExercise.js'
import { lessonC33 } from '../content/c33-berpeluang-sama.js'
import { lessonC33En } from '../content/en/c33-berpeluang-sama.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC33({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC33En : lessonC33
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <DuaRuangExercise
        id="c33-berpeluang-sama"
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
