import { useMemo, useState } from 'react'
import { bangunPohonUrutan, hitungSimpulTerlarang } from '../lib/pembatasan.js'
import type { Pembatasan } from '../lib/pembatasan.js'
import { PohonStatis } from './PohonStatis.js'

/**
 * Peraga kom.C07: toggle urutan pengisian kursi -- "seragam" (kursi
 * terlarang diisi PERTAMA) vs "tidak seragam" (diisi TERAKHIR). Pohon
 * dibangun ulang hidup lewat bangunPohonUrutan, termasuk cabang/daun
 * terlarang yang tetap TERLIHAT (dashed), bukan dihapus.
 */
export interface PembatasanKursiProps {
  readonly pembatasan: Pembatasan
  readonly lang?: 'id' | 'en'
}

export function PembatasanKursi({ pembatasan, lang = 'id' }: PembatasanKursiProps) {
  const [urutan, setUrutan] = useState<'seragam' | 'tidak-seragam'>('seragam')

  const urutanKursi = useMemo(() => {
    const kursiLain = pembatasan.kursi.filter((k) => k !== pembatasan.kursiTerlarang)
    return urutan === 'seragam' ? [pembatasan.kursiTerlarang, ...kursiLain] : [...kursiLain, pembatasan.kursiTerlarang]
  }, [pembatasan, urutan])

  const pohon = useMemo(() => bangunPohonUrutan(pembatasan, urutanKursi), [pembatasan, urutanKursi])
  const cabangTerlarang = hitungSimpulTerlarang(pohon)

  return (
    <div data-urutan={urutan}>
      <div className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Urutan pengisian: ' : 'Fill order: '}
        <span className="font-mono">{urutanKursi.join(' -> ')}</span>
      </div>

      <div className="mb-3 flex gap-2">
        {(['seragam', 'tidak-seragam'] as const).map((opsi) => (
          <button
            key={opsi}
            type="button"
            onClick={() => setUrutan(opsi)}
            className={
              urutan === opsi
                ? 'rounded border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white'
                : 'rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }
          >
            {opsi === 'seragam'
              ? lang === 'id'
                ? `${pembatasan.kursiTerlarang} dulu (seragam)`
                : `${pembatasan.kursiTerlarang} first (uniform)`
              : lang === 'id'
                ? `${pembatasan.kursiTerlarang} terakhir (tidak seragam)`
                : `${pembatasan.kursiTerlarang} last (non-uniform)`}
          </button>
        ))}
      </div>

      <div data-cabang-terlarang-count={cabangTerlarang} className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? `${cabangTerlarang} cabang/daun terlarang terlihat` : `${cabangTerlarang} forbidden branch/leaf shown`}
      </div>

      <PohonStatis
        pohon={pohon}
        judul={lang === 'id' ? `Pohon (${pembatasan.orangTerlarang} tidak boleh di ${pembatasan.kursiTerlarang})` : `Tree (${pembatasan.orangTerlarang} can't sit at ${pembatasan.kursiTerlarang})`}
        testId="pembatasan"
        lang={lang}
      />
    </div>
  )
}
