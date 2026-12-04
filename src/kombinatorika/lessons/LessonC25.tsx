import { BintangSekatExercise } from '../components/BintangSekatExercise.js'
import { lessonC25 } from '../content/c25-bintang-sekat.js'
import { lessonC25En } from '../content/en/c25-bintang-sekat.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC25({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC25En : lessonC25
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <BintangSekatExercise
        id="c25-bintang-sekat"
        title={k.judulLatihan}
        description={k.description}
        anak={k.anak}
        pembagianAwal={k.pembagianAwal}
        potongan={k.potongan}
        symPrompt={k.symPrompt}
        periksaSym={k.periksaSym}
        anakManip={k.anakManip}
        kManip={k.kManip}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
