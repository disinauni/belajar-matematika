import { useMemo, useState } from 'react'
import { bangunPohonBerkasus, bangunPohonBerurutan, periksaStrukPercabangan } from '../lib/percabangan.js'
import type { SituasiPercabangan } from '../lib/percabangan.js'
import { PohonStatis } from './PohonStatis.js'

/**
 * Instrumen STRUK kom.C05: menilai STRUKTUR, bukan bilangan. Kedua pohon
 * (berurutan & berkasus) ditampilkan BERSAMAAN dari awal, tidak digerbang
 * -- "yang benar bukan yang angkanya lebih besar" hanya bermakna kalau
 * siswa sudah melihat kedua angka. Pilihan struktural 2-opsi (bukan UI
 * konstruksi pohon dari nol) -- "murah", sama presedan STRUK C03 (susun
 * urutan) / C04 (sortir bin) yang juga bukan drag-and-drop bebas.
 */
export interface PilihanStrukturExerciseProps {
  readonly situasi: SituasiPercabangan
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function PilihanStrukturExercise({ situasi, onBenar, lang = 'id' }: PilihanStrukturExerciseProps) {
  const pohonBerurutan = useMemo(() => bangunPohonBerurutan(situasi), [situasi])
  const pohonBerkasus = useMemo(() => bangunPohonBerkasus(situasi), [situasi])

  const [pilihan, setPilihan] = useState<'berurutan' | 'berkasus' | null>(null)
  const [benar, setBenar] = useState(false)
  const [attempts, setAttempts] = useState(0)

  const periksa = () => {
    if (pilihan === null) return
    setAttempts((prev) => prev + 1)
    if (periksaStrukPercabangan(pilihan, situasi)) {
      setBenar(true)
      onBenar?.()
    }
  }

  return (
    <div data-struk-status={benar ? 'benar' : 'belum'}>
      <div className="grid gap-3 sm:grid-cols-2">
        <PohonStatis
          pohon={pohonBerurutan}
          judul={lang === 'id' ? 'Tafsiran Berurutan (kali)' : 'Sequential Reading (multiply)'}
          testId="berurutan"
          lang={lang}
        />
        <PohonStatis
          pohon={pohonBerkasus}
          judul={lang === 'id' ? 'Tafsiran Berkasus (tambah)' : 'Case-based Reading (add)'}
          testId="berkasus"
          lang={lang}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(['berurutan', 'berkasus'] as const).map((opsi) => (
          <button
            key={opsi}
            type="button"
            data-pilihan-struk={opsi}
            disabled={benar}
            onClick={() => setPilihan(opsi)}
            className={
              opsi === pilihan
                ? 'rounded border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white'
                : 'rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }
          >
            {opsi === 'berurutan' ? (lang === 'id' ? 'Berurutan' : 'Sequential') : lang === 'id' ? 'Berkasus' : 'Case-based'}
          </button>
        ))}
        {!benar && (
          <button
            type="button"
            onClick={periksa}
            disabled={pilihan === null}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {lang === 'id' ? 'Periksa' : 'Check'}
          </button>
        )}
      </div>

      {attempts > 0 && (
        <div
          role={benar ? 'status' : 'alert'}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {benar
            ? lang === 'id'
              ? 'Tepat.'
              : 'Correct.'
            : lang === 'id'
              ? 'Belum tepat, coba lagi.'
              : 'Not quite, try again.'}{' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}
    </div>
  )
}
