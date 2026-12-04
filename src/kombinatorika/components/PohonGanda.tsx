import { useMemo, useState } from 'react'
import { kunciObjek, labelObjek, pohonCara } from '../lib/dua-cara.js'
import type { CaraCacah } from '../lib/dua-cara.js'

/**
 * Peraga kom.C17 -- korpus: "satu himpunan objek, dua pohon pencacahan
 * berdampingan yang keduanya menutupi seluruh himpunan itu, dengan penanda
 * yang menyorot objek yang sama di kedua pohon saat di-hover. Tidak ada
 * bilangan yang ditampilkan sampai siswa memintanya."
 *
 * Pohon dirender sebagai garis besar dua tingkat (cabang -> daun), bukan
 * SVG: cukup untuk 6 cabang × 2 daun dan 4 cabang × 3 daun. Sorotan
 * dipicu klik (dan hover) supaya juga bekerja di layar sentuh.
 */
export interface PohonGandaProps {
  readonly nama: readonly string[]
  readonly k: number
  readonly kiri: CaraCacah
  readonly kanan: CaraCacah
  readonly judulKiri: string
  readonly judulKanan: string
  readonly labelCabangKiri: (kunci: string) => string
  readonly labelCabangKanan: (kunci: string) => string
  readonly lang?: 'id' | 'en'
}

export function PohonGanda({ nama, k, kiri, kanan, judulKiri, judulKanan, labelCabangKiri, labelCabangKanan, lang = 'id' }: PohonGandaProps) {
  const n = nama.length
  const [sorot, setSorot] = useState<string | null>(null)
  const [tampilCacah, setTampilCacah] = useState(false)

  const pohonKiri = useMemo(() => pohonCara(kiri, n, k), [kiri, n, k])
  const pohonKanan = useMemo(() => pohonCara(kanan, n, k), [kanan, n, k])

  const panel = (sisi: 'kiri' | 'kanan', judul: string, pohon: ReturnType<typeof pohonCara>, labelCabang: (k: string) => string) => (
    <div data-pohon={sisi}>
      <div className="mb-1 text-xs font-medium text-slate-600 dark:text-slate-300">{judul}</div>
      <div className="space-y-1">
        {pohon.map((c) => (
          <div key={c.kunci} className="rounded border border-slate-200 px-2 py-1 dark:border-slate-700">
            <div className="text-xs text-slate-500 dark:text-slate-400">{labelCabang(c.kunci)}</div>
            <div className="mt-0.5 flex flex-wrap gap-1">
              {c.daun.map((o) => {
                const key = kunciObjek(o)
                const aktif = sorot === key
                return (
                  <button
                    key={key}
                    type="button"
                    data-daun={key}
                    data-daun-tersorot={aktif ? 'ya' : 'tidak'}
                    onClick={() => setSorot(key)}
                    onMouseEnter={() => setSorot(key)}
                    className={
                      aktif
                        ? 'rounded border border-fuchsia-400 bg-fuchsia-50 px-1.5 py-0.5 text-xs text-fuchsia-800 dark:border-fuchsia-600 dark:bg-fuchsia-900/30 dark:text-fuchsia-200'
                        : 'rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }
                  >
                    {labelObjek(o, nama)}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      {tampilCacah && (
        <div data-cacah-pohon={pohon.reduce((a, c) => a + c.daun.length, 0)} className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
          {lang === 'id'
            ? `${pohon.length} cabang × ${pohon[0]?.daun.length ?? 0} = ${pohon.reduce((a, c) => a + c.daun.length, 0)} objek`
            : `${pohon.length} branches × ${pohon[0]?.daun.length ?? 0} = ${pohon.reduce((a, c) => a + c.daun.length, 0)} objects`}
        </div>
      )}
    </div>
  )

  return (
    <div data-pohon-ganda-sorot={sorot ?? ''}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {panel('kiri', judulKiri, pohonKiri, labelCabangKiri)}
        {panel('kanan', judulKanan, pohonKanan, labelCabangKanan)}
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id'
          ? 'Arahkan atau klik satu objek: objek yang SAMA tersorot di kedua pohon.'
          : 'Hover or click an object: the SAME object lights up in both trees.'}
      </p>
      {!tampilCacah && (
        <button
          type="button"
          onClick={() => setTampilCacah(true)}
          className="mt-1 text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          {lang === 'id' ? 'Tampilkan cacahnya' : 'Show the counts'}
        </button>
      )}
    </div>
  )
}
