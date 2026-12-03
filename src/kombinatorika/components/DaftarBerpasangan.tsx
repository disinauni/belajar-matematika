import { useMemo, useState } from 'react'
import { generateHimpunan, indeksPasangan, labelHimpunan } from '../lib/simetri.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Peraga kom.C15 -- "dua panel bersanding, kiri menyorot yang dipilih,
 * kanan menyorot yang ditinggal, dari daftar yang sama; mengklik satu
 * baris di kiri menyorot pasangannya di kanan" (korpus). Komponen kustom
 * baru ("peraga daftar berpasangan"), pratayang C18.
 *
 * Panel kanan terurut SENDIRI (leksikografis atas himpunan n-k anggota),
 * jadi pasangan sebuah baris umumnya tidak sejajar -- siswa harus mengklik
 * untuk melihatnya, bukan membaca posisi. Stepper k mencakup k=0 supaya
 * C(n,0)=1 terlihat sebagai satu baris "∅", bukan nol baris (miskonsepsi
 * #2 korpus). Ungated, nol penilaian.
 */
export interface DaftarBerpasanganProps {
  readonly nama: readonly string[]
  readonly kAwal: number
  readonly lang?: 'id' | 'en'
}

export function DaftarBerpasangan({ nama, kAwal, lang = 'id' }: DaftarBerpasanganProps) {
  const n = nama.length
  const [k, setK] = useState(kAwal)
  const [dipilih, setDipilih] = useState<number | null>(null)

  const kiri = useMemo(() => generateHimpunan(n, k), [n, k])
  const kanan = useMemo(() => generateHimpunan(n, n - k), [n, k])
  const pasangan = useMemo(() => indeksPasangan(n, k), [n, k])
  const pasanganDipilih = dipilih === null ? null : (pasangan[dipilih] ?? null)

  const ubahK = (v: number) => {
    setK(Math.max(0, Math.min(n, v)))
    setDipilih(null)
  }

  const stepBtn =
    'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700'
  const baris = (sorot: boolean, warna: 'biru' | 'jingga') =>
    sorot
      ? warna === 'biru'
        ? 'w-full rounded border border-blue-400 bg-blue-50 px-2 py-1 text-left text-sm text-blue-800 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
        : 'w-full rounded border border-amber-400 bg-amber-50 px-2 py-1 text-left text-sm text-amber-800 dark:border-amber-600 dark:bg-amber-900/30 dark:text-amber-200'
      : 'w-full rounded border border-slate-200 bg-white px-2 py-1 text-left text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'

  return (
    <div data-pasangan-k={k} data-baris-kiri={kiri.length} data-baris-kanan={kanan.length}>
      <div className="mb-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <span>{lang === 'id' ? `${n} orang, yang ikut:` : `${n} people, going:`}</span>
        <button type="button" data-pasangan-k-kurang className={stepBtn} disabled={k <= 0} onClick={() => ubahK(k - 1)}>−</button>
        <span className="w-5 text-center font-semibold">{k}</span>
        <button type="button" data-pasangan-k-tambah className={stepBtn} disabled={k >= n} onClick={() => ubahK(k + 1)}>+</button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-1 text-xs font-medium text-blue-700 dark:text-blue-300">
            {lang === 'id' ? `Yang ikut (${k})` : `Going (${k})`}
          </div>
          <div className="space-y-1">
            {kiri.map((h, i) => (
              <button key={i} type="button" data-baris-kiri-idx={i} onClick={() => setDipilih(i)} className={baris(dipilih === i, 'biru')}>
                {labelHimpunan(h, nama)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1 text-xs font-medium text-amber-700 dark:text-amber-300">
            {lang === 'id' ? `Yang tinggal (${n - k})` : `Staying (${n - k})`}
          </div>
          <div className="space-y-1">
            {kanan.map((h, i) => (
              <div key={i} data-baris-kanan-idx={i} data-tersorot={pasanganDipilih === i ? 'ya' : 'tidak'} className={baris(pasanganDipilih === i, 'jingga')}>
                {labelHimpunan(h, nama)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded border border-slate-200 p-2 text-center dark:border-slate-700">
        <KatexExpr expr={`\\binom{${n}}{${k}} = ${kiri.length} = ${kanan.length} = \\binom{${n}}{${n - k}}`} />
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'Klik satu baris di kiri untuk melihat pasangannya di kanan.' : 'Click a row on the left to see its partner on the right.'}
      </p>
    </div>
  )
}
