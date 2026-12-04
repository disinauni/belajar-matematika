import { useState } from 'react'
import { periksaUrutanBerpikir } from '../lib/empat-kasus.js'
import type { Keputusan, KunciStruk, Langkah, StatusUrutanBerpikir } from '../lib/empat-kasus.js'

/**
 * Instrumen STRUK kom.C26 -- korpus: "menjawab dua pertanyaan identitas
 * sebelum memilih rumus (menilai urutan berpikirnya, bukan hasilnya --
 * satu-satunya instrumen murah yang menyentuh isi node)". Semua pilihan
 * terbuka sejak awal; komponen MENCATAT urutan keputusan. Memilih rumus
 * sebelum kedua pertanyaan identitas dijawab ditolak walau rumusnya benar,
 * dan catatannya dikosongkan.
 */
export interface OpsiLangkah {
  readonly langkah: Langkah
  readonly tanya: string
  readonly opsi: readonly { readonly id: string; readonly teks: string }[]
}

export interface UrutanBerpikirExerciseProps {
  readonly situasi: string
  readonly langkah: readonly OpsiLangkah[]
  readonly kunci: KunciStruk
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const PESAN: Record<Exclude<StatusUrutanBerpikir, 'benar'>, string> = {
  'rumus-duluan': 'Rumusnya dipilih sebelum kedua pertanyaan identitas dijawab. Mungkin tebakannya kebetulan benar — tapi justru itu kebiasaan yang ingin dihentikan lesson ini. Ulangi: objek dulu, kotak dulu, baru rumus.',
  'identitas-salah': 'Ada jawaban identitas yang belum tepat. Tanyakan: kalau dua objek ditukar, apakah hasilnya berubah? Kalau dua kotak ditukar?',
  'rumus-salah': 'Pertanyaan identitasnya sudah benar, tapi rumusnya belum cocok dengan sel matriks itu.',
  'belum-lengkap': 'Masih ada pertanyaan yang belum dijawab.',
}

const PESAN_EN: Record<Exclude<StatusUrutanBerpikir, 'benar'>, string> = {
  'rumus-duluan': 'The formula was chosen before both identity questions were answered. The guess may happen to be right — but that is exactly the habit this lesson wants to break. Start again: objects first, boxes next, and only then the formula.',
  'identitas-salah': 'One of the identity answers is not right yet. Ask: if two objects are swapped, does the result change? And if two boxes are swapped?',
  'rumus-salah': 'The identity questions are right, but the formula does not match that cell of the matrix yet.',
  'belum-lengkap': 'Some questions have not been answered yet.',
}

export function UrutanBerpikirExercise({ situasi, langkah, kunci, onSelesai, lang = 'id' }: UrutanBerpikirExerciseProps) {
  const [log, setLog] = useState<readonly Keputusan[]>([])
  const [status, setStatus] = useState<StatusUrutanBerpikir | null>(null)
  const selesai = status === 'benar'
  const nilai = (l: Langkah) => [...log].reverse().find((d) => d.langkah === l)?.nilai

  return (
    <div data-struk-urutan-status={selesai ? 'selesai' : 'berjalan'} data-log-urutan={log.map((d) => d.langkah).join(',')}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{situasi}</p>
      <div className="space-y-2">
        {langkah.map((l) => (
          <div key={l.langkah}>
            <div className="mb-1 text-xs text-slate-500">{l.tanya}</div>
            <div className="flex flex-wrap gap-1">
              {l.opsi.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  data-keputusan={`${l.langkah}-${o.id}`}
                  disabled={selesai}
                  onClick={() => {
                    setStatus(null)
                    setLog((x) => [...x, { langkah: l.langkah, nilai: o.id }])
                  }}
                  className={nilai(l.langkah) === o.id ? 'rounded border border-blue-500 bg-blue-50 px-2 py-1 text-sm text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'rounded border border-slate-300 px-2 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'}
                >
                  {o.teks}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {!selesai && (
        <button
          type="button"
          disabled={log.length === 0}
          onClick={() => {
            const s = periksaUrutanBerpikir(log, kunci)
            setStatus(s)
            if (s === 'rumus-duluan') setLog([])
            if (s === 'benar') onSelesai?.()
          }}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      )}
      {status && status !== 'benar' && (
        <div role="alert" data-urutan-hasil={status} className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {(lang === 'id' ? PESAN : PESAN_EN)[status]}
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Urutan berpikirnya tepat: identitas objek, identitas kotak, baru rumus — dan rumusnya mengikuti dari sel matriksnya.' : 'The order of thinking is right: the identity of the objects, the identity of the boxes, and only then the formula — and the formula follows from its cell in the matrix.'}
        </div>
      )}
    </div>
  )
}
