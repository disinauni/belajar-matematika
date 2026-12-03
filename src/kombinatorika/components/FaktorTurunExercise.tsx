import { useCallback, useMemo, useState } from 'react'
import {
  acakLangkahFaktorial,
  faktorTurun,
  hitungPermutasiR,
  periksaBentukFaktorial,
  periksaFaktorTurun,
  urutanPilihanTersisa,
} from '../lib/faktorial.js'
import type { BentukFaktorial, StatusFaktorTurun } from '../lib/faktorial.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Instrumen STRUK kom.C13 -- korpus: "menuliskan bentuk faktor-berurutannya
 * lalu menunjukkan ia sama dengan bentuk faktorialnya". Dua fase berurutan:
 *
 * 1. Faktor turun. Bank berisi SELURUH n..1 (bukan cuma r faktor yang
 *    benar), jadi siswa harus memutuskan sendiri kapan BERHENTI -- itulah
 *    yang menyasar miskonsepsi #1 ("tidak bisa memeriksa apakah faktornya
 *    ada r buah"). Beda dari STRUK C11 yang tombol periksanya baru muncul
 *    setelah semua chip terpakai: di sini periksa tersedia sejak klik
 *    pertama, karena "kapan berhenti" adalah keputusan siswa.
 * 2. Bentuk faktorial. Pilih pembilang & penyebut; distraktor penyebut
 *    r! (r <-> n-r tertukar) dan r!(n-r)! (kontaminasi C14, miskonsepsi #3).
 *    Setelah benar, pecahan ditulis lengkap dengan ekor yang saling coret.
 */
export interface FaktorTurunExerciseProps {
  readonly n: number
  readonly r: number
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

interface OpsiPenyebut {
  readonly id: string
  readonly penyebut: readonly number[]
  readonly tex: string
}

export function FaktorTurunExercise({ n, r, seed = 1, onSelesai, lang = 'id' }: FaktorTurunExerciseProps) {
  const bank = useMemo(
    () => acakLangkahFaktorial(urutanPilihanTersisa(n).map((v) => ({ id: String(v), label: String(v) })), seed),
    [n, seed],
  )

  const [klik, setKlik] = useState<number[]>([])
  const [status1, setStatus1] = useState<StatusFaktorTurun | null>(null)
  const [attempts1, setAttempts1] = useState(0)
  const fase1Selesai = status1 === 'benar'

  const [pembilang, setPembilang] = useState<number | null>(null)
  const [penyebutId, setPenyebutId] = useState<string | null>(null)
  const [salah2, setSalah2] = useState(false)
  const [attempts2, setAttempts2] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const opsiPembilang = useMemo(() => [...new Set([n, n - r, r])].sort((a, b) => b - a), [n, r])
  const opsiPenyebut: readonly OpsiPenyebut[] = useMemo(
    () => [
      { id: 'r', penyebut: [r], tex: `${r}!` },
      { id: 'n-r', penyebut: [n - r], tex: `${n - r}!` },
      { id: 'r-dan-n-r', penyebut: [r, n - r], tex: `${r}! \\times ${n - r}!` },
    ],
    [n, r],
  )

  const tambah = useCallback(
    (v: number) => {
      if (fase1Selesai) return
      setStatus1(null)
      setKlik((prev) => (prev.includes(v) ? prev : [...prev, v]))
    },
    [fase1Selesai],
  )

  const ulangi1 = useCallback(() => {
    setKlik([])
    setStatus1(null)
  }, [])

  const periksa1 = useCallback(() => {
    setAttempts1((p) => p + 1)
    setStatus1(periksaFaktorTurun(klik, n, r))
  }, [klik, n, r])

  const periksa2 = useCallback(() => {
    if (pembilang === null || penyebutId === null) return
    const opsi = opsiPenyebut.find((o) => o.id === penyebutId)
    if (!opsi) return
    const bentuk: BentukFaktorial = { pembilang, penyebut: opsi.penyebut }
    setAttempts2((p) => p + 1)
    if (periksaBentukFaktorial(bentuk, n, r)) {
      setSelesai(true)
      setSalah2(false)
      onSelesai?.()
    } else {
      setSalah2(true)
    }
  }, [pembilang, penyebutId, opsiPenyebut, n, r, onSelesai])

  const chip = (aktif: boolean) =>
    aktif
      ? 'rounded border border-blue-400 bg-blue-50 px-2.5 py-1 text-sm text-blue-700 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
      : 'rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'

  const faktor = faktorTurun(n, r)
  const ekor = urutanPilihanTersisa(n - r)
  const texCoret =
    ekor.length > 0
      ? `\\dfrac{${n}!}{${n - r}!} = \\dfrac{${faktor.join(' \\times ')} \\times \\cancel{${ekor.join(' \\times ')}}}{\\cancel{${ekor.join(' \\times ')}}} = ${faktor.join(' \\times ')} = ${hitungPermutasiR(n, r)}`
      : `\\dfrac{${n}!}{0!} = ${faktor.join(' \\times ')} = ${hitungPermutasiR(n, r)}`

  return (
    <div data-struk-permutasi-r-status={selesai ? 'selesai' : fase1Selesai ? 'fase2' : 'fase1'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Ada ${n} orang dan hanya ${r} kursi berderet. Klik cacah pilihan tiap kursi, dari kursi pertama — dan berhenti sendiri saat kursinya habis.`
          : `There are ${n} people and only ${r} seats in a row. Click the number of choices for each seat, from the first — and stop yourself when the seats run out.`}
      </p>

      <div className="mb-2 flex flex-wrap gap-1">
        {bank.map((l) => {
          const v = Number(l.id)
          const dipakai = klik.includes(v)
          return (
            <button
              key={l.id}
              type="button"
              data-faktor={l.id}
              disabled={dipakai || fase1Selesai}
              onClick={() => tambah(v)}
              className={chip(false)}
            >
              {l.label}
            </button>
          )
        })}
      </div>

      <div className="mb-2 min-h-8 rounded border border-slate-200 px-3 py-1.5 dark:border-slate-700" data-faktor-dipilih={klik.join(',')}>
        {klik.length > 0 ? (
          <KatexExpr expr={klik.join(' \\times ')} />
        ) : (
          <span className="text-sm text-slate-400">{lang === 'id' ? 'belum ada faktor' : 'no factors yet'}</span>
        )}
      </div>

      {!fase1Selesai && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={periksa1}
            disabled={klik.length === 0}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {lang === 'id' ? 'Periksa Faktor' : 'Check Factors'}
          </button>
          {klik.length > 0 && (
            <button
              type="button"
              onClick={ulangi1}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Ulangi' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {status1 === 'cacah-salah' && (
        <div role="alert" data-umpan-balik="cacah-salah" className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id'
            ? `Kamu menulis ${klik.length} faktor, padahal hanya ada ${r} kursi — satu faktor untuk tiap kursi. (${attempts1} percobaan)`
            : `You wrote ${klik.length} factors, but there are only ${r} seats — one factor per seat. (${attempts1} attempts)`}
        </div>
      )}
      {status1 === 'urutan-salah' && (
        <div role="alert" data-umpan-balik="urutan-salah" className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id'
            ? `Cacah faktornya sudah tepat, tapi isinya belum. Kursi pertama punya berapa pilihan? (${attempts1} percobaan)`
            : `The number of factors is right, but not the factors themselves. How many choices does the first seat have? (${attempts1} attempts)`}
        </div>
      )}

      {fase1Selesai && (
        <div data-section="struk-fase2" className="mt-4">
          <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
            {lang === 'id'
              ? `Benar — ${r} faktor. Sekarang tulis hasil kali yang SAMA dalam bentuk faktorial: pilih pembilang dan penyebutnya.`
              : `Right — ${r} factors. Now write the SAME product in factorial form: pick the numerator and the denominator.`}
          </p>
          <div className="mb-1 text-xs text-slate-500">{lang === 'id' ? 'Pembilang' : 'Numerator'}</div>
          <div className="mb-2 flex flex-wrap gap-1">
            {opsiPembilang.map((k) => (
              <button key={k} type="button" data-pembilang={k} disabled={selesai} onClick={() => { setPembilang(k); setSalah2(false) }} className={chip(pembilang === k)}>
                <KatexExpr expr={`${k}!`} />
              </button>
            ))}
          </div>
          <div className="mb-1 text-xs text-slate-500">{lang === 'id' ? 'Penyebut' : 'Denominator'}</div>
          <div className="mb-2 flex flex-wrap gap-1">
            {opsiPenyebut.map((o) => (
              <button key={o.id} type="button" data-penyebut={o.id} disabled={selesai} onClick={() => { setPenyebutId(o.id); setSalah2(false) }} className={chip(penyebutId === o.id)}>
                <KatexExpr expr={o.tex} />
              </button>
            ))}
          </div>
          {!selesai && (
            <button
              type="button"
              onClick={periksa2}
              disabled={pembilang === null || penyebutId === null}
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              {lang === 'id' ? 'Periksa Bentuk' : 'Check Form'}
            </button>
          )}
          {salah2 && !selesai && (
            <div role="alert" className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
              {lang === 'id'
                ? `Belum sama dengan ${faktor.join(' × ')}. Tulis pecahannya panjang-panjang di kepala: apa yang harus dicoret? (${attempts2} percobaan)`
                : `Not equal to ${faktor.join(' × ')} yet. Expand the fraction in your head: what has to cancel? (${attempts2} attempts)`}
            </div>
          )}
          {selesai && (
            <div role="status" className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
              <KatexExpr display expr={texCoret} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
