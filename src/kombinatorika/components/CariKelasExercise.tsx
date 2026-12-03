import { useState } from 'react'
import { BATAS_N_TUNTAS, hitungKombinasi, pasanganDenganKombinasi } from '../lib/kelas-susunan.js'
import { hitungFaktorial, hitungPermutasiR } from '../lib/faktorial.js'

/**
 * Instrumen MANIP kom.C14: geser n dan k sampai banyak himpunan tepat
 * `target`. Panel hidup selalu menampilkan tiga angka dalam bacaan
 * kuotitif -- "P(n,k) susunan, tiap kelompok k!, muat sekian kelompok" --
 * jadi yang dimanipulasi adalah struktur pembagiannya, bukan tombol nCr.
 *
 * Target default 35 sengaja dicapai tepat oleh DUA pasangan, (7,3) dan
 * (7,4) (diverifikasi di test). Menemukan satu sudah cukup untuk lulus;
 * pasangan kedua disebut sebagai rasa penasaran tanpa dijelaskan --
 * penjelasannya domain C15 (simetri), bukan di sini.
 */
export interface CariKelasExerciseProps {
  readonly target: number
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function CariKelasExercise({ target, onBenar, lang = 'id' }: CariKelasExerciseProps) {
  const [n, setN] = useState(4)
  const [k, setK] = useState(2)
  const [ditemukan, setDitemukan] = useState<readonly string[]>([])

  const solusi = pasanganDenganKombinasi(target, BATAS_N_TUNTAS)
  const p = hitungPermutasiR(n, k)
  const f = hitungFaktorial(k)
  const c = hitungKombinasi(n, k)

  const catat = (nb: number, kb: number) => {
    if (hitungKombinasi(nb, kb) !== target) return
    const kunci = `${nb},${kb}`
    if (ditemukan.includes(kunci)) return
    if (ditemukan.length === 0) onBenar?.()
    setDitemukan([...ditemukan, kunci])
  }
  const ubahN = (v: number) => {
    const nb = Math.max(1, Math.min(BATAS_N_TUNTAS, v))
    const kb = Math.min(k, nb)
    setN(nb)
    setK(kb)
    catat(nb, kb)
  }
  const ubahK = (v: number) => {
    const kb = Math.max(1, Math.min(n, v))
    setK(kb)
    catat(n, kb)
  }

  const stepBtn =
    'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700'

  return (
    <div data-manip-kelas-status={ditemukan.length > 0 ? 'benar' : 'belum'} data-manip-ditemukan={ditemukan.length}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Geser n dan k sampai banyak himpunan yang berbeda tepat ${target}.`
          : `Adjust n and k until the number of different sets is exactly ${target}.`}
      </p>
      <div className="mb-2 flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
        <span className="flex items-center gap-1">
          n
          <button type="button" data-manip-n-kurang className={stepBtn} disabled={n <= 1} onClick={() => ubahN(n - 1)}>−</button>
          <span data-manip-n={n} className="w-5 text-center font-semibold">{n}</span>
          <button type="button" data-manip-n-tambah className={stepBtn} disabled={n >= BATAS_N_TUNTAS} onClick={() => ubahN(n + 1)}>+</button>
        </span>
        <span className="flex items-center gap-1">
          k
          <button type="button" data-manip-k-kurang className={stepBtn} disabled={k <= 1} onClick={() => ubahK(k - 1)}>−</button>
          <span data-manip-k={k} className="w-5 text-center font-semibold">{k}</span>
          <button type="button" data-manip-k-tambah className={stepBtn} disabled={k >= n} onClick={() => ubahK(k + 1)}>+</button>
        </span>
      </div>
      <div data-manip-c={c} className="rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `${p} susunan, tiap kelompok berisi ${k}! = ${f}, muat ${c} kelompok → ${c} himpunan.`
          : `${p} arrangements, each group holds ${k}! = ${f}, ${c} groups fit → ${c} sets.`}
      </div>
      {ditemukan.length > 0 && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id'
            ? `Ketemu: ${ditemukan.map((d) => `(n, k) = (${d})`).join(' dan ')}.`
            : `Found: ${ditemukan.map((d) => `(n, k) = (${d})`).join(' and ')}.`}
          {ditemukan.length < solusi.length &&
            (lang === 'id'
              ? ` Ada ${solusi.length - ditemukan.length} pasangan lain yang juga menghasilkan ${target}. Bisa kamu temukan — dan menebak kenapa?`
              : ` There is ${solusi.length - ditemukan.length} other pair that also gives ${target}. Can you find it — and guess why?`)}
        </div>
      )}
    </div>
  )
}
