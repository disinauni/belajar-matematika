import { useState } from 'react'
import type { ReactNode } from 'react'
import { KatexExpr } from './KatexExpr.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C11 dan C13 (#88). Audit daya tarik: mengisi kursi sudah terasa
 * fisik, tapi tanpa kejutan; hasil kalinya hanya tertulis. Di sini pelajar
 * menebak dulu, lalu mendudukkan orang satu per satu, dan di bawah kursi
 * tumbuh "ladang" titik: setiap titik adalah satu cara mengisi kursi yang
 * sudah terisi. Kursi baru memecah SETIAP titik menjadi sebanyak pilihan
 * yang tersisa (4 -> 12 -> 24), jadi perkaliannya terlihat sebagai
 * percabangan, dan satu titik yang disorot adalah susunan pilihan pelajar
 * sendiri, satu di antara semuanya.
 *
 * C13: r < n kursi, orang yang tak kebagian kursi tetap terlihat abu-abu,
 * bentuk n!/(n−r)! ditulis setelah penuh, dan banyak kursi bisa diubah
 * setelah percobaan pertama.
 */
export interface PeragaDudukBerurutanProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly string[]
  readonly r: number
  readonly opsiTebakan: readonly number[]
  readonly tampilkanBentukFaktorial?: boolean
  /** Stepper banyak kursi, terbuka setelah kursi pertama kali penuh. */
  readonly bisaUbahR?: boolean
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const kaliTex = (f: readonly number[]) => f.join(' \\times ')
const ARAH = ['flex-row flex-wrap justify-center gap-2', 'flex-col gap-1', 'flex-row gap-1', 'flex-col gap-0.5', 'flex-row gap-0.5']

