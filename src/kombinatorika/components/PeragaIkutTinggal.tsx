import { useMemo, useState } from 'react'
import { generateHimpunan } from '../lib/simetri.js'
import { KatexExpr } from './KatexExpr.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C15 (#88). Audit daya tarik: kedua daftar (yang ikut, yang
 * tinggal) sudah penuh sejak awal, jadi tidak ada yang perlu ditebak.
 * Di sini hanya ada SATU tumpukan kartu: setiap kartu adalah satu cara
 * memilih k orang yang ikut mobil, dengan kelima orang tergambar. Pelajar
 * menebak berapa cara memilih yang TINGGAL, lalu saklar memindah sorotan
 * dari yang ikut ke yang tinggal. Tidak ada kartu yang bertambah atau
 * hilang: setiap kartu sudah memuat tepat satu kelompok yang tinggal.
 * Setelah dicoba, k bisa diubah sampai 0 (satu kartu, "semua tinggal").
 */
export interface PeragaIkutTinggalProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly string[]
  readonly kAwal: number
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaIkutTinggal({ label, pemicu, nama, kAwal, opsiTebakan, lang = 'id', onDicoba }: PeragaIkutTinggalProps) {
  const n = nama.length
  const [k, setK] = useState(kAwal)
  const [sorotTinggal, setSorotTinggal] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const kartu = useMemo(() => generateHimpunan(n, k), [n, k])
  const jawaban = generateHimpunan(n, n - kAwal).length

  const ubah = (nyala: boolean) => {
    setSorotTinggal(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const stepBtn =
    'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700'

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={sorotTinggal} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Sorot yang tinggal' : 'Highlight who stays'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {kartu.length}
        </span>{' '}
        {sorotTinggal
          ? lang === 'id'
            ? `cara memilih ${n - k} yang tinggal`
            : `ways to choose ${n - k} who stay`
          : lang === 'id'
            ? `cara memilih ${k} yang ikut`
            : `ways to choose ${k} who go`}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}
        </p>
      )}
      {dicoba && (
        <div className="flex w-full items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <span>{lang === 'id' ? `${n} orang, yang ikut:` : `${n} people, going:`}</span>
          <button type="button" data-pasangan-k-kurang className={stepBtn} disabled={k <= 0} onClick={() => setK(k - 1)}>
            −
          </button>
          <span className="w-5 text-center font-semibold">{k}</span>
          <button type="button" data-pasangan-k-tambah className={stepBtn} disabled={k >= n} onClick={() => setK(k + 1)}>
            +
          </button>
        </div>
      )}
    </div>
  )

  const tepat = tebakan === jawaban
  const hasil =
    dicoba && tebakan !== null ? (
      <div
        data-hasil-tebakan={tepat ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tepat
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tepat
            ? lang === 'id'
              ? `Tepat: ${jawaban}, sama dengan yang ikut.`
              : `Spot on: ${jawaban}, the same as for who goes.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}, sama dengan yang ikut.`
              : `You guessed ${tebakan}; it is ${jawaban}, the same as for who goes.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Tidak ada kartu yang bertambah atau hilang; yang pindah hanya sorotannya. Setiap cara memilih ${kAwal} yang ikut sudah sekaligus menentukan ${n - kAwal} yang tinggal, dan sebaliknya. Satu kartu, dua cara membacanya.`
            : `No card was added or removed; only the highlight moved. Every way of choosing ${kAwal} who go already decides the ${n - kAwal} who stay, and the other way round. One card, two ways to read it.`}
        </p>
      </div>
    ) : undefined

  return (
    <div data-pasangan-k={k} data-sorot={sorotTinggal ? 'tinggal' : 'ikut'} data-baris-kiri={kartu.length}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {kartu.map((h) => {
            const kunci = h.join(',') || 'kosong'
            return (
              <div
                key={kunci}
                data-kartu-pilihan={kunci}
                className="flex flex-col items-center gap-1 rounded-lg border border-slate-200 bg-white px-1 pb-1.5 pt-1 shadow-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex h-11 items-end gap-0.5">
                  {nama.map((nm, i) => {
                    const ikut = h.includes(i)
                    const disorot = ikut !== sorotTinggal
                    return (
                      <span
                        key={nm}
                        title={nm}
                        data-orang-kartu={ikut ? 'ikut' : 'tinggal'}
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-bold transition-all duration-500 motion-reduce:transition-none ${
                          ikut ? '-translate-y-4' : ''
                        } ${
                          disorot
                            ? ikut
                              ? 'bg-blue-500 text-white'
                              : 'bg-amber-500 text-white'
                            : 'bg-slate-100 text-slate-400 ring-1 ring-slate-200 dark:bg-slate-700 dark:text-slate-500 dark:ring-slate-600'
                        }`}
                      >
                        {nm[0]}
                      </span>
                    )
                  })}
                </div>
                <div className="flex w-full justify-between px-1 text-[0.6rem] uppercase tracking-wide text-slate-400">
                  <span className={sorotTinggal ? '' : 'font-semibold text-blue-600 dark:text-blue-300'}>{lang === 'id' ? 'ikut ↑' : 'go ↑'}</span>
                  <span className={sorotTinggal ? 'font-semibold text-amber-600 dark:text-amber-300' : ''}>{lang === 'id' ? 'tinggal' : 'stay'}</span>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-3 text-center">
          <KatexExpr expr={dicoba ? `\\binom{${n}}{${k}} = ${kartu.length} = \\binom{${n}}{${n - k}}` : `\\binom{${n}}{${k}} = ${kartu.length}`} />
        </div>
      </PanggungPeraga>
    </div>
  )
}
