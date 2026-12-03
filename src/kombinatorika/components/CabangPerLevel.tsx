import type { Kategori } from '../lib/types.js'

/**
 * "Jumlah cabang per level ditampilkan sebagai angka" (kom.C03) -- berdiri
 * sendiri, TIDAK menyentuh PohonDiskret.tsx (nol risiko regresi ke C01/C02).
 * Baca kategori.options.length langsung, bukan traversal pohon -- sah HANYA
 * karena skenario C03 selalu lengkap (bukan parsial seperti C02).
 */
export interface CabangPerLevelProps {
  readonly kategori: readonly Kategori[]
  readonly lang?: 'id' | 'en'
}

export function CabangPerLevel({ kategori, lang = 'id' }: CabangPerLevelProps) {
  return (
    <div
      data-cabang-per-level
      className="flex flex-wrap items-center gap-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400"
    >
      {kategori.map((kat, i) => (
        <span key={kat.label} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden="true">&rarr;</span>}
          <span>
            {kat.label}: {kat.options.length} {lang === 'id' ? 'cabang' : 'branches'}
          </span>
        </span>
      ))}
    </div>
  )
}
