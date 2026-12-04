import { useState } from 'react'
import { SUKU, WILAYAH, gabungan, nilaiSuku, periksaSusunan, tandaSuku } from '../lib/inklusi-eksklusi.js'
import type { CacahWilayah, Mask } from '../lib/inklusi-eksklusi.js'
import { VennTiga } from './VennTiga.js'
import { labelSuku } from './PeragaVenn.js'

/**
 * Instrumen MANIP kom.C23 -- korpus: "menyusun cacah wilayah supaya jumlah
 * gabungannya bernilai tertentu". Panel rumus selalu menulis ketujuh suku
 * dengan nilainya, jadi siswa melihat rumus dan jumlah wilayah sepakat
 * untuk SETIAP susunan, bukan hanya yang benar. Syarat tengah >= 1 supaya
 * suku irisan-tiga tidak nol.
 */
const AWAL: Record<Mask, number> = { 1: 1, 2: 1, 4: 1, 3: 1, 5: 1, 6: 1, 7: 1 }

export function SusunWilayahExercise({ nama, target, onBenar, lang = 'id' }: { nama: readonly [string, string, string]; target: number; onBenar?: () => void; lang?: 'id' | 'en' }) {
  const [w, setW] = useState<Record<Mask, number>>(AWAL)
  const [benar, setBenar] = useState(false)
  const ubah = (r: Mask, d: number) => {
    if (benar) return
    const baru = { ...w, [r]: Math.max(0, Math.min(9, (w[r] ?? 0) + d)) }
    setW(baru)
    if (periksaSusunan(baru, target)) {
      setBenar(true)
      onBenar?.()
    }
  }
  const nm = (r: Mask) => [0, 1, 2].filter((i) => r & (1 << i)).map((i) => nama[i]?.[0]).join('∩') + (r === 7 ? '' : lang === 'id' ? ' saja' : ' only')
  const rumus = SUKU.map((t) => `${tandaSuku(t) > 0 ? '+' : '−'} ${nilaiSuku(t, w as CacahWilayah)}`).join(' ').replace(/^\+ /, '')

  return (
    <div data-manip-wilayah-status={benar ? 'benar' : 'belum'} data-manip-gabungan={gabungan(w)}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Atur cacah tiap wilayah sampai gabungannya tepat ${target}, dengan minimal satu orang di ketiganya.`
          : `Set each region's count until the union is exactly ${target}, with at least one person in all three.`}
      </p>
      <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-2">
        <VennTiga nama={nama} wilayah={w} />
        <div className="space-y-1">
          {WILAYAH.map((r) => (
            <div key={r} className="flex items-center justify-between gap-1 text-xs text-slate-700 dark:text-slate-200">
              <span>{nm(r)}</span>
              <span className="flex items-center gap-1">
                <button type="button" data-wilayah-kurang={r} onClick={() => ubah(r, -1)} className="h-6 w-6 rounded border border-slate-300 dark:border-slate-600">−</button>
                <span className="w-4 text-center font-semibold">{w[r]}</span>
                <button type="button" data-wilayah-tambah={r} onClick={() => ubah(r, 1)} className="h-6 w-6 rounded border border-slate-300 dark:border-slate-600">+</button>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 rounded border border-slate-200 px-3 py-2 font-mono text-xs text-slate-700 dark:border-slate-700 dark:text-slate-200">
        <div>{SUKU.map((t) => labelSuku(t, nama)).join(' ')}</div>
        <div>
          = {rumus} = <b>{gabungan(w)}</b>
        </div>
      </div>
      {benar && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id'
            ? `Gabungan ${target}. Perhatikan: rumusnya cocok dengan jumlah wilayah bukan hanya di susunan ini — tapi di setiap susunan yang kamu lewati.`
            : `Union ${target}. Notice: the formula matched the sum of regions not only here — but in every arrangement you passed through.`}
        </div>
      )}
    </div>
  )
}
