import { useMemo, useState } from 'react'
import { hitungSusunanIdentik, hurufKata, kelompokKembar } from '../lib/objek-identik.js'

/**
 * Instrumen MANIP kom.C16 -- korpus literal: "ubah kata sampai banyaknya
 * susunan tepat 60". Panel hidup menulis struktur pembaginya (huruf kembar
 * dan faktorialnya), bukan cuma angka akhirnya. Panjang kata dibatasi
 * (`maksHuruf`) supaya angka tetap terbaca. Banyak kata memenuhi target
 * (mis. BANANA, atau 5 huruf dengan tepat satu pasangan kembar); yang
 * dinilai hanya angkanya, karena strukturnya sudah dinilai STRUK.
 */
export interface UbahKataExerciseProps {
  readonly kataAwal: string
  readonly target: number
  readonly maksHuruf?: number
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function UbahKataExercise({ kataAwal, target, maksHuruf = 8, onBenar, lang = 'id' }: UbahKataExerciseProps) {
  const [kata, setKata] = useState(kataAwal)
  const [benar, setBenar] = useState(false)

  const huruf = hurufKata(kata)
  const kembar = useMemo(() => kelompokKembar(kata), [kata])
  const nilai = huruf.length === 0 ? 0 : hitungSusunanIdentik(kata)

  const ubah = (v: string) => {
    const bersih = hurufKata(v).slice(0, maksHuruf).join('')
    setKata(bersih)
    if (!benar && bersih.length > 0 && hitungSusunanIdentik(bersih) === target) {
      setBenar(true)
      onBenar?.()
    }
  }

  return (
    <div data-manip-kata-status={benar ? 'benar' : 'belum'} data-manip-nilai={nilai}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Ubah kata di bawah (maks. ${maksHuruf} huruf) sampai banyaknya susunan huruf yang berbeda tepat ${target}.`
          : `Change the word below (max. ${maksHuruf} letters) until the number of different letter arrangements is exactly ${target}.`}
      </p>
      <input
        type="text"
        data-manip-kata
        value={kata}
        onChange={(e) => ubah(e.target.value)}
        className="w-48 rounded border border-slate-300 px-2.5 py-1.5 font-mono text-sm uppercase dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
      />
      <div className="mt-2 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
        {huruf.length === 0
          ? lang === 'id'
            ? 'Ketik sebuah kata.'
            : 'Type a word.'
          : `${huruf.length}! ${kembar.length > 0 ? `÷ (${kembar.map((k) => `${k.cacah}! ${lang === 'id' ? 'untuk' : 'for'} ${k.huruf}`).join(' × ')})` : (lang === 'id' ? '(tidak ada huruf kembar)' : '(no repeated letters)')} = ${nilai}`}
      </div>
      {benar && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? `Tepat ${target}.` : `Exactly ${target}.`}
        </div>
      )}
    </div>
  )
}
