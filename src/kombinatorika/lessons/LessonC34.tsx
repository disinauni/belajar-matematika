import { RasioExercise } from '../components/RasioExercise.js'
import { lessonC34 } from '../content/c34-rasio.js'
import { lessonC34En } from '../content/en/c34-rasio.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC34({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC34En : lessonC34
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <RasioExercise
        id="c34-rasio"
        title={k.judulLatihan}
        description={k.description}
        syaratStruk={k.syaratStruk}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
