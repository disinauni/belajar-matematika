import { DefinisiRekursifExercise } from '../components/DefinisiRekursifExercise.js'
import { lessonC12 } from '../content/c12-definisi-rekursif.js'
import { lessonC12En } from '../content/en/c12-definisi-rekursif.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC12({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC12En : lessonC12
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <DefinisiRekursifExercise
        id="c12-definisi-rekursif"
        title={k.judulLatihan}
        description={k.description}
        strukSeed={k.strukSeed}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
