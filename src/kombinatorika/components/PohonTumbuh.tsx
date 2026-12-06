import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { labelKombinasi } from '../lib/kombinasi.js'
import { banyakGaris, tataPohon } from '../lib/tata-pohon.js'
import type { Kategori, Kombinasi } from '../lib/types.js'

/**
 * Pohon bergambar yang tumbuh (panggung C02, #78), pengganti PohonDiskret
 * yang berupa teks berindentasi. Setiap pasangan yang ditambahkan
 * menumbuhkan garis baru dari simpulnya; garis lama dan simpul bergeser
 * pelan ke tempat barunya saat pohon merapat. Seperti PohonDiskret, hanya
 * cabang yang benar-benar dipilih yang digambar.
 *
 * Simpul berupa elemen HTML yang ditempatkan absolut, garisnya SVG di
 * bawahnya. Posisi garis bertransisi lewat properti CSS d (Chromium dan
 * Firefox; di Safari garisnya melompat tanpa transisi), tumbuhnya lewat
 * stroke-dashoffset dari @starting-style.
 */
export interface PohonTumbuhProps {
  readonly kategori: readonly Kategori[]
  readonly daftarSiswa: readonly Kombinasi[]
  readonly gambarSimpul?: (awalan: Kombinasi) => ReactNode
  /**
   * Label simpul selain akar. Bawaan: nama opsi untuk cabang dan label
   * kombinasi untuk daun, dari kategori. C05 memberi label sendiri karena
   * pohon berkasusnya tidak berbentuk hasil kali kategori.
   */
  readonly labelSimpul?: (awalan: Kombinasi, daun: boolean) => string
  /** Tinggi satu baris daun dalam piksel; kecilkan untuk pohon tanpa gambar. */
  readonly tinggiBaris?: number
  /** Kolom mendatar per level, dalam persen. */
  readonly xLevel?: readonly number[]
  /** Teks saat pohon belum punya daun; bawaan berbicara tentang pasangan pakaian. */
  readonly teksKosong?: string
  /** Tampilkan hitungan garis cabang (C02); bawaan ya. */
  readonly hitungGaris?: boolean
  /**
   * Daun yang jalurnya buntu (C07, #84): tetap digambar, dengan garis
   * putus-putus merah, dan tidak ikut dihitung sebagai daun.
   */
  readonly daunBuntu?: (k: Kombinasi) => boolean
  /** Judul kolom per level (tanpa akar), mis. nama kursi C07 menurut urutan pengisian. */
  readonly judulLevel?: readonly string[]
  readonly lang?: 'id' | 'en'
}

/** Posisi mendatar per level, dalam persen lebar panggung. */
const X_LEVEL = [5, 34, 66]

