import { kombinasiKey, labelKombinasi } from '../lib/kombinasi.js'
import type { Kategori, Kombinasi, LubangInfo } from '../lib/types.js'

/**
 * Presentational murni, diekstrak dari DaftarKombinasiExercise.tsx (kom.C01)
 * supaya bisa dipakai ulang di PohonPemilihanExercise.tsx (kom.C02) sebagai
 * "panel kedua" yang tersinkron dengan pohon -- dua representasi objek yang
 * sama. Tidak punya state sendiri; kom.C01 dan kom.C02 tetap self-contained
 * masing-masing (lihat keputusan arsitektur di plan), yang dipakai ulang
 * hanya cara menampilkan daftar+lubang ini.
 */
export interface DaftarTerurutViewProps {
  readonly kategori: readonly Kategori[]
  readonly terurut: readonly Kombinasi[]
  readonly lubang: readonly LubangInfo[]
  readonly lang?: 'id' | 'en'
}

export function DaftarTerurutView({ kategori, terurut, lubang, lang = 'id' }: DaftarTerurutViewProps) {
  const baris: Array<{ kind: 'entri'; k: Kombinasi } | { kind: 'lubang'; jumlah: number }> = []
  {
    const sebelumMinus1 = lubang.find((l) => l.setelahIndeks === -1)
    if (sebelumMinus1) baris.push({ kind: 'lubang', jumlah: sebelumMinus1.jumlahHilangDiRentangIni })
    terurut.forEach((k, i) => {
      baris.push({ kind: 'entri', k })
      const l = lubang.find((x) => x.setelahIndeks === i)
      if (l) baris.push({ kind: 'lubang', jumlah: l.jumlahHilangDiRentangIni })
    })
  }

  return (
    <div className="rounded border border-slate-200 dark:border-slate-700">
      {baris.length === 0 ? (
        <div className="px-3 py-2 text-sm text-slate-400 dark:text-slate-500">
          {lang === 'id' ? 'Daftar masih kosong.' : 'List is empty.'}
        </div>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {baris.map((b, i) =>
            b.kind === 'entri' ? (
              <li key={kombinasiKey(b.k)} className="px-3 py-1.5 font-mono text-sm text-slate-800 dark:text-slate-200">
                {labelKombinasi(kategori, b.k)}
              </li>
            ) : (
              <li key={`lubang-${i}`} className="px-3 py-1.5 text-sm italic text-amber-700 dark:text-amber-400">
                {lang === 'id'
                  ? `⚠ Ada lubang di sini (${b.jumlah} kombinasi belum masuk)`
                  : `⚠ Gap here (${b.jumlah} combinations missing)`}
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  )
}
