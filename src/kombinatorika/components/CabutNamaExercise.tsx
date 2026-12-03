import { useEffect, useMemo, useState } from 'react'
import { hitungBarisEfektif } from '../lib/identitas.js'
import type { Kategori } from '../lib/types.js'

const TARGET_BARIS = 10

const KATEGORI_EN: readonly Kategori[] = [
  { label: 'Box Colour', options: ['Red', 'Blue'] },
  { label: 'Ribbon Pattern', options: ['Polka Dot', 'Striped', 'Floral', 'Plain', 'Starry'] },
  { label: 'Tag Shape', options: ['Round', 'Square'] },
]

const KATEGORI: readonly Kategori[] = [
  { label: 'Warna Kotak', options: ['Merah', 'Biru'] },
  { label: 'Motif Pita', options: ['Polkadot', 'Garis', 'Bunga', 'Polos', 'Bintang'] },
  { label: 'Jenis Label', options: ['Bulat', 'Persegi'] },
]

/**
 * Instrumen MANIP kom.C09: "cabut nama benda sampai daftarnya tinggal 10
 * baris" (verbatim korpus). Dataset SENDIRI (bukan reuse C01) -- kategori
 * C01 (2x3=6) tak mungkin mencapai 10 lewat toggle apapun (maksimum 6).
 * Baseline 2x5x2=20; TEPAT dua jalur tunggal mencapai 10 (matikan Warna
 * Kotak SAJA, atau Jenis Label SAJA) -- diverifikasi eksplisit di
 * identitas.test.ts atas seluruh 8 kombinasi toggle. MANIP pertama di repo
 * ini yang memanipulasi koleksi list (toggle-collapse), bukan pohon (beda
 * dari KesetaraanExercise C06 dan PemangkasanCabangExercise C07).
 */
export interface CabutNamaExerciseProps {
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function CabutNamaExercise({ onBenar, lang = 'id' }: CabutNamaExerciseProps) {
  const kategori = lang === 'en' ? KATEGORI_EN : KATEGORI
  const [bernama, setBernama] = useState<readonly boolean[]>([true, true, true])

  const jumlahBaris = useMemo(() => hitungBarisEfektif(kategori, bernama), [kategori, bernama])
  const benar = jumlahBaris === TARGET_BARIS

  useEffect(() => {
    if (benar) onBenar?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [benar])

  function toggle(i: number) {
    setBernama((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
  }

  return (
    <div data-manip-jumlah-baris={jumlahBaris} data-manip-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Cabut nama benda sampai daftarnya tinggal ${TARGET_BARIS} baris.`
          : `Strip names from objects until the list has only ${TARGET_BARIS} rows.`}
      </p>

      <div className="space-y-2">
        {kategori.map((kat, i) => (
          <label key={kat.label} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={bernama[i] ?? true}
              onChange={() => toggle(i)}
              disabled={benar}
              className="h-4 w-4 rounded border-slate-300 disabled:opacity-60"
            />
            {lang === 'id' ? `${kat.label} punya nama?` : `Does ${kat.label} have a name?`}
          </label>
        ))}
      </div>

      <div
        className={
          benar
            ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
            : 'mt-3 rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
        }
      >
        {lang === 'id' ? `Jumlah baris sekarang: ${jumlahBaris}` : `Current row count: ${jumlahBaris}`}
        {benar && (lang === 'id' ? ' -- tepat!' : ' -- exactly right!')}
      </div>
    </div>
  )
}
