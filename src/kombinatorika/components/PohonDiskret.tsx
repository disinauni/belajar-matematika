import { useMemo } from 'react'
import { bangunPohon } from '../lib/pohon.js'
import type { PohonNode } from '../lib/pohon.js'
import type { Kategori, Kombinasi } from '../lib/types.js'

/**
 * Render pohon kom.C02 -- presentational, stateless. Cabang dan daun
 * dibedakan visual jelas (cabang = garis + label "Kategori: Opsi", daun =
 * titik hijau + label lengkap) supaya perbedaan "satu keputusan" vs "satu
 * hasil" terlihat, bukan cuma dinarasikan (miskonsepsi #2).
 *
 * Counter "N daun" HANYA di akar -- jumlahDaun per-cabang sengaja tidak
 * ditampilkan di sini (lihat pohon.ts), siswa harus menghitung sendiri.
 */
export interface PohonDiskretProps {
  readonly kategori: readonly Kategori[]
  readonly daftarSiswa: readonly Kombinasi[]
  readonly lang?: 'id' | 'en'
}

export function PohonDiskret({ kategori, daftarSiswa, lang = 'id' }: PohonDiskretProps) {
  const pohon = useMemo(() => bangunPohon(kategori, daftarSiswa), [kategori, daftarSiswa])

  return (
    <div className="rounded border border-slate-200 p-3 dark:border-slate-700">
      <div aria-live="polite" className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? `${pohon.jumlahDaun} daun` : `${pohon.jumlahDaun} leaves`}
      </div>
      {pohon.anak.length === 0 ? (
        <div className="text-sm text-slate-400 dark:text-slate-500">
          {lang === 'id' ? 'Pohon masih kosong.' : 'Tree is empty.'}
        </div>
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
    return (
      <li data-node-kind="daun" className="flex items-center gap-2 py-0.5 pl-2">
        <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
        <span className="font-mono text-sm text-slate-800 dark:text-slate-200">{node.label}</span>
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
