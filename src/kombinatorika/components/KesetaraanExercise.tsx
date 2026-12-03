import { useMemo, useState } from 'react'
import { hitungDenganPengembalian, hitungTanpaPengembalian, ujiKesetaraanTuntas } from '../lib/pengambilan.js'
import type { HasilUjiTuntas } from '../lib/pengambilan.js'

/**
 * Instrumen MANIP+DRAG(tuntas) gabungan kom.C06 -- MANIP (atur n sampai
 * kedua cara sama) dan DRAG cakupan:tuntas (uji tuntas n=1..batasN,
 * perbaikan yang diwajibkan aturan V7 korpus riset) beroperasi pada
 * angka yang sama, digabung satu komponen sengaja.
 *
 * Tombol "Uji Semua" DIKUNCI sampai siswa mencoba MINIMAL 3 nilai n
 * berbeda secara manual -- tanpa gerbang ini, bagian MANIP-nya trivial
 * dilewati (klik langsung Uji Semua tanpa eksplorasi apa pun), sehingga
 * V7 cuma terpenuhi di atas kertas. Gerbang ini yang membuat manipulasi
 * manual benar-benar bermakna.
 */
export interface KesetaraanExerciseProps {
  readonly k: number
  readonly batasN: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const AMBANG_COBA = 3

export function KesetaraanExercise({ k, batasN, onSelesai, lang = 'id' }: KesetaraanExerciseProps) {
  const [n, setN] = useState(2)
  const [dicoba, setDicoba] = useState<ReadonlySet<number>>(new Set())
  const [hasilTuntas, setHasilTuntas] = useState<HasilUjiTuntas | null>(null)

  const dengan = useMemo(() => hitungDenganPengembalian({ n, k }), [n, k])
  const tanpa = useMemo(() => hitungTanpaPengembalian({ n, k }), [n, k])
  const sama = dengan === tanpa

  const ubahN = (nilai: number) => {
    setN(nilai)
    setDicoba((prev) => {
      const next = new Set(prev)
      next.add(nilai)
      return next
    })
  }

  const siapUjiTuntas = dicoba.size >= AMBANG_COBA

  const ujiSemua = () => {
    if (!siapUjiTuntas) return
    const hasil = ujiKesetaraanTuntas(k, batasN)
    setHasilTuntas(hasil)
    onSelesai?.()
  }

  return (
    <div data-kesetaraan-status={hasilTuntas ? 'selesai' : 'belum'}>
      <div className="mb-2 flex items-center gap-2">
        <label className="text-sm text-slate-700 dark:text-slate-300">
          n = {' '}
          <input
            type="number"
            min={1}
            value={n}
            onChange={(e) => ubahN(Number.parseInt(e.target.value, 10) || 1)}
            className="w-20 rounded border border-slate-300 px-2 py-1 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          />
        </label>
        <span className="text-sm text-slate-500 dark:text-slate-400">(k = {k} tetap)</span>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded border border-slate-200 px-3 py-2 dark:border-slate-700">
          {lang === 'id' ? 'Dengan pengembalian:' : 'With replacement:'}{' '}
          <span className="font-mono font-semibold">
            {n}^{k} = {dengan}
          </span>
        </div>
        <div className="rounded border border-slate-200 px-3 py-2 dark:border-slate-700">
          {lang === 'id' ? 'Tanpa pengembalian:' : 'Without replacement:'} <span className="font-mono font-semibold">{tanpa}</span>
        </div>
      </div>

      <div
        className={
          sama
            ? 'mb-3 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
            : 'mb-3 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400'
        }
      >
        {sama
          ? lang === 'id'
            ? 'Sama! (coba nilai n lain juga)'
            : 'Equal! (try other n values too)'
          : lang === 'id'
            ? 'Belum sama.'
            : 'Not equal yet.'}
      </div>

      {!siapUjiTuntas && (
        <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
          {lang === 'id'
            ? `Coba ubah angkanya beberapa kali dulu (${dicoba.size}/${AMBANG_COBA}) -- lihat sendiri apakah "dengan" dan "tanpa" bisa sama sebelum menjalankan uji tuntas.`
            : `Try changing the number a few times first (${dicoba.size}/${AMBANG_COBA}) -- see for yourself whether "with" and "without" can match before running the exhaustive test.`}
        </p>
      )}

      <button
        type="button"
        data-uji-tuntas-status={siapUjiTuntas ? 'siap' : 'belum-cukup-coba'}
        onClick={ujiSemua}
        disabled={!siapUjiTuntas || hasilTuntas !== null}
        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
      >
        {lang === 'id' ? `Uji Semua (n=1..${batasN})` : `Test All (n=1..${batasN})`}
      </button>

      {hasilTuntas && (
        <div
          role="status"
          className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300"
        >
          {hasilTuntas.semuaBerbeda
            ? lang === 'id'
              ? `Diuji n=1 sampai ${hasilTuntas.diuji}: tidak satu pun sama.`
              : `Tested n=1 to ${hasilTuntas.diuji}: none matched.`
            : lang === 'id'
              ? `Ditemukan sama di n=${hasilTuntas.contohSama}.`
              : `Found equal at n=${hasilTuntas.contohSama}.`}
        </div>
      )}
    </div>
  )
}
