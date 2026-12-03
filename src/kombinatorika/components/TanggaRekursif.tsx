import { useState } from 'react'
import { KatexExpr } from './KatexExpr.js'

const PEMECAHAN = [
  { label: '5!', expr: '5! = 5 \\times 4!' },
  { label: '4!', expr: '4! = 4 \\times 3!' },
  { label: '3!', expr: '3! = 3 \\times 2!' },
  { label: '2!', expr: '2! = 2 \\times 1!' },
  { label: '1!', expr: '1! = 1 \\times 0!' },
] as const

/**
 * Peraga kom.C12 -- "tangga rekursif yang turun dari 5! ke 0! dengan
 * pembagian tertulis di tiap anak tangga, dan anak tangga terakhir kosong
 * menunggu diisi siswa sebelum sistem mengisinya" (verbatim korpus).
 * Tampilan SIMBOLIK STATIS per anak tangga (bukan kaskade-numerik-ke-atas
 * setelah 0! direveal) -- selaras presedan PenempatanBerurutan.tsx (peraga
 * kom.C11, nol retroactive-recompute).
 *
 * Nol parameter n -- 5->0 literal dari korpus (bukan YAGNI-deferred seperti
 * peraga C11's n=4 yang memang pilihan penulis). Nama komponen mengenang
 * istilah korpus ("tangga rekursif", dipakai ulang di C20 & C29 menurut
 * korpus) tanpa memaksakan generalisasi perilaku sekarang -- presedan
 * PenempatanBerurutan.tsx, sibling langsung di lesson yang sama.
 *
 * Ungated, murni eksploratif -- tebakan siswa di anak tangga terakhir TAK
 * dinilai (bukan instrumen formal, cuma keterlibatan sebelum reveal).
 */
export interface TanggaRekursifProps {
  readonly lang?: 'id' | 'en'
}

export function TanggaRekursif({ lang = 'id' }: TanggaRekursifProps) {
  const [tebakan, setTebakan] = useState('')
  const [direveal, setDireveal] = useState(false)

  return (
    <div data-tangga-direveal={direveal}>
      <div className="flex flex-col gap-2">
        {PEMECAHAN.map((p) => (
          <div
            key={p.label}
            data-anak-tangga={p.label}
            className="rounded border border-slate-200 bg-white px-3 py-2 text-center dark:border-slate-700 dark:bg-slate-800"
          >
            <KatexExpr expr={p.expr} />
          </div>
        ))}

        <div
          data-anak-tangga="0!"
          className={
            direveal
              ? 'rounded border border-emerald-300 bg-emerald-50 px-3 py-2 text-center dark:border-emerald-800 dark:bg-emerald-900/20'
              : 'rounded border border-dashed border-slate-300 bg-white px-3 py-2 text-center dark:border-slate-600 dark:bg-slate-800'
          }
        >
          {direveal ? (
            <KatexExpr expr="0! = 1" />
          ) : (
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm text-slate-600 dark:text-slate-300">0! = </span>
              <input
                type="text"
                value={tebakan}
                onChange={(e) => setTebakan(e.target.value)}
                placeholder={lang === 'id' ? 'tebakanmu' : 'your guess'}
                aria-label={lang === 'id' ? 'Tebakanmu untuk 0!' : 'Your guess for 0!'}
                className="w-24 rounded border border-slate-300 px-2 py-1 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
              />
            </div>
          )}
        </div>
      </div>

      {!direveal && (
        <button
          type="button"
          onClick={() => setDireveal(true)}
          className="mt-3 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          {lang === 'id' ? 'Lihat Jawaban' : 'Show Answer'}
        </button>
      )}
    </div>
  )
}
