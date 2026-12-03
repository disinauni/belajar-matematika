import { KombinasiExercise } from '../components/KombinasiExercise.js'
import { lessonC14 } from '../content/c14-kombinasi.js'
import { lessonC14En } from '../content/en/c14-kombinasi.js'
import type { Lang } from '../lib/bahasa.js'

export function LessonC14({ lang = 'id' }: { readonly lang?: Lang }) {
  const k = lang === 'en' ? lessonC14En : lessonC14
  return (
    <div className="not-prose" data-lesson-island>
      <div className="space-y-4">
        {k.pembuka.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>

      <KombinasiExercise
        id="c14-kombinasi"
        title={k.judulLatihan}
        description={k.description}
        namaPeraga={k.namaPeraga}
        kPeraga={k.kPeraga}
        jumlahSusunanPeraga={k.jumlahSusunanPeraga}
        ukuranKelompokPeraga={k.ukuranKelompokPeraga}
        dragMinimalPasangan={k.dragMinimalPasangan}
        potonganArgumen={k.potonganArgumen}
        strukSeed={k.strukSeed}
        manipTarget={k.manipTarget}
        bebasPrompt={k.bebasPrompt}
        explanation={k.explanation}
        lang={lang}
      />
    </div>
  )
}
