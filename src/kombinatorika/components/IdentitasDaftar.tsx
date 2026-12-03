import { useMemo, useState } from 'react'
import { generateSemuaKombinasi } from '../lib/generate-kombinasi.js'
import { kelompokkanIdentitas } from '../lib/identitas.js'
import { isBatasTuntasTerlampaui } from '../lib/types.js'
import { lessonC01 } from '../content/c01-kemeja-celana.js'
import { lessonC01En } from '../content/en/c01-kemeja-celana.js'

/**
 * Peraga kom.C09 -- daftar C01 (kemeja x celana, 2x3=6) dipakai ulang PERSIS
 * sesuai instruksi korpus ("daftar C01 dipakai ulang"), dengan SATU saklar
 * ("benda ini punya nama / tidak") pada kategori Kemeja saja -- korpus
 * menyebut "satu saklar" (tunggal), bukan larik saklar per-kategori. Celana
 * selalu bernama, tak bisa ditoggle. Menoggle memperlihatkan baris yang
 * runtuh jadi satu secara hidup: 6 -> 3.
 *
 * Ungated, selalu tampil pertama -- kom.C09 nol instrumen PRED, jadi tak ada
 * yang perlu digerbangi peraga-nya (beda dari C08 yang justru menggerbang
 * peraganya di belakang PRED).
 */
export interface IdentitasDaftarProps {
  readonly lang?: 'id' | 'en'
}

export function IdentitasDaftar({ lang = 'id' }: IdentitasDaftarProps) {
  const [kemejaBernama, setKemejaBernama] = useState(true)
  const kategori = lang === 'en' ? lessonC01En.kategori : lessonC01.kategori

  const semuaKombinasi = useMemo(() => {
    const hasil = generateSemuaKombinasi(kategori)
    return isBatasTuntasTerlampaui(hasil) ? [] : hasil
  }, [kategori])

  const kelompok = useMemo(
    () => kelompokkanIdentitas(semuaKombinasi, kategori, [kemejaBernama, true]),
    [semuaKombinasi, kategori, kemejaBernama],
  )

  return (
    <div data-baris-efektif={kelompok.length}>
      <label className="mb-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <input
          type="checkbox"
          checked={kemejaBernama}
          onChange={(e) => setKemejaBernama(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300"
        />
        {lang === 'id' ? 'Kemeja punya nama warna?' : 'Does the shirt have a named color?'}
      </label>

      <div className="space-y-1">
        {kelompok.map((g, i) => (
          <div
            key={i}
            data-baris-identitas
            className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {g.labelEfektif}
            {g.anggota.length > 1 && (
              <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">
                ({g.anggota.length} {lang === 'id' ? 'baris asli menyatu' : 'original rows merged'})
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id'
          ? `${kelompok.length} baris terlihat sekarang.`
          : `${kelompok.length} rows visible now.`}
      </p>
    </div>
  )
}
