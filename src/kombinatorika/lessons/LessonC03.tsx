import { AturanPerkalianExercise } from '../components/AturanPerkalianExercise.js'
import { lessonC03 } from '../content/c03-aturan-perkalian.js'
import { lessonC03En } from '../content/en/c03-aturan-perkalian.js'
import type { Lang } from '../lib/bahasa.js'
import { Kemeja, Pakaian } from '../components/GambarPakaian.js'

export function LessonC03({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC03En : lessonC03
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <AturanPerkalianExercise
        id="c03-aturan-perkalian"
        title={k.judulLatihan}
        description={k.description}
        kategoriAwal={k.kategoriAwal}
        kategoriTambahan={k.kategoriTambahan}
        predPrompt={k.predPrompt}
        strukScenario={k.strukScenario}
        strukLangkah={k.strukLangkah}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{
          label: k.peraga.label,
          gambarSimpul: (a) =>
            a.length === 1 ? <Kemeja kemeja={a[0] ?? 0} className="h-6 w-8" /> : <Pakaian kemeja={a[0] ?? 0} celana={a[1] ?? 0} className="h-10 w-9" />,
        }}
      />
    </div>
  )
}
