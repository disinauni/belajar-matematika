import { BijeksiExercise } from '../components/BijeksiExercise.js'
import { lessonC18 } from '../content/c18-bijeksi.js'
import { lessonC18En } from '../content/en/c18-bijeksi.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC18({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC18En : lessonC18
  return (
    <div className="not-prose" data-lesson-island>

      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <BijeksiExercise
        id="c18-bijeksi"
        title={k.judulLatihan}
        description={k.description}
        nama={k.nama}
        k={k.k}
        aturan={k.aturan}
        potongan={k.potongan}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
