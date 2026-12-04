import { EmpatKasusExercise } from '../components/EmpatKasusExercise.js'
import { lessonC26 } from '../content/c26-empat-kasus.js'
import { lessonC26En } from '../content/en/c26-empat-kasus.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC26({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC26En : lessonC26
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <EmpatKasusExercise
        id="c26-empat-kasus"
        title={k.judulLatihan}
        description={k.description}
        situasiStruk={k.situasiStruk}
        langkahStruk={k.langkahStruk}
        kunciStruk={k.kunciStruk}
        tripel={k.tripel}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
