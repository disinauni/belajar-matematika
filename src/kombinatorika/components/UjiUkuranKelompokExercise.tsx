import { useState } from 'react'
import { BATAS_N_TUNTAS, periksaKlaimUkuran, ukurKelompok } from '../lib/kelas-susunan.js'
import type { HasilUkurKelompok } from '../lib/kelas-susunan.js'

/**
 * Instrumen DRAG (cakupan: tuntas) kom.C14 -- korpus: klaim "setiap
 * kelompok berukuran k!"; "mesin membangkitkan seluruh susunan untuk
 * n <= 7, mengelompokkannya, dan melaporkan kelompok terkecil dan
 * terbesar; klaim runtuh seketika kalau siswa salah".
 *
 * Friksi (presedan C06/C12): siswa memilih (n,k) sendiri dan menulis
 * klaim ukuran sebagai ANGKA (bukan memilih "k!"), dan selesai baru
 * setelah klaim benar di `minimalPasangan` pasangan (n,k) berbeda dengan
 * k >= 2 -- satu pasangan bisa kebetulan, tiga mulai jadi pola.
 */
export interface UjiUkuranKelompokExerciseProps {
  readonly minimalPasangan?: number
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function UjiUkuranKelompokExercise({ minimalPasangan = 3, onBenar, lang = 'id' }: UjiUkuranKelompokExerciseProps) {
  const [n, setN] = useState(5)
  const [k, setK] = useState(2)
  const [klaim, setKlaim] = useState('')
  const [hasil, setHasil] = useState<{ readonly h: HasilUkurKelompok; readonly klaim: number; readonly benar: boolean } | null>(null)
  const [lolos, setLolos] = useState<readonly string[]>([])
  const [selesai, setSelesai] = useState(false)

  const ubahN = (v: number) => {
    const nb = Math.max(2, Math.min(BATAS_N_TUNTAS, v))
    setN(nb)
    setK((kk) => Math.min(kk, nb))
    setHasil(null)
  }
  const ubahK = (v: number) => {
    setK(Math.max(2, Math.min(n, v)))
    setHasil(null)
  }

  const uji = () => {
    const angka = Number.parseInt(klaim, 10)
    if (Number.isNaN(angka)) return
    const h = ukurKelompok(n, k)
    const benar = periksaKlaimUkuran(angka, h)
    setHasil({ h, klaim: angka, benar })
    if (benar) {
      const kunci = `${n},${k}`
      const baru = lolos.includes(kunci) ? lolos : [...lolos, kunci]
      setLolos(baru)
      if (!selesai && baru.length >= minimalPasangan) {
        setSelesai(true)
        onBenar?.()
      }
    }
  }

  const stepBtn =
    'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700'

  return (
    <div data-drag-kelas-status={selesai ? 'benar' : 'belum'} data-drag-lolos={lolos.length}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Pilih n benda dan ukuran himpunan k, tulis berapa susunan menurutmu ada di SETIAP kelompok, lalu biarkan mesin membangkitkan seluruh susunan dan mengukur semua kelompoknya. Klaimmu harus bertahan di ${minimalPasangan} pasangan (n, k) berbeda.`
          : `Pick n objects and set size k, write how many arrangements you think are in EACH group, then let the machine generate every arrangement and measure every group. Your claim must survive ${minimalPasangan} different (n, k) pairs.`}
      </p>
      <div className="mb-2 flex flex-wrap items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
        <span className="flex items-center gap-1">
          n
          <button type="button" data-n-kurang className={stepBtn} disabled={n <= 2} onClick={() => ubahN(n - 1)}>−</button>
          <span data-drag-n={n} className="w-5 text-center font-semibold">{n}</span>
          <button type="button" data-n-tambah className={stepBtn} disabled={n >= BATAS_N_TUNTAS} onClick={() => ubahN(n + 1)}>+</button>
        </span>
        <span className="flex items-center gap-1">
          k
          <button type="button" data-k-kurang className={stepBtn} disabled={k <= 2} onClick={() => ubahK(k - 1)}>−</button>
          <span data-drag-k={k} className="w-5 text-center font-semibold">{k}</span>
          <button type="button" data-k-tambah className={stepBtn} disabled={k >= n} onClick={() => ubahK(k + 1)}>+</button>
        </span>
        <span className="flex items-center gap-1">
          {lang === 'id' ? 'klaim ukuran' : 'claimed size'}
          <input
            type="number"
            data-drag-klaim
            value={klaim}
            onChange={(e) => {
              setKlaim(e.target.value)
              setHasil(null)
            }}
            className="w-20 rounded border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          />
        </span>
        <button
          type="button"
          onClick={uji}
          disabled={klaim.trim() === ''}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Uji Tuntas' : 'Exhaustive Test'}
        </button>
      </div>

      {hasil && (
        <div
          role={hasil.benar ? 'status' : 'alert'}
          data-drag-hasil={hasil.benar ? 'bertahan' : 'runtuh'}
          className={
            hasil.benar
              ? 'rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
              : 'rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {lang === 'id'
            ? `${hasil.h.jumlahSusunan} susunan dibangkitkan, ${hasil.h.jumlahKelompok} kelompok. Terkecil: ${hasil.h.terkecil}, terbesar: ${hasil.h.terbesar}. `
            : `${hasil.h.jumlahSusunan} arrangements generated, ${hasil.h.jumlahKelompok} groups. Smallest: ${hasil.h.terkecil}, largest: ${hasil.h.terbesar}. `}
          {hasil.benar
            ? lang === 'id'
              ? `Klaim ${hasil.klaim} bertahan.`
              : `Claim ${hasil.klaim} holds.`
            : lang === 'id'
              ? `Klaim ${hasil.klaim} runtuh.`
              : `Claim ${hasil.klaim} collapses.`}
        </div>
      )}

      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id'
          ? `Pasangan yang lolos: ${lolos.length === 0 ? '—' : lolos.map((p) => `(${p})`).join(', ')} (${lolos.length}/${minimalPasangan})`
          : `Pairs passed: ${lolos.length === 0 ? '—' : lolos.map((p) => `(${p})`).join(', ')} (${lolos.length}/${minimalPasangan})`}
      </p>
    </div>
  )
}
