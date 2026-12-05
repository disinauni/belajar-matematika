import type { ReactNode } from 'react'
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
  /**
   * Panggung peraga (#78): kalau diisi, daftar tampil sebagai kartu
   * bergambar yang berjejer, dan lubang menjadi kartu kosong bergaris
   * putus di posisinya. Isi lubang tetap tidak diungkap, hanya jumlahnya.
   */
  readonly gambar?: (k: Kombinasi) => ReactNode
}

export function DaftarTerurutView({ kategori, terurut, lubang, lang = 'id', gambar }: DaftarTerurutViewProps) {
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

  if (gambar)
    return (
      <ul data-daftar-kartu className="flex min-h-24 flex-wrap content-start gap-2" aria-label={lang === 'id' ? 'Daftarmu' : 'Your list'}>
        {baris.length === 0 && (
          <li className="flex h-24 w-full items-center justify-center rounded-lg border-2 border-dashed border-slate-200 text-sm text-slate-400 dark:border-slate-700 dark:text-slate-500">
            {lang === 'id' ? 'Belum ada pasangan di daftarmu.' : 'No outfits in your list yet.'}
          </li>
        )}
        {baris.map((b, i) =>
          b.kind === 'entri' ? (
            <li
              key={kombinasiKey(b.k)}
              data-entri={kombinasiKey(b.k)}
              className="flex w-[4.75rem] flex-col items-center rounded-lg border border-slate-200 bg-white px-1 pb-1 pt-1.5 shadow-sm transition duration-500 ease-out starting:scale-50 starting:opacity-0 motion-reduce:transition-none dark:border-slate-700 dark:bg-slate-800"
            >
              {gambar(b.k)}
              <span className="mt-0.5 text-center text-[11px] leading-tight text-slate-600 dark:text-slate-300">{labelKombinasi(kategori, b.k)}</span>
            </li>
          ) : (
            <li
              key={`lubang-${i}`}
              data-lubang={b.jumlah}
              className="flex w-[4.75rem] flex-col items-center justify-center rounded-lg border-2 border-dashed border-amber-400 bg-amber-50 px-1 text-center text-amber-800 dark:border-amber-600 dark:bg-amber-900/20 dark:text-amber-300"
            >
              <span className="text-2xl font-bold" aria-hidden="true">?</span>
              <span className="text-[11px] leading-tight">
                {lang === 'id' ? `${b.jumlah} terlewat di sini` : `${b.jumlah} missing here`}
              </span>
            </li>
          ),
        )}
      </ul>
    )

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
