import { useMemo, useState } from 'react'
import { rincikanHimpunan } from '../lib/himpunan.js'
import type { DuaHimpunan, WilayahHimpunan } from '../lib/himpunan.js'
import { acakChipHimpunan, periksaSortirHimpunan } from '../lib/sortir-himpunan.js'
import type { HasilPeriksaSortir } from '../lib/sortir-himpunan.js'

/**
 * Instrumen STRUK kom.C04, reimagined jadi sortir 3-bin (bukan urutan
 * seperti C03 di struk-langkah.ts). Klik-chip-lalu-klik-bin, bukan drag.
 * Kotak "Keduanya" yang terisi ADALAH bukti bahwa dua himpunan TIDAK
 * saling lepas -- menempatkan chip dengan benar sekaligus MEMBUKTIKAN
 * status lepas/beririsannya, bukan cuma latihan klasifikasi.
 */
export interface SortirHimpunanExerciseProps {
  readonly dua: DuaHimpunan
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const BIN_LABEL: Record<WilayahHimpunan, { id: string; en: string }> = {
  'hanya-a': { id: 'Hanya A', en: 'Only A' },
  keduanya: { id: 'Keduanya', en: 'Both' },
  'hanya-b': { id: 'Hanya B', en: 'Only B' },
}

export function SortirHimpunanExercise({ dua, seed = 1, onSelesai, lang = 'id' }: SortirHimpunanExerciseProps) {
  const rincian = useMemo(() => rincikanHimpunan(dua), [dua])
  const bank = useMemo(() => acakChipHimpunan(rincian, seed), [rincian, seed])

  const [dipilihChip, setDipilihChip] = useState<number | null>(null)
  const [penempatan, setPenempatan] = useState<Map<number, WilayahHimpunan>>(new Map())
  const [hasil, setHasil] = useState<HasilPeriksaSortir | null>(null)
  const [salah, setSalah] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const chipTersedia = bank.filter((n) => !penempatan.has(n))
  const siapPeriksa = penempatan.size === bank.length

  const taruh = (bin: WilayahHimpunan) => {
    if (dipilihChip === null) return
    setPenempatan((prev) => {
      const next = new Map(prev)
      next.set(dipilihChip, bin)
      return next
    })
    setDipilihChip(null)
  }

  const ulangi = () => {
    setPenempatan(new Map())
    setSalah(false)
    setHasil(null)
  }

  const periksa = () => {
    const r = periksaSortirHimpunan(penempatan, rincian)
    setHasil(r)
    setAttempts((prev) => prev + 1)
    if (r.semuaBenar) {
      setSelesai(true)
      setSalah(false)
      onSelesai?.()
    } else {
      setSalah(true)
    }
  }

  const chipDiBin = (bin: WilayahHimpunan) => [...penempatan.entries()].filter(([, b]) => b === bin).map(([n]) => n)

  return (
    <div data-sortir-status={selesai ? 'selesai' : 'berjalan'}>
      {!selesai && (
        <div className="mb-2 flex flex-wrap gap-1">
          {chipTersedia.map((n) => (
            <button
              key={n}
              type="button"
              data-chip-nilai={n}
              onClick={() => setDipilihChip(n)}
              className={
                n === dipilihChip
                  ? 'rounded border border-blue-600 bg-blue-600 px-2.5 py-1 text-sm font-medium text-white'
                  : 'rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }
            >
              {n}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {(['hanya-a', 'keduanya', 'hanya-b'] as const).map((bin) => (
          <button
            key={bin}
            type="button"
            data-bin={bin}
            onClick={() => taruh(bin)}
            disabled={selesai}
            className={
              selesai
                ? 'min-h-16 rounded border border-emerald-300 bg-emerald-50 p-2 text-left dark:border-emerald-800 dark:bg-emerald-900/20'
                : 'min-h-16 rounded border border-slate-300 bg-white p-2 text-left hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700'
            }
          >
            <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {BIN_LABEL[bin][lang]}
            </div>
            <div className="flex flex-wrap gap-1">
              {chipDiBin(bin).map((n) => (
                <span
                  key={n}
                  className={
                    selesai
                      ? 'rounded bg-emerald-200 px-1.5 py-0.5 text-xs text-emerald-800 dark:bg-emerald-800 dark:text-emerald-100'
                      : 'rounded bg-slate-200 px-1.5 py-0.5 text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                  }
                >
                  {n}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {!selesai && siapPeriksa && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={periksa}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            {lang === 'id' ? 'Periksa' : 'Check'}
          </button>
          {salah && (
            <button
              type="button"
              onClick={ulangi}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Ulangi' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {hasil && !selesai && (
        <div
          role="alert"
          className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300"
        >
          {lang === 'id'
            ? `Baru ${hasil.jumlahBenar} dari ${hasil.jumlahTotal} yang benar. (${attempts} percobaan)`
            : `Only ${hasil.jumlahBenar} of ${hasil.jumlahTotal} correct so far. (${attempts} attempts)`}
        </div>
      )}

      {selesai && (
        <div
          role="status"
          className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300"
        >
          {lang === 'id' ? 'Semua benar.' : 'All correct.'}
        </div>
      )}
    </div>
  )
}
