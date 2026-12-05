import { DaftarKombinasiExercise } from '../components/DaftarKombinasiExercise.js'
import { lessonC01 } from '../content/c01-kemeja-celana.js'
import { lessonC01En } from '../content/en/c01-kemeja-celana.js'
import type { Lang } from '../lib/bahasa.js'
import { Celana, Kemeja, Pakaian } from '../components/GambarPakaian.js'

export function LessonC01({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC01En : lessonC01
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <DaftarKombinasiExercise
        id="c01-kemeja-celana"
        title={k.judulLatihan}
        description={k.description}
        kategori={k.kategori}
        hints={k.hints}
        explanation={k.explanation}
        lang={lang}
        peraga={{
          label: k.peraga.label,
          pemicu: k.peraga.pemicu,
          opsiTebakan: [3, 4, 5, 6, 8, 9],
          gambarOpsi: (ki, oi) => (ki === 0 ? <Kemeja kemeja={oi} /> : <Celana celana={oi} />),
          gambarEntri: (kb) => <Pakaian kemeja={kb[0] ?? 0} celana={kb[1] ?? 0} className="h-14 w-12" />,
          gambarPilihan: (kb) => <Pakaian kemeja={kb[0] ?? 0} celana={kb[1] ?? 0} className="h-16 w-14" />,
        }}
      />
    </div>
  )
}
