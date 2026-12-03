import { PermutasiIdentikExercise } from '../components/PermutasiIdentikExercise.js'
import { lessonC16 } from '../content/c16-objek-identik.js'
import { lessonC16En } from '../content/en/c16-objek-identik.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC16({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC16En : lessonC16
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <PermutasiIdentikExercise
        id="c16-objek-identik"
        title={k.judulLatihan}
        description={k.description}
        pilihanKata={k.pilihanKata}
        kataStruk={k.kataStruk}
        bankStruk={k.bankStruk}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        manipKataAwal={k.manipKataAwal}
        manipTarget={k.manipTarget}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
