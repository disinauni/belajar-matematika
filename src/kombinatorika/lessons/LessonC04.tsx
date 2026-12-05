import { AturanPenjumlahanExercise } from '../components/AturanPenjumlahanExercise.js'
import { lessonC04 } from '../content/c04-aturan-penjumlahan.js'
import { lessonC04En } from '../content/en/c04-aturan-penjumlahan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC04({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC04En : lessonC04
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <AturanPenjumlahanExercise
        id="c04-aturan-penjumlahan"
        title={k.judulLatihan}
        description={k.description}
        himpunanLepas={k.himpunanLepas}
        himpunanBeririsan={k.himpunanBeririsan}
        sortirScenario={k.sortirScenario}
        numPrompt={k.numPrompt}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{ ...k.peraga, opsiTebakan: [6, 8, 9, 10, 12] }}
      />
    </div>
  )
}
