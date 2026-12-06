import { useState } from 'react'
import { KatexExpr } from './KatexExpr.js'
import { PanggungPeraga } from './PanggungPeraga.js'

/**
 * Panggung C12 (#88). Audit daya tarik: menebak 0! adalah kejutan nyata,
 * tapi tangganya sudah lengkap sebelum pertanyaannya diajukan. Di sini
 * pelajar menebak dulu (0, 1, atau "tidak ada artinya"), lalu menuruni
 * tangga satu anak tangga per klik, mulai dari 5! = 120. Setiap langkah
 * turun ditulis sebagai pembagian, n! ÷ n = (n−1)!, aturan n! = n × (n−1)!
 * yang dibaca terbalik. Anak tangga terakhir, 1! ÷ 1, tidak bisa lain
 * selain 1: tangganya sendiri yang menjawab, bukan kesepakatan.
 */
export interface PeragaTanggaTurunProps {
  readonly label: string
  readonly pemicu: string
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

type Pilihan = 'nol' | 'satu' | 'tak-ada'
const PUNCAK = 5
const fakt = (n: number): number => (n <= 1 ? 1 : n * fakt(n - 1))

export function PeragaTanggaTurun({ label, pemicu, lang = 'id', onDicoba }: PeragaTanggaTurunProps) {
  const [tebakan, setTebakan] = useState<Pilihan | null>(null)
  const [turun, setTurun] = useState(0)
  const sampai = turun >= PUNCAK

  const opsi: { id: Pilihan; teks: string }[] = [
    { id: 'nol', teks: '0' },
    { id: 'satu', teks: '1' },
    { id: 'tak-ada', teks: lang === 'id' ? 'tidak ada artinya' : 'meaningless' },
  ]

  const turunSatu = () => {
    if (tebakan === null || sampai) return
    const baru = turun + 1
    setTurun(baru)
    if (baru >= PUNCAK) onDicoba?.()
  }

  const tebakanUi = (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-slate-700 dark:text-slate-300">0! =</span>
      {opsi.map((o) => (
        <button
          key={o.id}
          type="button"
          data-tebak-pilihan={o.id}
          aria-pressed={tebakan === o.id}
          disabled={tebakan !== null}
          onClick={() => setTebakan(o.id)}
          className={`min-w-10 rounded-full border-2 px-3 py-1 text-sm font-semibold transition ${
            tebakan === o.id
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-indigo-300 bg-white text-indigo-700 hover:border-indigo-500 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-300'
          }`}
        >
          {o.teks}
        </button>
      ))}
    </div>
  )

  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        data-turun
        disabled={tebakan === null || sampai}
        onClick={turunSatu}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span aria-hidden="true">↓</span>
        {lang === 'id' ? 'Turun satu anak tangga' : 'Step down one stair'}
      </button>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru tangganya bisa dituruni.' : 'Guess first, then you can walk down the stairs.'}
        </p>
      )}
    </div>
  )

  const tepat = tebakan === 'satu'
  const hasil =
    sampai && tebakan !== null ? (
      <div
        data-hasil-tebakan={tepat ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tepat
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tepat ? (lang === 'id' ? 'Tepat: 0! = 1.' : 'Spot on: 0! = 1.') : lang === 'id' ? 'Ternyata 0! = 1.' : 'It turns out 0! = 1.'}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? 'Setiap anak tangga turun berarti membagi dengan bilangannya sendiri: 120 ÷ 5, 24 ÷ 4, 6 ÷ 3, 2 ÷ 2. Langkah terakhir 1! ÷ 1, dan 1 ÷ 1 tidak bisa lain selain 1.'
            : 'Every step down means dividing by its own number: 120 ÷ 5, 24 ÷ 4, 6 ÷ 3, 2 ÷ 2. The last step is 1! ÷ 1, and 1 ÷ 1 cannot be anything but 1.'}
          {tebakan === 'nol' &&
            (lang === 'id'
              ? ' Kalau 0! = 0, naik satu anak tangga memberi 1! = 1 × 0 = 0, dan seluruh tangga di atasnya runtuh menjadi 0.'
              : ' If 0! were 0, stepping back up would give 1! = 1 × 0 = 0, and the whole staircase above would collapse to 0.')}
          {tebakan === 'tak-ada' &&
            (lang === 'id'
              ? ' Tangganya tidak berhenti di 1!: aturan yang sama masih bisa diterapkan satu langkah lagi, dan hasilnya sebuah bilangan biasa.'
              : ' The staircase does not stop at 1!: the same rule still applies one more step, and it gives an ordinary number.')}
        </p>
      </div>
    ) : undefined

  return (
    <div data-tangga-turun={turun} data-tangga-direveal={sampai}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={tebakanUi} kontrol={kontrol} hasil={hasil}>
        <div className="flex flex-col gap-1.5">
          {Array.from({ length: turun + 1 }, (_, i) => {
            const n = PUNCAK - i
            const akhir = n === 0
            const expr =
              i === 0
                ? `${n}! = ${fakt(n)}`
                : `${n}! = \\dfrac{${n + 1}!}{${n + 1}} = \\dfrac{${fakt(n + 1)}}{${n + 1}} = ${fakt(n)}`
            return (
              <div
                key={n}
                data-anak-tangga={`${n}!`}
                className={`rounded-lg border px-3 py-2 transition duration-500 starting:-translate-y-2 starting:opacity-0 motion-reduce:transition-none ${
                  akhir
                    ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/30'
                    : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'
                }`}
                style={{ marginLeft: `${i * 6}%` }}
              >
                <KatexExpr expr={expr} />
              </div>
            )
          })}
          {!sampai && (
            <div
              className="rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-400 dark:border-slate-600"
              style={{ marginLeft: `${(turun + 1) * 6}%` }}
            >
              {PUNCAK - turun - 1}! = ?
            </div>
          )}
        </div>
      </PanggungPeraga>
    </div>
  )
}
