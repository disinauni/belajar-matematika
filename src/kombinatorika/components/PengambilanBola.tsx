import { useMemo, useState } from 'react'
import { bangunPohonDenganPengembalian, bangunPohonTanpaPengembalian } from '../lib/pengambilan.js'
import type { Pengambilan } from '../lib/pengambilan.js'
import { PohonStatis } from './PohonStatis.js'

/**
 * Peraga pengambilan kom.C06: "dua kotak" ditafsirkan sebagai DUA MOMEN
 * dari SATU himpunan bola yang sama (pool sebelum pengambilan-1, pool
 * sebelum pengambilan-2) -- bukan dua widget kotak independen. Ini
 * menguatkan miskonsepsi #1 ("periksa dari himpunan MANA") secara
 * struktural: Kotak 2 menyusut PERSIS kalau saklar "Jangan Kembalikan"
 * aktif. Tafsiran ini spesifik untuk pengambilan.k === 2, tidak
 * digeneralisasi -- lihat README batasan.
 */
export interface PengambilanBolaProps {
  readonly pengambilan: Pengambilan
  readonly lang?: 'id' | 'en'
}

export function PengambilanBola({ pengambilan, lang = 'id' }: PengambilanBolaProps) {
  const [kembalikan, setKembalikan] = useState(true)

  const pohon = useMemo(
    () => (kembalikan ? bangunPohonDenganPengembalian(pengambilan) : bangunPohonTanpaPengembalian(pengambilan)),
    [pengambilan, kembalikan],
  )

  const bolaKotak1 = Array.from({ length: pengambilan.n }, (_, i) => i + 1)
  const bolaKotak2 = kembalikan ? bolaKotak1 : bolaKotak1.slice(1)

  return (
    <div data-kembalikan={kembalikan ? 'ya' : 'tidak'}>
      <div className="mb-3 grid gap-3 sm:grid-cols-2">
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Kotak sebelum pengambilan ke-1' : 'Box before draw 1'}
          </div>
          <div className="flex flex-wrap gap-1 rounded border border-slate-200 p-2 dark:border-slate-700">
            {bolaKotak1.map((i) => (
              <span
                key={i}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-800 dark:bg-blue-900/40 dark:text-blue-200"
              >
                {i}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Kotak sebelum pengambilan ke-2' : 'Box before draw 2'}
          </div>
          <div className="flex flex-wrap gap-1 rounded border border-slate-200 p-2 dark:border-slate-700">
            {bolaKotak2.map((i) => (
              <span
                key={i}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-800 dark:bg-blue-900/40 dark:text-blue-200"
              >
                {i}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-3 flex gap-2">
        {([true, false] as const).map((val) => (
          <button
            key={String(val)}
            type="button"
            onClick={() => setKembalikan(val)}
            className={
              kembalikan === val
                ? 'rounded border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white'
                : 'rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }
          >
            {val
              ? lang === 'id'
                ? 'Kembalikan'
                : 'Return'
              : lang === 'id'
                ? 'Jangan Kembalikan'
                : "Don't Return"}
          </button>
        ))}
      </div>

      <PohonStatis
        pohon={pohon}
        judul={
          kembalikan
            ? lang === 'id'
              ? 'Pohon (dengan pengembalian)'
              : 'Tree (with replacement)'
            : lang === 'id'
              ? 'Pohon (tanpa pengembalian)'
              : 'Tree (without replacement)'
        }
        testId="pengambilan"
        lang={lang}
      />
    </div>
  )
}
