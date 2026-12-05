import { PengambilanExercise } from '../components/PengambilanExercise.js'
import { lessonC06 } from '../content/c06-pengambilan.js'
import { lessonC06En } from '../content/en/c06-pengambilan.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC06({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC06En : lessonC06
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <PengambilanExercise
        id="c06-pengambilan"
        title={k.judulLatihan}
        description={k.description}
        pengambilanUtama={k.pengambilanUtama}
        numPrompt={k.numPrompt}
        numTarget={k.numTarget}
        pgPrompt={k.pgPrompt}
        pgOpsi={k.pgOpsi}
        kesetaraanK={k.kesetaraanK}
        kesetaraanBatasN={k.kesetaraanBatasN}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{ ...k.peraga, opsiTebakan: [6, 8, 12, 16] }}
      />
    </div>
  )
}
