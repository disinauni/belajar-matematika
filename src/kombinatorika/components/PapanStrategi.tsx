import { useState } from 'react'
import { totalJalur } from '../lib/strategi.js'
import type { Langkah } from '../lib/strategi.js'

/**
 * Papan strategi kom.C28 -- korpus: "satu soal, tiga jalur penyelesaian
 * bersanding yang bisa dijalankan siswa bergantian, dengan cacah langkah
 * masing-masing. Ketiganya bermuara ke bilangan yang sama, dan itu bukan
 * kebetulan melainkan C17." Tiap kolom dijalankan langkah demi langkah;
 * total berjalan dan penghitung langkah tampil hidup.
 */
export interface KolomJalur {
  readonly id: string
  readonly judul: string
  readonly langkah: readonly Langkah[]
}

export function PapanStrategi({
  jalur,
  onSemuaSelesai,
  terkunci = false,
  lang = 'id',
}: {
  jalur: readonly KolomJalur[]
  onSemuaSelesai?: () => void
  /** Tombol langkah terkunci (panggung C28 #94: sebelum menebak). */
  terkunci?: boolean
  lang?: 'id' | 'en'
}) {
  const [maju, setMaju] = useState<Readonly<Record<string, number>>>({})
  const selesai = (j: KolomJalur) => (maju[j.id] ?? 0) >= j.langkah.length
  const semua = jalur.every(selesai)
  return (
    <div data-papan-selesai={String(semua)}>
      <div className={`grid grid-cols-1 gap-2 ${jalur.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {jalur.map((j) => {
          const k = maju[j.id] ?? 0
          const tampil = j.langkah.slice(0, k)
          return (
            <div key={j.id} data-jalur={j.id} data-langkah-jalan={k} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="mb-1 text-sm font-medium text-slate-800 dark:text-slate-100">{j.judul}</div>
              <ol className="mb-1 min-h-12 list-decimal space-y-0.5 pl-4 font-mono text-[11px] text-slate-700 dark:text-slate-200">
                {tampil.map((l, i) => (
                  <li key={i}>{l.teks.replace(/\^(\d+)/g, (_, d: string) => d.split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join(''))}</li>
                ))}
              </ol>
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>
                  {lang === 'id' ? 'langkah' : 'steps'} {k}/{j.langkah.length} · {lang === 'id' ? 'total' : 'total'} <b data-total-jalur={totalJalur(tampil)}>{totalJalur(tampil)}</b>
                </span>
                {!selesai(j) && (
                  <button
                    type="button"
                    data-jalankan-jalur={j.id}
                    disabled={terkunci}
                    onClick={() => {
                      const baru = { ...maju, [j.id]: k + 1 }
                      setMaju(baru)
                      if (jalur.every((x) => (baru[x.id] ?? 0) >= x.langkah.length)) onSemuaSelesai?.()
                    }}
                    className="rounded bg-blue-600 px-2 py-0.5 text-xs text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {lang === 'id' ? 'langkah berikut' : 'next step'}
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
      {semua && (
        <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
          {lang === 'id'
            ? `Semua jalur berakhir di ${totalJalur(jalur[0]?.langkah ?? [])}. Bukan kebetulan: ini C17 — dua cara mencacah himpunan yang sama wajib bertemu. Kalau tidak bertemu, salah satunya salah; itulah satu-satunya pemeriksa mandiri yang kamu punya.`
            : `All paths end at ${totalJalur(jalur[0]?.langkah ?? [])}. Not a coincidence: this is C17 — two ways of counting the same set must agree. If they do not, one of them is wrong; that is the only self-check you have.`}
        </p>
      )}
    </div>
  )
}
