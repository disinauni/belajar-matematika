import { useMemo, useState } from 'react'
import { barisPascal } from '../lib/pascal.js'
import { generateHimpunan, labelHimpunan } from '../lib/simetri.js'

/**
 * Peraga kom.C20 -- korpus: "segitiga Pascal interaktif: mengklik satu
 * entri menyorot dua entri di atasnya dan membuka daftar himpunan yang
 * dicacahnya, terbelah dua warna menurut memuat/tidak memuat benda
 * terakhir". Baris dan kolom diberi nomor mulai 0 secara eksplisit
 * (miskonsepsi #3: dihitung mulai 1).
 */
export interface SegitigaPascalProps {
  readonly nama: readonly string[]
  readonly lang?: 'id' | 'en'
  /** Entri yang sudah terbuka saat muncul, mis. [5, 2] sesudah panggung C20 (#90). */
  readonly pilihAwal?: readonly [number, number]
}

export function SegitigaPascal({ nama, lang = 'id', pilihAwal }: SegitigaPascalProps) {
  const maks = nama.length
  const segitiga = useMemo(() => Array.from({ length: maks + 1 }, (_, n) => barisPascal(n)), [maks])
  const [pilih, setPilih] = useState<readonly [number, number] | null>(pilihAwal ?? null)

  const atas = (n: number, k: number) =>
    pilih !== null && n === pilih[0] - 1 && (k === pilih[1] - 1 || k === pilih[1])
  const kiriAtas = (k: number) => pilih !== null && k === pilih[1] - 1

  const daftar = useMemo(() => {
    if (!pilih) return null
    const [n, k] = pilih
    const semua = generateHimpunan(n, k)
    return { n, k, memuat: semua.filter((h) => h.includes(n - 1)), tidak: semua.filter((h) => !h.includes(n - 1)) }
  }, [pilih])

  return (
    <div data-segitiga-pilih={pilih ? pilih.join(',') : ''}>
      <div className="overflow-x-auto">
        <div className="mx-auto flex w-max flex-col items-center gap-1">
          {segitiga.map((baris, n) => (
            <div key={n} className="flex items-center gap-1">
              <span className="w-14 text-right text-[10px] text-slate-400">{lang === 'id' ? 'baris' : 'row'} {n}</span>
              {baris.map((v, k) => {
                const dipilih = pilih?.[0] === n && pilih[1] === k
                const sorot = atas(n, k)
                return (
                  <button
                    key={k}
                    type="button"
                    data-entri={`${n},${k}`}
                    data-entri-sorot={sorot ? (kiriAtas(k) ? 'memuat' : 'tidak') : dipilih ? 'pilih' : ''}
                    title={`C(${n},${k})`}
                    onClick={() => setPilih([n, k])}
                    className={
                      dipilih
                        ? 'h-8 w-10 rounded border border-slate-800 bg-slate-800 text-xs font-semibold text-white dark:border-slate-200 dark:bg-slate-200 dark:text-slate-900'
                        : sorot && kiriAtas(k)
                          ? 'h-8 w-10 rounded border border-violet-400 bg-violet-50 text-xs text-violet-800 dark:bg-violet-900/30 dark:text-violet-200'
                          : sorot
                            ? 'h-8 w-10 rounded border border-teal-400 bg-teal-50 text-xs text-teal-800 dark:bg-teal-900/30 dark:text-teal-200'
                            : 'h-8 w-10 rounded border border-slate-200 bg-white text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }
                  >
                    {v}
                  </button>
                )
              })}
              <span className="w-14" />
            </div>
          ))}
        </div>
      </div>
      <p className="mt-1 text-center text-[10px] text-slate-400">
        {lang === 'id' ? 'Baris dan posisi dihitung mulai 0: entri pertama baris n adalah C(n,0).' : 'Rows and positions count from 0: the first entry of row n is C(n,0).'}
      </p>
      {daftar && daftar.n >= 1 && (
        <div className="mt-2 rounded border border-slate-200 p-2 text-xs dark:border-slate-700" data-daftar-pascal>
          <div className="mb-1 text-slate-600 dark:text-slate-300">
            {lang === 'id'
              ? `C(${daftar.n},${daftar.k}): himpunan ${daftar.k} orang dari ${nama.slice(0, daftar.n).join(', ')}. Benda terakhir: ${nama[daftar.n - 1]}.`
              : `C(${daftar.n},${daftar.k}): sets of ${daftar.k} from ${nama.slice(0, daftar.n).join(', ')}. Last item: ${nama[daftar.n - 1]}.`}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div data-kelompok-pascal="memuat">
              <div className="mb-0.5 font-medium text-violet-700 dark:text-violet-300">
                {lang === 'id' ? `memuat ${nama[daftar.n - 1]}` : `contains ${nama[daftar.n - 1]}`} — {daftar.memuat.length}
              </div>
              <div className="flex flex-wrap gap-1">
                {daftar.memuat.map((h) => (
                  <span key={h.join(',')} className="rounded bg-violet-50 px-1.5 py-0.5 text-violet-800 dark:bg-violet-900/30 dark:text-violet-200">{labelHimpunan(h, nama)}</span>
                ))}
              </div>
            </div>
            <div data-kelompok-pascal="tidak">
              <div className="mb-0.5 font-medium text-teal-700 dark:text-teal-300">
                {lang === 'id' ? `tanpa ${nama[daftar.n - 1]}` : `without ${nama[daftar.n - 1]}`} — {daftar.tidak.length}
              </div>
              <div className="flex flex-wrap gap-1">
                {daftar.tidak.map((h) => (
                  <span key={h.join(',')} className="rounded bg-teal-50 px-1.5 py-0.5 text-teal-800 dark:bg-teal-900/30 dark:text-teal-200">{labelHimpunan(h, nama)}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
