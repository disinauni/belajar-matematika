import { CacahBerlebihExercise } from '../components/CacahBerlebihExercise.js'
import { lessonC19 } from '../content/c19-cacah-berlebih.js'
import { lessonC19En } from '../content/en/c19-cacah-berlebih.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC19({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC19En : lessonC19
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <CacahBerlebihExercise
        id="c19-cacah-berlebih"
        title={k.judulLatihan}
        description={k.description}
        soal={k.soal}
        nama={k.nama}
        cara={k.cara}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
