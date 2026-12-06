import { useState } from 'react'
import { putar } from '../lib/melingkar.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C27 (#94). Audit daya tarik: meja berputar sudah terasa seperti
 * mainan, tapi putarannya belum dianimasikan dan tidak ada yang ditebak.
 * Di sini pelajar menebak banyaknya susunan meja, lalu memutar meja yang
 * benar-benar berputar (huruf tetap tegak). Setiap putaran menambah satu
 * bacaan berderet dari kursi atas; setelah n putaran meja kembali ke
 * awal, dan n bacaan itu ternyata satu meja yang sama.
 */
export interface PeragaPutarMejaProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly string[]
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const WARNA = ['fill-rose-500', 'fill-sky-500', 'fill-amber-500', 'fill-emerald-500', 'fill-violet-500', 'fill-slate-500', 'fill-pink-500']
const fakt = (n: number): number => (n <= 1 ? 1 : n * fakt(n - 1))

export function PeragaPutarMeja({ label, pemicu, nama, opsiTebakan, lang = 'id', onDicoba }: PeragaPutarMejaProps) {
  const n = nama.length
  const [r, setR] = useState(0)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const awal = Array.from({ length: n }, (_, i) => i)
  const bacaan = Array.from({ length: Math.min(r, n) + 1 }, (_, i) => putar(awal, -i))
  const dicoba = r >= n
  const sudut = (r * 360) / n
  const baca = (s: readonly number[]) => s.map((o) => nama[o]?.[0]).join('')
  const jawaban = fakt(n) / n

  const putarSekali = () => {
    const baru = r + 1
    setR(baru)
    if (baru === n) onDicoba?.()
  }

  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        data-putar-meja
        disabled={tebakan === null}
        onClick={putarSekali}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span aria-hidden="true">↻</span>
        {lang === 'id' ? 'Putar satu kursi' : 'Turn one seat'}
      </button>
      <span className="text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'putaran' : 'turns'} <b className="tabular-nums" data-putaran={r}>{r}</b>
      </span>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru mejanya bisa diputar.' : 'Guess first, then the table can turn.'}
        </p>
      )}
    </div>
  )

  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === jawaban}
        judul={
          tebakan === jawaban
            ? lang === 'id'
              ? `Tepat: ${jawaban} meja.`
              : `Spot on: ${jawaban} tables.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `Setelah ${n} putaran meja kembali seperti semula, dan ${n} bacaan berderet tadi ternyata satu meja: tidak ada yang bertukar tempat, semuanya hanya bergeser bersama. Setiap meja punya ${n} bacaan seperti itu, jadi ${fakt(n)} susunan berderet terbagi rata menjadi ${fakt(n)} ÷ ${n} = ${jawaban} meja.`
          : `After ${n} turns the table is back where it started, and those ${n} row readings turned out to be one table: nobody swapped places, everyone just moved together. Every table has ${n} readings like that, so the ${fakt(n)} row arrangements split evenly into ${fakt(n)} ÷ ${n} = ${jawaban} tables.`}
      </HasilTebakan>
    ) : undefined

  const c = 75
  return (
    <div data-putar-meja-status={dicoba ? 'kembali' : r} data-bacaan={bacaan.length}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
          <svg viewBox="0 -14 150 164" width={170} height={186} role="img" aria-label={lang === 'id' ? 'meja bundar' : 'round table'}>
            <circle cx={c} cy={c} r="38" className="fill-amber-100 stroke-amber-400 dark:fill-amber-900/30" strokeWidth="1.5" />
            <text x={c} y={-4} textAnchor="middle" className="fill-slate-400 text-[9px]">
              {lang === 'id' ? 'kursi atas' : 'top seat'}
            </text>
            <g style={{ transform: `rotate(${sudut}deg)`, transformOrigin: `${c}px ${c}px` }} className="transition-transform duration-700 ease-in-out motion-reduce:transition-none">
              {awal.map((o) => {
                const t = (2 * Math.PI * o) / n - Math.PI / 2
                const x = c + 52 * Math.cos(t)
                const y = c + 52 * Math.sin(t)
                return (
                  <g key={o} data-orang-meja={nama[o]}>
                    <circle cx={x} cy={y} r="13" className={WARNA[o % WARNA.length]} />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      style={{ transform: `rotate(${-sudut}deg)`, transformOrigin: `${x}px ${y}px` }}
                      className="fill-white text-[12px] font-semibold transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                    >
                      {nama[o]?.[0]}
                    </text>
                  </g>
                )
              })}
            </g>
          </svg>
          <div className="min-w-0 flex-1">
            <div className="mb-1 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'id' ? 'Dibaca searah jarum jam dari kursi atas:' : 'Read clockwise from the top seat:'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {bacaan.slice(0, n).map((s, i) => (
                <span
                  key={i}
                  data-bacaan-meja={baca(s)}
                  className={`rounded-md border px-2 py-1 font-mono text-sm transition duration-500 starting:-translate-y-1 starting:opacity-0 ${
                    dicoba
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-200'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {baca(s)}
                </span>
              ))}
            </div>
            {dicoba && (
              <p className="mt-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                {lang === 'id' ? `Kembali ke ${baca(awal)}: ${n} bacaan, satu meja.` : `Back to ${baca(awal)}: ${n} readings, one table.`}
              </p>
            )}
          </div>
        </div>
      </PanggungPeraga>
    </div>
  )
}
