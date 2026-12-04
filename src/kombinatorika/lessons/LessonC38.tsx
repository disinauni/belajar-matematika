import { HimpunanBagianExercise } from '../components/HimpunanBagianExercise.js'
import { lessonC38 } from '../content/c38-himpunan-bagian.js'
import { lessonC38En } from '../content/en/c38-himpunan-bagian.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC38({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC38En : lessonC38
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <HimpunanBagianExercise
        id="c38-himpunan-bagian"
        title={k.judulLatihan}
        description={k.description}
        potongan={k.potongan}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        umpanBalikNum={k.umpanBalikNum}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
