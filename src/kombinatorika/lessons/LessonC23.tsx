import { InklusiEksklusiExercise } from '../components/InklusiEksklusiExercise.js'
import { lessonC23 } from '../content/c23-inklusi-eksklusi.js'
import { lessonC23En } from '../content/en/c23-inklusi-eksklusi.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC23({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC23En : lessonC23
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <InklusiEksklusiExercise
        id="c23-inklusi-eksklusi"
        title={k.judulLatihan}
        description={k.description}
        nama={k.nama}
        wilayah={k.wilayah}
        symPrompt={k.symPrompt}
        periksaSym={k.periksaSym}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        targetManip={k.targetManip}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
