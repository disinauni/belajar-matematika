import { useState } from 'react'
import { ujiRelasiRekursifTuntas } from '../lib/faktorial.js'
import type { HasilUjiRekursif } from '../lib/faktorial.js'

const BATAS_DEFAULT = 5
const BATAS_MIN = 1
const BATAS_MAKS = 15

/**
 * Instrumen DRAG kom.C12 (cakupan: tuntas) untuk klaim "n! = n*(n-1)! untuk
 * semua n yang diuji" -- korpus tidak memberi batas eksplisit (beda dari
 * kom.C11's batas_tuntas:7), jadi batasN dibuat INPUT yang bisa diedit
 * siswa (default 5, echo tangga peraga 5->0), diklem [1,15].
 *
 * `batasN` HARUS diubah siswa MINIMAL sekali sebelum tombol "Uji Tuntas"
 * aktif -- friksi nyata, bukan tombol klik-langsung-sukses tanpa input.
 * Nol presedan di repo ini untuk DRAG tanpa input aktif siswa dulu (C06's
 * ambang-3-percobaan, C11's tebakan-angka-wajib) -- tombol auto-sukses
 * tanpa input akan terbaca sebagai tombol "Lanjut", bukan instrumen.
 *
 * Hasil SELALU semuaBenar:true (relasi ini klaim teorema, tak pernah gagal
 * untuk hitungFaktorial manapun) -- bahasa "dikonfirmasi", BUKAN
 * "dibuktikan" (lihat komentar ujiRelasiRekursifTuntas di faktorial.ts).
 */
export interface UjiRelasiRekursifExerciseProps {
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function UjiRelasiRekursifExercise({ onBenar, lang = 'id' }: UjiRelasiRekursifExerciseProps) {
  const [batasN, setBatasN] = useState(BATAS_DEFAULT)
  const [pernahDiubah, setPernahDiubah] = useState(false)
  const [hasil, setHasil] = useState<HasilUjiRekursif | null>(null)

  const ubahBatasN = (nilai: string) => {
    const n = Number.parseInt(nilai, 10)
    if (Number.isNaN(n)) return
    setBatasN(Math.min(Math.max(n, BATAS_MIN), BATAS_MAKS))
    setPernahDiubah(true)
  }

  const ujiTuntas = () => {
    if (!pernahDiubah) return
    const hasilBaru = ujiRelasiRekursifTuntas(batasN)
    setHasil(hasilBaru)
    onBenar?.()
  }

  return (
    <div data-drag-rekursif-status={hasil ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? 'Ubah batas n di bawah dulu, lalu uji tuntas apakah n! = n × (n−1)! berlaku untuk semua n yang diuji.'
          : 'Change the n-limit below first, then run an exhaustive test of whether n! = n × (n−1)! holds for every tested n.'}
      </p>

      <label className="mb-2 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Batas n: ' : 'n-limit: '}
        <input
          type="number"
          min={BATAS_MIN}
          max={BATAS_MAKS}
          value={batasN}
          onChange={(e) => ubahBatasN(e.target.value)}
          data-batas-n-diubah={pernahDiubah}
          className="w-20 rounded border border-slate-300 px-2 py-1 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        />
      </label>

      {!pernahDiubah && (
        <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
          {lang === 'id'
            ? 'Ubah dulu angkanya (klik panah atau ketik nilai baru) sebelum menguji.'
            : 'Change the number first (click the arrows or type a new value) before testing.'}
        </p>
      )}

      <button
        type="button"
        onClick={ujiTuntas}
        disabled={!pernahDiubah || hasil !== null}
        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
      >
        {lang === 'id' ? `Uji Tuntas (n=1..${batasN})` : `Exhaustive Test (n=1..${batasN})`}
      </button>

      {hasil && (
        <div
          role="status"
          className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300"
        >
          {lang === 'id'
            ? `Dikonfirmasi untuk n=1 sampai ${hasil.diuji}: n! = n × (n−1)! selalu berlaku.`
            : `Confirmed for n=1 through ${hasil.diuji}: n! = n × (n−1)! always holds.`}
        </div>
      )}
    </div>
  )
}
