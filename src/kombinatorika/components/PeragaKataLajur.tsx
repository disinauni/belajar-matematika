import { useMemo, useState } from 'react'
import { hurufKata, indeksSalinan, kelompokkanSusunanKata } from '../lib/objek-identik.js'
import type { Kombinasi } from '../lib/types.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C16 (#86). Audit daya tarik: subskrip hilang dan baris jadi
 * kembar, tanpa gerak. Di sini setiap susunan salinan huruf (A₁A₂A₃B, ...)
 * adalah kartu. Pelajar menebak dulu; saat saklar "Salinan dibedakan"
 * dimatikan, angka kecilnya memudar dan kartu yang kini terbaca sama
 * meluncur ke satu lajur. Kata pembuka AAAB: tiga salinan A memberi lajur
 * berisi 6, bukan 3, jadi tebakan "bagi dengan banyaknya" (24 ÷ 3 = 8)
 * langsung kelihatan meleset. Setelah dicoba, kata lain bisa dipilih untuk
 * membandingkan (AABB: 2! × 2! = 4 = 2 × 2, kesalahan yang tak ketahuan).
 */
export interface PeragaKataLajurProps {
  readonly label: string
  readonly pemicu: string
  readonly pilihanKata: readonly string[]
  readonly kataAwal: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const WARNA = [
  'text-blue-700 dark:text-blue-300',
  'text-amber-700 dark:text-amber-300',
  'text-emerald-700 dark:text-emerald-300',
  'text-fuchsia-700 dark:text-fuchsia-300',
]

export function PeragaKataLajur({ label, pemicu, pilihanKata, kataAwal, opsiTebakan, lang = 'id', onDicoba }: PeragaKataLajurProps) {
  const [kata, setKata] = useState(kataAwal)
  const [dibedakan, setDibedakan] = useState(true)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const huruf = useMemo(() => hurufKata(kata), [kata])
  const salinan = useMemo(() => indeksSalinan(kata), [kata])
  const semua = useMemo(() => kelompokkanSusunanKata(kata, false).map((g) => g.anggota[0] as Kombinasi), [kata])
  const kelompok = useMemo(() => kelompokkanSusunanKata(kata, true), [kata])
  const warnaHuruf = useMemo(() => {
    const hitung = new Map<string, number>()
    for (const h of huruf) hitung.set(h, (hitung.get(h) ?? 0) + 1)
    const m = new Map<string, string>()
    let i = 0
    for (const [h, c] of hitung) if (c >= 2) m.set(h, WARNA[i++ % WARNA.length] as string)
    return m
  }, [huruf])

  const akhirAwal = kelompokkanSusunanKata(kataAwal, true).length
  const semuaAwal = kelompokkanSusunanKata(kataAwal, false).length
  const ukuranAwal = semuaAwal / akhirAwal

  const tulis = (s: Kombinasi) => (
    <span className="font-mono text-sm tracking-tight">
      {s.map((i, j) => {
        const h = huruf[i] as string
        const w = warnaHuruf.get(h)
        return (
          <span key={j} className={w ? `font-semibold ${w}` : 'text-slate-800 dark:text-slate-100'}>
            {h}
            {w && (
              <sub
                className={`inline-block overflow-hidden align-baseline transition-[max-width,opacity] duration-500 motion-reduce:transition-none ${dibedakan ? 'max-w-[1ch] opacity-100' : 'max-w-0 opacity-0'}`}
              >
                {salinan[i]}
              </sub>
            )}
          </span>
        )
      })}
    </span>
  )

  const ubah = (nyala: boolean) => {
    setDibedakan(nyala)
    if (!nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar
        nyala={dibedakan}
        onUbah={ubah}
        nonaktif={tebakan === null}
        label={lang === 'id' ? 'Salinan huruf dibedakan' : 'Letter copies count'}
      />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {dibedakan ? semua.length : kelompok.length}
        </span>{' '}
        {lang === 'id' ? 'susunan berbeda' : 'different arrangements'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}
        </p>
      )}
      {dicoba && (
        <div className="flex w-full flex-wrap items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
          {lang === 'id' ? 'Coba kata lain:' : 'Try another word:'}
          {pilihanKata.map((w) => (
            <button
              key={w}
              type="button"
              data-pilih-kata={w}
              aria-pressed={w === kata}
              onClick={() => setKata(w)}
              className={
                w === kata
                  ? 'rounded border border-indigo-400 bg-indigo-50 px-2.5 py-1 font-mono text-sm text-indigo-800 dark:border-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-200'
                  : 'rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }
            >
              {w}
            </button>
          ))}
        </div>
      )}
    </div>
  )

  const tepat = tebakan === akhirAwal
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
              ? `Tepat: ${semuaAwal} → ${akhirAwal}.`
              : `Spot on: ${semuaAwal} → ${akhirAwal}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${akhirAwal}.`
              : `You guessed ${tebakan}; it is ${akhirAwal}.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Setiap lajur ${kataAwal} berisi ${ukuranAwal} kartu, bukan 3: tiga salinan A bisa saling bertukar tempat dengan 3 × 2 × 1 = ${ukuranAwal} cara, dan semua cara itu sekarang terbaca sama.${tebakan === semuaAwal / 3 ? ` Tebakan ${tebakan} datang dari membagi dengan 3, banyaknya A, padahal yang dihitung adalah cara menukarnya.` : ''}`
            : `Each ${kataAwal} lane holds ${ukuranAwal} cards, not 3: three copies of A can swap places in 3 × 2 × 1 = ${ukuranAwal} ways, and all of those now read the same.${tebakan === semuaAwal / 3 ? ` A guess of ${tebakan} comes from dividing by 3, the number of A's, but what counts is the number of ways to swap them.` : ''}`}
        </p>
      </div>
    ) : undefined

  return (
    <div data-kata-peraga={kata} data-identik={dibedakan ? 'tidak' : 'ya'} data-jumlah-kelompok-kata={dibedakan ? semua.length : kelompok.length}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <KisiKelompok
          key={kata}
          kartu={semua.map((s) => ({ kunci: s.join(','), isi: tulis(s) }))}
          kelompok={kelompok.map((g) => g.anggota.map((s) => s.join(',')))}
          kumpul={!dibedakan}
          kolomLepas={huruf.length <= 3 ? 3 : 4}
          kolomKumpul={Math.min(kelompok.length, 4)}
          judulKelompok={(g) => (
            <>
              <span className="font-mono">{kelompok[g]?.kata}</span>
              <span className="rounded-full bg-indigo-600 px-1.5 text-[0.65rem] font-bold text-white">×{kelompok[g]?.anggota.length}</span>
            </>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