export function PohonTumbuh({
  kategori,
  daftarSiswa,
  gambarSimpul,
  labelSimpul,
  tinggiBaris: TINGGI_BARIS = 56,
  xLevel = X_LEVEL,
  hitungGaris = true,
  daunBuntu,
  judulLevel,
  teksKosong,
  lang = 'id',
}: PohonTumbuhProps) {
  const label = (awalan: Kombinasi, daun: boolean) =>
    labelSimpul ? labelSimpul(awalan, daun) : daun ? labelKombinasi(kategori, awalan) : (kategori[awalan.length - 1]?.options[awalan[awalan.length - 1] ?? 0] ?? '')
  // Tanpa kategori (pohon berkasus C05), banyak level diambil dari panjang kombinasinya.
  const banyakLevel = kategori.length || (daftarSiswa[0]?.length ?? 0)
  const simpul = useMemo(() => tataPohon(daftarSiswa, banyakLevel), [daftarSiswa, banyakLevel])
  const perKunci = useMemo(() => new Map(simpul.map((s) => [s.kunci, s])), [simpul])
  const buntu = (s: { daun: boolean; awalan: Kombinasi }) => s.daun && daunBuntu !== undefined && daunBuntu(s.awalan)
  const semuaDaun = simpul.filter((s) => s.daun).length
  const banyakBuntu = simpul.filter(buntu).length
  const banyakDaun = semuaDaun - banyakBuntu
  const tinggi = Math.max(1, semuaDaun) * TINGGI_BARIS
  const xPersen = (level: number) => xLevel[level] ?? 5 + (level * 90) / banyakLevel
  const yPx = (y: number) => y * TINGGI_BARIS + TINGGI_BARIS / 2
  const wadah = useRef<HTMLDivElement>(null)
  const [lebar, setLebar] = useState(300)
  useEffect(() => {
    const el = wadah.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => e && setLebar(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [simpul.length > 0])
  const xPx = (level: number) => (xPersen(level) * lebar) / 100

  return (
    <div data-pohon-tumbuh data-garis={banyakGaris(simpul)} data-daun={banyakDaun} data-buntu={banyakBuntu}>
      <div aria-live="polite" className="mb-2 flex gap-4 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {hitungGaris && (
        <span>
          <span className="text-base font-bold tabular-nums text-slate-900 dark:text-white">{banyakGaris(simpul)}</span>{' '}
          {lang === 'id' ? 'garis cabang' : 'branch lines'}
        </span>
        )}
        <span>
          <span className="text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-300">{banyakDaun}</span>{' '}
          {lang === 'id' ? 'daun' : 'leaves'}
        </span>
        {banyakBuntu > 0 && (
          <span>
            <span className="text-base font-bold tabular-nums text-rose-600 dark:text-rose-400">{banyakBuntu}</span>{' '}
            {lang === 'id' ? 'buntu' : 'dead ends'}
          </span>
        )}
      </div>
      {judulLevel && simpul.length > 0 && (
        <div className="relative mb-1 h-4 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400" aria-hidden="true">
          {judulLevel.map((j, i) => (
            <span key={j} className={`absolute ${i === judulLevel.length - 1 ? '' : '-translate-x-1/2'}`} style={{ left: `${xPersen(i + 1)}%` }}>
              {j}
            </span>
          ))}
        </div>
      )}
      {simpul.length === 0 ? (
        <div className="flex h-14 items-center gap-2 text-sm text-slate-400 dark:text-slate-500">
          <span className="inline-block h-3 w-3 rounded-full bg-slate-400" aria-hidden="true" />
          {teksKosong ?? (lang === 'id' ? 'Pohon belum tumbuh. Tambahkan satu pasangan.' : 'The tree has not grown yet. Add an outfit.')}
        </div>
      ) : (
        <div ref={wadah} className="relative transition-[height] duration-500 ease-out motion-reduce:transition-none" style={{ height: tinggi }}>
          <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            {simpul
              .filter((s) => s.induk !== null)
              .map((s) => {
                const induk = perKunci.get(s.induk ?? '')
                if (!induk) return null
                const d = `M${xPx(induk.level)} ${yPx(induk.y)} L${xPx(s.level)} ${yPx(s.y)}`
                const gaya = { d: `path('${d}')`, transition: 'd 500ms ease-out, stroke-dashoffset 600ms ease-out' } as CSSProperties
                return (
                  <path
                    key={s.kunci}
                    data-garis-ke={s.kunci}
                    d={d}
                    fill="none"
                    pathLength={1}
                    strokeDasharray={buntu(s) ? '0.04 0.03' : '1'}
                    strokeWidth={2}
                    className={`motion-reduce:[transition:none] ${buntu(s) ? 'stroke-rose-500' : `starting:[stroke-dashoffset:1] ${s.daun ? 'stroke-emerald-500' : 'stroke-slate-400 dark:stroke-slate-500'}`}`}
                    style={gaya}
                  />
                )
              })}
          </svg>
          {simpul.map((s) => (
            <div
              key={s.kunci}
              data-node-kind={s.level === 0 ? 'akar' : buntu(s) ? 'buntu' : s.daun ? 'daun' : 'cabang'}
              className={`absolute flex -translate-y-1/2 items-center gap-1 transition-[top] duration-500 ease-out starting:opacity-0 motion-reduce:transition-none ${
                s.level === 0 ? '-translate-x-1/2' : s.daun ? '' : '-translate-x-1/2'
              }`}
              style={{ left: `${xPersen(s.level)}%`, top: yPx(s.y), transitionProperty: 'top, opacity' }}
            >
              {s.level === 0 ? (
                <span className="block h-3.5 w-3.5 rounded-full bg-slate-500 ring-4 ring-white dark:bg-slate-300 dark:ring-slate-950" />
              ) : s.daun ? (
                <>
                  <span className={`block h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white dark:ring-slate-950 ${buntu(s) ? 'bg-rose-500' : 'bg-emerald-500'}`} aria-hidden="true" />
                  <span className="flex items-center gap-1 rounded-md bg-white/90 pr-1 dark:bg-slate-950/90">
                    {gambarSimpul?.(s.awalan)}
                    <span className={`text-[11px] leading-tight ${buntu(s) ? 'text-rose-600 line-through dark:text-rose-400' : 'text-slate-700 dark:text-slate-200'}`}>{label(s.awalan, true)}</span>
                  </span>
                </>
              ) : (
                <span className="flex flex-col items-center rounded-lg border border-slate-200 bg-white px-1 py-0.5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                  {gambarSimpul?.(s.awalan)}
                  <span className="text-[10px] leading-tight text-slate-600 dark:text-slate-300">{label(s.awalan, false)}</span>
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
