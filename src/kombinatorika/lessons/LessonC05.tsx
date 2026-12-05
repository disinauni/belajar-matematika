import { StrukturSoalExercise } from '../components/StrukturSoalExercise.js'
import { lessonC05 } from '../content/c05-struktur-soal.js'
import { lessonC05En } from '../content/en/c05-struktur-soal.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC05({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC05En : lessonC05
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <StrukturSoalExercise
        id="c05-struktur-soal"
        title={k.judulLatihan}
        description={k.description}
        situasi={k.situasi}
        pg1Prompt={k.pg1Prompt}
        pg1Opsi={k.pg1Opsi}
        pg2Prompt={k.pg2Prompt}
        pg2Opsi={k.pg2Opsi}
        refleksiPrompt={k.refleksiPrompt}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{ ...k.peraga, opsiTebakan: [2, 4, 7, 12] }}
      />
    </div>
  )
}
