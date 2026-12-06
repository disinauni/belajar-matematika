import { RuangCariExercise } from '../components/RuangCariExercise.js'
import { lessonC32 } from '../content/c32-ruang-cari.js'
import { lessonC32En } from '../content/en/c32-ruang-cari.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC32({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC32En : lessonC32
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        <p className="leading-relaxed text-slate-700 dark:text-slate-300">{k.pengait}</p>
      </div>

      <RuangCariExercise
        id="c32-ruang-cari"
        title={k.judulLatihan}
        description={k.description}
        butirEst={k.butirEst}
        predDari={k.predDari}
        predKe={k.predKe}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
        peraga={k.peraga}
        sesudahPeraga={k.sesudahPeraga}
      />
    </div>
  )
}
