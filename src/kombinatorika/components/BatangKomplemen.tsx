import { useMemo, useState } from 'react'
import { hitungMemenuhi, hitungSemesta, hitungTidakMemenuhi } from '../lib/komplemen.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Peraga kom.C08 -- "batang tunggal mewakili semesta yang terbelah dua
 * secara hidup saat syaratnya diubah". Flexbox div, BUKAN SVG (beda dari
 * VennDiagram.tsx C04 yang pakai SVG KARENA lingkaran butuh geometri
 * kurva) -- batang dua-segmen adalah kasus native flexbox, SVG di sini
 * kerumitan tak perlu.
 *
 * DIGERBANG di belakang PRED oleh pemanggil (KomplemenExercise.tsx) --
 * PERTAMA KALI dalam rantai lesson ini peraga TIDAK ungated-pertama
 * seperti C01-C07 (yang peraganya netral/eksploratif). Di sini peraga
 * ADALAH jawaban pertanyaan PRED -- kalau ungated, PRED jadi tak bisa
 * "dijawab sebelum mesin menghitung". Deviasi ini SENGAJA -- jangan
 * "diperbaiki" balik ke pola ungated-pertama.
 */
export interface BatangKomplemenProps {
  readonly sisiDadu: number
  readonly banyakSisiDicari: number
  readonly banyakLemparanAwal?: number
  readonly banyakLemparanMaks?: number
  readonly lang?: 'id' | 'en'
}

export function BatangKomplemen({
  sisiDadu,
  banyakSisiDicari,
  banyakLemparanAwal = 4,
  banyakLemparanMaks = 10,
  lang = 'id',
}: BatangKomplemenProps) {
  const [banyakLemparan, setBanyakLemparan] = useState(banyakLemparanAwal)

  const ubahLemparan = (nilai: string) => {
    const n = Number.parseInt(nilai, 10)
    if (Number.isNaN(n)) return
    setBanyakLemparan(Math.min(Math.max(n, 1), banyakLemparanMaks))
  }

  const { semesta, tidakMemenuhi, memenuhi } = useMemo(() => {
    const kriteria = { sisiDadu, banyakLemparan, banyakSisiDicari }
    return {
      semesta: hitungSemesta(kriteria),
      tidakMemenuhi: hitungTidakMemenuhi(kriteria),
      memenuhi: hitungMemenuhi(kriteria),
    }
  }, [sisiDadu, banyakLemparan, banyakSisiDicari])

  const persenTidakMemenuhi = (tidakMemenuhi / semesta) * 100
  const persenMemenuhi = (memenuhi / semesta) * 100

  return (
    <div data-batang-lemparan={banyakLemparan}>
      <div className="mb-2 flex items-center gap-2">
        <label className="text-sm text-slate-700 dark:text-slate-300">
          {lang === 'id' ? 'Banyak lemparan: ' : 'Number of rolls: '}
          <input
            type="number"
            min={1}
            max={banyakLemparanMaks}
            value={banyakLemparan}
            onChange={(e) => ubahLemparan(e.target.value)}
            className="w-16 rounded border border-slate-300 px-2 py-1 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          />
        </label>
      </div>

      <div className="flex h-10 w-full overflow-hidden rounded border border-slate-200 dark:border-slate-700">
        <div
          data-segmen="memenuhi"
          style={{ flexBasis: `${persenMemenuhi}%` }}
          className="flex items-center justify-center bg-blue-500/40 text-sm font-semibold text-blue-900 dark:bg-blue-500/30 dark:text-blue-100"
        >
          {memenuhi}
        </div>
        <div
          data-segmen="tidak-memenuhi"
          style={{ flexBasis: `${persenTidakMemenuhi}%` }}
          className="flex items-center justify-center bg-emerald-500/40 text-sm font-semibold text-emerald-900 dark:bg-emerald-500/30 dark:text-emerald-100"
        >
          {tidakMemenuhi}
        </div>
      </div>

      <div className="mt-1 flex justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>{lang === 'id' ? 'Memenuhi (paling sedikit satu)' : 'Satisfies (at least one)'}</span>
        <span>{lang === 'id' ? 'Tidak memenuhi (tidak ada satupun)' : "Doesn't satisfy (none at all)"}</span>
      </div>

      <div className="mt-3 rounded border border-slate-200 p-3 text-center dark:border-slate-700">
        <KatexExpr display expr={`${semesta} - ${tidakMemenuhi} = ${memenuhi}`} />
      </div>
      <div className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'semesta − tidak memenuhi = memenuhi' : 'universe − does not satisfy = satisfies'}
      </div>
    </div>
  )
}
