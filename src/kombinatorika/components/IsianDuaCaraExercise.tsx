import { useState } from 'react'
import { periksaIsian } from '../lib/dua-cara.js'
import type { IsianDuaCara } from '../lib/dua-cara.js'

/**
 * Instrumen STRUK kom.C17 -- kalimat isian korpus: "himpunan yang dicacah
 * adalah ___; cara pertama mengelompokkannya menurut ___; cara kedua
 * menurut ___". Tiap slot dipilih dari chip. Umpan balik menandai slot
 * mana yang belum tepat (bukan isi yang benar).
 */
export interface OpsiSlot {
  readonly id: string
  readonly teks: string
}

export interface IsianDuaCaraExerciseProps {
  readonly opsiHimpunan: readonly OpsiSlot[]
  readonly opsiCara: readonly OpsiSlot[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

type Slot = keyof IsianDuaCara

export function IsianDuaCaraExercise({ opsiHimpunan, opsiCara, onSelesai, lang = 'id' }: IsianDuaCaraExerciseProps) {
  const [isian, setIsian] = useState<IsianDuaCara>({ himpunan: null, cara1: null, cara2: null })
  const [salah, setSalah] = useState<readonly Slot[] | null>(null)
  const selesai = salah !== null && salah.length === 0

  const pilih = (slot: Slot, id: string) => {
    if (selesai) return
    setSalah(null)
    setIsian((s) => ({ ...s, [slot]: id }))
  }

  const lengkap = isian.himpunan !== null && isian.cara1 !== null && isian.cara2 !== null

  const slot = (s: Slot, opsi: readonly OpsiSlot[]) => (
    <span className="mx-1 inline-flex flex-wrap gap-1 align-middle" data-slot={s}>
      {opsi.map((o) => {
        const aktif = isian[s] === o.id
        const tandaSalah = aktif && salah?.includes(s)
        return (
          <button
            key={o.id}
            type="button"
            data-slot-opsi={`${s}-${o.id}`}
            onClick={() => pilih(s, o.id)}
            disabled={selesai}
            className={
              tandaSalah
                ? 'rounded border border-red-400 bg-red-50 px-2 py-0.5 text-xs text-red-700 dark:bg-red-900/20 dark:text-red-300'
                : aktif
                  ? 'rounded border border-blue-400 bg-blue-50 px-2 py-0.5 text-xs text-blue-800 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
                  : 'rounded border border-slate-300 bg-white px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }
          >
            {o.teks}
          </button>
        )
      })}
    </span>
  )

  return (
    <div data-struk-isian-status={selesai ? 'selesai' : 'berjalan'}>
      <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div>{lang === 'id' ? 'Himpunan yang dicacah adalah' : 'The set being counted is'}{slot('himpunan', opsiHimpunan)}</div>
        <div>{lang === 'id' ? 'Cara pertama mengelompokkannya menurut' : 'The first method groups it by'}{slot('cara1', opsiCara)}</div>
        <div>{lang === 'id' ? 'Cara kedua mengelompokkannya menurut' : 'The second method groups it by'}{slot('cara2', opsiCara)}</div>
      </div>
      {!selesai && (
        <button
          type="button"
          disabled={!lengkap}
          onClick={() => {
            const s = periksaIsian(isian)
            setSalah(s)
            if (s.length === 0) onSelesai?.()
          }}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa Kalimat' : 'Check Sentence'}
        </button>
      )}
      {salah && salah.length > 0 && (
        <div role="alert" data-slot-salah={salah.join(',')} className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id' ? 'Bagian yang ditandai merah belum tepat.' : 'The parts marked red are not right yet.'}
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Kalimatnya utuh.' : 'The sentence is complete.'}
        </div>
      )}
    </div>
  )
}
