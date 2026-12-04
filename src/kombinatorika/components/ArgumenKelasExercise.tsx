import { useMemo, useState } from 'react'
import { acakPotongan, periksaArgumenKelas } from '../lib/kelas-susunan.js'
import type { IdPotonganArgumen, StatusArgumen } from '../lib/kelas-susunan.js'

/**
 * Instrumen STRUK kom.C14 -- korpus: "menyusun argumen 'cacah susunan =
 * cacah himpunan × k!' dari potongan". Bank berisi lima potongan sah +
 * tiga pengecoh; diperiksa lewat PREDIKAT periksaArgumenKelas (dua premis
 * boleh bertukar). Umpan balik membedakan pengecoh / kurang / urutan
 * tanpa menunjuk potongan mana yang salah.
 *
 * Dipakai ulang di kom.C18 (pernyataan bijeksi) lewat prop `periksa` dan
 * `instruksi`; default keduanya mereproduksi C14 persis. Prop opsional
 * `pesan` (kom.C28) mengganti teks umpan balik per status.
 */
export interface PotonganArgumen<T extends string = IdPotonganArgumen> {
  readonly id: T
  readonly teks: string
}

export interface ArgumenKelasExerciseProps<T extends string = IdPotonganArgumen> {
  readonly potongan: readonly PotonganArgumen<T>[]
  readonly periksa?: (urutan: readonly T[]) => StatusArgumen
  readonly instruksi?: string
  readonly pesan?: Partial<Record<Exclude<StatusArgumen, 'benar'>, string>>
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const PESAN: Record<Exclude<StatusArgumen, 'benar'>, { id: string; en: string }> = {
  'ada-pengecoh': {
    id: 'Ada potongan yang bukan alasan — ia rumus yang dihafal atau langkah yang keliru. Argumenmu harus bisa dipertanggungjawabkan kalimat demi kalimat.',
    en: 'One of the pieces is not a reason — it is a memorized formula or a wrong step. Every sentence of your argument must be justified.',
  },
  kurang: {
    id: 'Argumennya belum lengkap — ada langkah yang dilompati.',
    en: 'The argument is not complete yet — a step was skipped.',
  },
  'urutan-salah': {
    id: 'Semua potongannya tepat, tapi ada kesimpulan yang muncul sebelum alasannya.',
    en: 'All the pieces are right, but a conclusion appears before its reason.',
  },
}

export function ArgumenKelasExercise<T extends string = IdPotonganArgumen>({
  potongan,
  periksa: periksaUrutan = periksaArgumenKelas as unknown as (urutan: readonly T[]) => StatusArgumen,
  instruksi,
  pesan,
  seed = 1,
  onSelesai,
  lang = 'id',
}: ArgumenKelasExerciseProps<T>) {
  const bank = useMemo(() => acakPotongan(potongan, seed), [potongan, seed])
  const [urutan, setUrutan] = useState<T[]>([])
  const [status, setStatus] = useState<StatusArgumen | null>(null)
  const [attempts, setAttempts] = useState(0)
  const selesai = status === 'benar'

  const teksDari = (id: T) => potongan.find((p) => p.id === id)?.teks ?? id

  const periksa = () => {
    setAttempts((a) => a + 1)
    const s = periksaUrutan(urutan)
    setStatus(s)
    if (s === 'benar') onSelesai?.()
  }

  return (
    <div data-struk-argumen-status={selesai ? 'selesai' : 'berjalan'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {instruksi ??
          (lang === 'id'
          ? 'Susun argumen yang membenarkan pembagian dengan k!. Klik potongan sesuai urutan — dan jangan pakai potongan yang bukan alasan.'
          : 'Build the argument that justifies dividing by k!. Click the pieces in order — and leave out any piece that is not a reason.')}
      </p>
      {!selesai && (
        <div className="mb-2 flex flex-col gap-1">
          {bank
            .filter((p) => !urutan.includes(p.id))
            .map((p) => (
              <button
                key={p.id}
                type="button"
                data-potongan={p.id}
                onClick={() => {
                  setStatus(null)
                  setUrutan((u) => [...u, p.id])
                }}
                className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {p.teks}
              </button>
            ))}
        </div>
      )}

      <ol className="mb-2 list-decimal space-y-1 pl-5" data-argumen-tersusun={urutan.join(',')}>
        {urutan.map((id) => (
          <li
            key={id}
            className={
              selesai
                ? 'text-sm text-emerald-700 dark:text-emerald-300'
                : 'text-sm text-slate-700 dark:text-slate-200'
            }
          >
            {teksDari(id)}
          </li>
        ))}
      </ol>

      {!selesai && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={periksa}
            disabled={urutan.length === 0}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {lang === 'id' ? 'Periksa Argumen' : 'Check Argument'}
          </button>
          {urutan.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setUrutan([])
                setStatus(null)
              }}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Ulangi' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {status && status !== 'benar' && (
        <div role="alert" data-umpan-balik={status} className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {pesan?.[status] ?? PESAN[status][lang]} ({attempts} {lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Argumen utuh.' : 'Argument complete.'}
        </div>
      )}
    </div>
  )
}
