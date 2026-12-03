import type { PohonAkar, PohonNode } from '../lib/pohon.js'

/**
 * Render pohon siap-jadi (PohonAkar) langsung sebagai prop -- BEDA dari
 * PohonDiskret.tsx yang memanggil bangunPohon(kategori, daftarSiswa)
 * secara internal (tak bisa menerima pohon hasil konstruksi lain).
 * Menduplikasi render rekursif PohonDiskret.tsx (presedan sudah dipakai
 * 3x di repo ini: Fisher-Yates, PrediksiNumerikExercise) -- nol risiko
 * regresi ke PohonDiskret.tsx yang dipakai C02/C03/C04.
 */
export interface PohonStatisProps {
  readonly pohon: PohonAkar
  readonly judul: string
  readonly testId: string
  readonly lang?: 'id' | 'en'
}

export function PohonStatis({ pohon, judul, testId, lang = 'id' }: PohonStatisProps) {
  return (
    <div data-pohon-id={testId} className="rounded border border-slate-200 p-3 dark:border-slate-700">
      <div className="mb-1 text-sm font-semibold text-slate-700 dark:text-slate-300">{judul}</div>
      <div aria-live="polite" className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? `${pohon.jumlahDaun} daun` : `${pohon.jumlahDaun} leaves`}
      </div>
      {pohon.anak.length === 0 ? (
        <div className="text-sm text-slate-400 dark:text-slate-500">{lang === 'id' ? 'Pohon kosong.' : 'Tree is empty.'}</div>
      ) : (
        <ul className="space-y-1">
          {pohon.anak.map((n, i) => (
            <PohonNodeView key={i} node={n} />
          ))}
        </ul>
      )}
    </div>
  )
}

function PohonNodeView({ node }: { node: PohonNode }) {
  if (node.kind === 'daun') {
    if (node.terlarang) {
      return (
        <li data-node-kind="daun-terlarang" className="flex items-center gap-2 py-0.5 pl-2 opacity-60">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-red-400" aria-hidden="true" />
          <span className="font-mono text-sm text-red-500 line-through dark:text-red-400">{node.label}</span>
        </li>
      )
    }
    return (
      <li data-node-kind="daun" className="flex items-center gap-2 py-0.5 pl-2">
        <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
        <span className="font-mono text-sm text-slate-800 dark:text-slate-200">{node.label}</span>
      </li>
    )
  }

  // Kom.C07 saja: cabang yang ADA (bukan dihapus) tapi terlarang oleh suatu
  // batasan -- anak-nya selalu kosong by construction, tidak perlu dirender.
  if (node.terlarang) {
    return (
      <li data-node-kind="cabang-terlarang" className="border-l-2 border-dashed border-red-300 pl-3 opacity-60 dark:border-red-800">
        <div className="py-0.5 text-sm font-semibold text-red-500 line-through dark:text-red-400">
          {node.labelKategori}: {node.labelOpsi}
        </div>
      </li>
    )
  }

  return (
    <li data-node-kind="cabang" className="border-l-2 border-slate-300 pl-3 dark:border-slate-600">
      <div className="py-0.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
        {node.labelKategori}: {node.labelOpsi}
      </div>
      <ul className="space-y-1">
        {node.anak.map((n, i) => (
          <PohonNodeView key={i} node={n} />
        ))}
      </ul>
    </li>
  )
}
