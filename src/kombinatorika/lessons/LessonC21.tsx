import { DuaBuktiExercise } from '../components/DuaBuktiExercise.js'
import { lessonC21 } from '../content/c21-dua-bukti.js'
import { lessonC21En } from '../content/en/c21-dua-bukti.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC21({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC21En : lessonC21
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <DuaBuktiExercise
        id="c21-dua-bukti"
        title={k.judulLatihan}
        description={k.description}
        potonganKombinatorial={k.potonganKombinatorial}
        potonganAljabar={k.potonganAljabar}
        penandaKombinatorial={k.penandaKombinatorial}
        penandaAljabar={k.penandaAljabar}
        symPrompt={k.symPrompt}
        periksaSym={k.periksaSym}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
