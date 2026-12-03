import { useEffect, useMemo, useState } from 'react'
import { generateSemuaSusunan, kelompokkanUrutan } from '../lib/susunan.js'

const TARGET_KELOMPOK = 10
const N = 5
const NAMA_ABSTRAK = ['A', 'B', 'C', 'D', 'E'] as const

/**
 * Instrumen MANIP kom.C10: "kelompokkan daftar sampai tersisa 10 kelompok"
 * (verbatim korpus). Dataset SENDIRI (5 huruf abstrak, bukan reuse peraga)
 * -- dataset peraga (n=3, maks 3 kelompok) tak mungkin mencapai target 10,
 * persis alasan CabutNamaExercise (kom.C09) butuh dataset terpisah dari C01.
 *
 * Kontrol GANDA: r (1-5) dan urutanPenting. Target HANYA tercapai saat
 * urutanPenting=false DAN r in {2,3} (P(5,r) tak pernah 10 di r manapun --
 * diverifikasi exhaustif di susunan.test.ts). Menampilkan DUA angka
 * berdampingan (jumlah susunan, jumlah kelompok), TIDAK PERNAH rumus
 * pembagian -- korpus menahan formula k! untuk C14. Tidak merender baris
 * individual (bisa sampai 120 baris di r=4/5) -- cuma dua angka, mirror
 * presedan CabutNamaExercise.
 */
export interface KelompokkanExerciseProps {
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function KelompokkanExercise({ onBenar, lang = 'id' }: KelompokkanExerciseProps) {
  const [r, setR] = useState(1)
  const [urutanPenting, setUrutanPenting] = useState(true)

  const semuaSusunan = useMemo(() => generateSemuaSusunan(N, r), [r])
  const jumlahKelompok = useMemo(
    () => kelompokkanUrutan(semuaSusunan, [...NAMA_ABSTRAK], urutanPenting).length,
    [semuaSusunan, urutanPenting],
  )
  const benar = jumlahKelompok === TARGET_KELOMPOK

  useEffect(() => {
    if (benar) onBenar?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [benar])

  return (
    <div data-manip-jumlah-kelompok={jumlahKelompok} data-manip-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Kelompokkan daftar sampai tersisa ${TARGET_KELOMPOK} kelompok.`
          : `Group the list until only ${TARGET_KELOMPOK} groups remain.`}
      </p>

      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          {lang === 'id' ? `Banyak diambil (r): ` : `Number drawn (r): `}
          <input
            type="number"
            min={1}
            max={N}
            value={r}
            onChange={(e) => {
              const n = Number.parseInt(e.target.value, 10)
              if (!Number.isNaN(n)) setR(Math.min(Math.max(n, 1), N))
            }}
            disabled={benar}
            className="w-16 rounded border border-slate-300 px-2 py-1 text-sm text-slate-800 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={urutanPenting}
            onChange={(e) => setUrutanPenting(e.target.checked)}
            disabled={benar}
            className="h-4 w-4 rounded border-slate-300 disabled:opacity-60"
          />
          {lang === 'id' ? 'Urutan penting?' : 'Does order matter?'}
        </label>
      </div>

      <div
        className={
          benar
            ? 'mt-3 flex gap-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
            : 'mt-3 flex gap-4 rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
        }
      >
        <span>{lang === 'id' ? `Jumlah susunan: ${semuaSusunan.length}` : `Total arrangements: ${semuaSusunan.length}`}</span>
        <span>{lang === 'id' ? `Jumlah kelompok: ${jumlahKelompok}` : `Group count: ${jumlahKelompok}`}</span>
        {benar && (lang === 'id' ? ' -- tepat!' : ' -- exactly right!')}
      </div>
    </div>
  )
}