export function PeragaDudukBerurutan({
  label,
  pemicu,
  nama,
  r: rAwal,
  opsiTebakan,
  tampilkanBentukFaktorial = false,
  bisaUbahR = false,
  lang = 'id',
  onDicoba,
}: PeragaDudukBerurutanProps) {
  const n = nama.length
  const [r, setR] = useState(rAwal)
  const [terisi, setTerisi] = useState<readonly string[]>([])
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const penuh = terisi.length >= r
  const tersedia = nama.filter((x) => !terisi.includes(x))
  const faktor = terisi.map((_, i) => n - i)
  const produk = faktor.reduce((a, b) => a * b, 1)
  const jawaban = Array.from({ length: rAwal }, (_, i) => n - i).reduce((a, b) => a * b, 1)

  const isi = (x: string) => {
    if (penuh || tebakan === null) return
    const baru = [...terisi, x]
    setTerisi(baru)
    if (baru.length >= r && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const ubahR = (v: number) => {
    setR(Math.max(1, Math.min(n, v)))
    setTerisi([])
  }

  // Ladang titik: pohon semua cara mengisi kursi yang sudah terisi, dipotong
  // di kedalaman terisi.length. Daunnya titik; jalur pilihan pelajar disorot.
  const ladang = (level: number, jalur: readonly string[]): ReactNode => {
    const diJalur = jalur.every((x, i) => terisi[i] === x)
    if (level === terisi.length)
      return (
        <span
          key={jalur.join('>')}
          data-titik-cara={diJalur ? 'pilihanmu' : ''}
          className={`block rounded-full transition-transform duration-500 starting:scale-0 motion-reduce:transition-none ${
            diJalur ? 'h-3.5 w-3.5 bg-amber-500 ring-2 ring-amber-300 dark:ring-amber-700' : 'h-2.5 w-2.5 bg-indigo-400 dark:bg-indigo-500'
          }`}
        />
      )
    const sisa = nama.filter((x) => !jalur.includes(x))
    return (
      <div
        key={jalur.join('>') || 'akar'}
        className={`flex items-center ${ARAH[level] ?? 'flex-row gap-0.5'} ${
          level === 0 ? '' : level === 1 ? 'rounded border border-slate-200 p-1 dark:border-slate-700' : ''
        }`}
      >
        {sisa.map((x) => ladang(level + 1, [...jalur, x]))}
      </div>
    )
  }

  const ekspresi = (() => {
    if (terisi.length === 0) return []
    if (tampilkanBentukFaktorial && penuh) {
      const s = n - r
      const abu = Array.from({ length: s }, (_, i) => s - i)
      const abuTex = s > 0 ? `\\textcolor{gray}{${kaliTex(abu)}}` : '\\textcolor{gray}{1}'
      const pembilang = s > 0 ? `${kaliTex(faktor)} \\times ${abuTex}` : kaliTex(faktor)
      return [`${kaliTex(faktor)} = ${produk}`, `= \\dfrac{${pembilang}}{${abuTex}} = \\dfrac{${n}!}{${s}!}`]
    }
    return [terisi.length === 1 ? kaliTex(faktor) : `${kaliTex(faktor)} = ${produk}`]
  })()

  const stepBtn =
    'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700'

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-1.5">
        {tersedia.map((x) => (
          <button
            key={x}
            type="button"
            data-chip-nama={x}
            disabled={tebakan === null || penuh}
            onClick={() => isi(x)}
            className="rounded-full border-2 border-indigo-300 bg-white px-3 py-1 text-sm font-medium text-indigo-800 transition hover:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200"
          >
            {x}
          </button>
        ))}
      </div>
      <button
        type="button"
        data-ulangi-duduk
        disabled={terisi.length === 0}
        onClick={() => setTerisi([])}
        className="text-sm text-slate-600 underline hover:text-slate-900 disabled:opacity-40 dark:text-slate-400 dark:hover:text-white"
      >
        {lang === 'id' ? 'Kosongkan kursi' : 'Empty the seats'}
      </button>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru orangnya bisa didudukkan.' : 'Guess first, then you can seat people.'}
        </p>
      )}
      {bisaUbahR && dicoba && (
        <div className="flex w-full items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <span>{lang === 'id' ? `${n} orang, kursi:` : `${n} people, seats:`}</span>
          <button type="button" data-r-kurang className={stepBtn} disabled={r <= 1} onClick={() => ubahR(r - 1)}>
            −
          </button>
          <span data-r-peraga={r} className="w-6 text-center font-semibold">
            {r}
          </span>
          <button type="button" data-r-tambah className={stepBtn} disabled={r >= n} onClick={() => ubahR(r + 1)}>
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
              ? `Tepat: ${jawaban} cara.`
              : `Spot on: ${jawaban} ways.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Setiap kursi baru memecah setiap titik menjadi sebanyak orang yang belum duduk: ${Array.from({ length: rAwal }, (_, i) => n - i).join(', lalu ')}. Titik jingga adalah susunanmu, satu di antara ${jawaban}.${tebakan === n * n ? ` Tebakan ${tebakan} = ${n} × ${n} menganggap setiap kursi masih punya ${n} pilihan, padahal pilihannya menyusut.` : ''}`
            : `Every new seat splits every dot into as many people as are still standing: ${Array.from({ length: rAwal }, (_, i) => n - i).join(', then ')}. The orange dot is your arrangement, one of ${jawaban}.${tebakan === n * n ? ` A guess of ${tebakan} = ${n} × ${n} assumes every seat still has ${n} choices, but the choices shrink.` : ''}`}
        </p>
      </div>
    ) : undefined

  return (
    <div data-kursi-terisi={terisi.length} data-kursi-total={r} data-cara-sejauh-ini={produk}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="flex flex-wrap items-end justify-center gap-2">
          {Array.from({ length: r }, (_, i) => (
            <div key={i} className="flex flex-col items-center gap-1" data-kursi-index={i}>
              <span className="h-4 text-xs text-slate-500 dark:text-slate-400">
                {i < terisi.length ? `${n - i} ${lang === 'id' ? 'pilihan' : 'choices'}` : ''}
              </span>
              <div
                data-kursi-isi={terisi[i] ?? ''}
                className={
                  i < terisi.length
                    ? 'flex h-11 w-14 items-center justify-center rounded-t-xl border-2 border-b-4 border-indigo-400 bg-indigo-50 text-sm font-semibold text-indigo-800 transition duration-300 starting:translate-y-2 starting:opacity-0 dark:border-indigo-500 dark:bg-indigo-900/40 dark:text-indigo-100'
                    : 'flex h-11 w-14 items-center justify-center rounded-t-xl border-2 border-b-4 border-dashed border-slate-300 text-xs text-slate-400 dark:border-slate-600'
                }
              >
                {terisi[i] ?? `${lang === 'id' ? 'kursi' : 'seat'} ${i + 1}`}
              </div>
            </div>
          ))}
          {tampilkanBentukFaktorial && penuh && (
            <div data-luar-barisan={tersedia.length} className="ml-1 flex flex-col items-center gap-1 border-l border-dashed border-slate-300 pl-2 dark:border-slate-600">
              <span className="h-4 text-xs text-slate-400">{lang === 'id' ? `tak kebagian (${tersedia.length})` : `no seat (${tersedia.length})`}</span>
              <div className="flex h-11 items-center gap-1">
                {tersedia.length === 0 ? (
                  <span className="text-sm italic text-slate-400">{lang === 'id' ? 'tidak ada' : 'none'}</span>
                ) : (
                  tersedia.map((x) => (
                    <span key={x} data-nama-luar={x} className="rounded bg-slate-100 px-1.5 py-1 text-xs text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                      {x}
                    </span>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div data-ladang-cara className="flex min-h-6 items-center justify-center">
            {ladang(0, [])}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {produk}
            </span>{' '}
            {terisi.length === 0
              ? lang === 'id'
                ? 'cara: belum ada yang duduk'
                : 'way: nobody is seated yet'
              : lang === 'id'
                ? 'cara mengisi kursi sejauh ini'
                : 'ways to fill the seats so far'}
          </p>
          {ekspresi.map((e) => (
            <div key={e} data-ekspresi-kursi className="max-w-full overflow-x-auto">
              <KatexExpr display expr={e} />
            </div>
          ))}
        </div>
      </PanggungPeraga>
    </div>
  )
}
