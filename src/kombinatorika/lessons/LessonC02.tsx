import { PohonPemilihanExercise } from '../components/PohonPemilihanExercise.js'
import { lessonC02 } from '../content/c02-pohon-pemilihan.js'
import { lessonC02En } from '../content/en/c02-pohon-pemilihan.js'
import type { Lang } from '../lib/bahasa.js'
import { Celana, Kemeja, Pakaian } from '../components/GambarPakaian.js'

export function LessonC02({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC02En : lessonC02
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <PohonPemilihanExercise
        id="c02-pohon-pemilihan"
        title={k.judulLatihan}
        description={k.description}
        kategori={k.kategori}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{
          label: k.peraga.label,
          pemicu: k.peraga.pemicu,
          opsiTebakan: [5, 6, 8, 11, 12],
          gambarOpsi: (ki, oi) => (ki === 0 ? <Kemeja kemeja={oi} /> : <Celana celana={oi} />),
          gambarPilihan: (kb) => <Pakaian kemeja={kb[0] ?? 0} celana={kb[1] ?? 0} className="h-16 w-14" />,
          gambarSimpul: (a) =>
            a.length === 1 ? <Kemeja kemeja={a[0] ?? 0} className="h-6 w-8" /> : <Pakaian kemeja={a[0] ?? 0} celana={a[1] ?? 0} className="h-10 w-9" />,
        }}
      />
    </div>
  )
}
