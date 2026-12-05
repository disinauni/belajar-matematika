import { useEffect, useMemo, useState } from 'react'
import { kombinasiKey } from '../lib/kombinasi.js'
import type { Pembatasan } from '../lib/pembatasan.js'
import type { Kombinasi } from '../lib/types.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PohonTumbuh } from './PohonTumbuh.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C07 (#84). Audit daya tarik: momen "pohon jadi tak seragam"
 * terkubur di daftar teks (skor 3 dari 6). Di sini pelajar sendiri yang
 * mendudukkan orang ke kursi, satu kursi per langkah, mengikuti urutan
 * pengisian. Orang yang terlarang tidak bisa dipilih untuk kursi yang
 * melarangnya. Kalau kursi terlarang diisi TERAKHIR, sebagian jalur
 * berakhir buntu: tinggal satu orang, dan justru dialah yang dilarang.
 * Jalur buntu tetap tumbuh di pohon (garis putus-putus merah), jadi
 * ketidakseragaman cabangnya terlihat. Saklar "isi kursi terlarang dulu"
 * membuat setiap level punya banyak pilihan yang sama.
 */
export interface PeragaKursiProps {
  readonly pembatasan: Pembatasan
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  /** Dipanggil saat semua cara duduk yang sah pada satu urutan sudah didapat. */
  readonly onLengkap?: () => void
}

const WARNA_ORANG = ['#f97316', '#8b5cf6', '#10b981'] as const
const X_LEVEL = [4, 28, 52, 76] as const

export type Mode = 'terakhir' | 'dulu'

/** Urutan pengisian kursi: kursi terlarang diisi dulu atau terakhir. */
export function urutanPengisian(p: Pembatasan, mode: Mode): string[] {
  const lain = p.kursi.filter((k) => k !== p.kursiTerlarang)
  return mode === 'dulu' ? [p.kursiTerlarang, ...lain] : [...lain, p.kursiTerlarang]
}

/** Banyak cara duduk sah yang sudah didapat pada satu mode. */
function sahDidapatPada(p: Pembatasan, mode: Mode, didapat: readonly Kombinasi[]): { didapat: number; total: number } {
  const j = jalurDuduk(p, urutanPengisian(p, mode))
  const kb = new Set(j.buntu.map(kombinasiKey))
  return { didapat: didapat.filter((k) => !kb.has(kombinasiKey(k))).length, total: j.sah.length }
}

/** Semua jalur pengisian pada satu urutan kursi: yang sah dan yang buntu. */
export function jalurDuduk(p: Pembatasan, urutanKursi: readonly string[]): { sah: Kombinasi[]; buntu: Kombinasi[] } {
  const n = p.orang.length
  const terlarang = p.orang.indexOf(p.orangTerlarang)
  const posTerlarang = urutanKursi.indexOf(p.kursiTerlarang)
  const sah: Kombinasi[] = []
  const buntu: Kombinasi[] = []
  const susun = (awalan: number[]) => {
    if (awalan.length === n) {
      sah.push(awalan)
      return
    }
    const sisa = Array.from({ length: n }, (_, i) => i).filter((i) => !awalan.includes(i))
    const bolehDi = sisa.filter((i) => !(awalan.length === posTerlarang && i === terlarang))
    // Tidak ada lagi yang boleh duduk di kursi ini: jalur buntu, dicatat dengan orang terakhir yang tersisa.
    if (bolehDi.length === 0) {
      buntu.push([...awalan, ...sisa])
      return
    }
    for (const i of bolehDi) susun([...awalan, i])
  }
  susun([])
  return { sah, buntu }
}

export function PeragaKursi({ pembatasan, label, pemicu, opsiTebakan, lang = 'id', onLengkap }: PeragaKursiProps) {
  const { orang, kursi, orangTerlarang, kursiTerlarang } = pembatasan
  const terlarang = orang.indexOf(orangTerlarang)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [mode, setMode] = useState<Mode>('terakhir')
  const [duduk, setDuduk] = useState<number[]>([])
  const [dapat, setDapat] = useState<Record<Mode, Kombinasi[]>>({ terakhir: [], dulu: [] })
  const [pesan, setPesan] = useState<'buntu' | 'penuh' | null>(null)
  const terkunci = tebakan === null

  const urutanKursi = useMemo(() => urutanPengisian(pembatasan, mode), [pembatasan, mode])
  const semua = useMemo(() => jalurDuduk(pembatasan, urutanKursi), [pembatasan, urutanKursi])
  const totalSah = semua.sah.length
  const kunciBuntu = useMemo(() => new Set(semua.buntu.map(kombinasiKey)), [semua])

  const kursiBerikut = urutanKursi[duduk.length]
  const sisa = orang.map((_, i) => i).filter((i) => !duduk.includes(i))
  const bolehDuduk = (i: number) => !duduk.includes(i) && !(kursiBerikut === kursiTerlarang && i === terlarang)
  const sibuk = pesan !== null

  const catat = (jalur: number[]) =>
    setDapat((d) => (d[mode].some((k) => kombinasiKey(k) === kombinasiKey(jalur)) ? d : { ...d, [mode]: [...d[mode], jalur] }))

  // Setelah semua kursi terisi, atau jalur buntu, catat lalu kosongkan kursi.
  useEffect(() => {
    if (sibuk || terkunci) return
    if (duduk.length === orang.length) {
      catat(duduk)
      setPesan('penuh')
    } else if (duduk.length > 0 && sisa.every((i) => !bolehDuduk(i))) {
      catat([...duduk, ...sisa])
      setPesan('buntu')
    }
  })
  useEffect(() => {
    if (!sibuk) return
    const t = setTimeout(
      () => {
        setDuduk([])
        setPesan(null)
      },
      pesan === 'buntu' ? 1600 : 900,
    )
    return () => clearTimeout(t)
  }, [sibuk, pesan])

  const daun = dapat[mode]
  const sahDidapat = daun.filter((k) => !kunciBuntu.has(kombinasiKey(k))).length
  const lengkap = sahDidapat === totalSah
  const pernahLengkap = (['terakhir', 'dulu'] as const).some((m) => {
    const h = sahDidapatPada(pembatasan, m, dapat[m])
    return h.didapat === h.total
  })
  useEffect(() => {
    if (pernahLengkap && tebakan !== null) onLengkap?.()
  }, [pernahLengkap, tebakan, onLengkap])

  const gantiMode = (dulu: boolean) => {
    setMode(dulu ? 'dulu' : 'terakhir')
    setDuduk([])
    setPesan(null)
  }
  const isiSisanya = () => setDapat((d) => ({ ...d, [mode]: [...semua.sah, ...semua.buntu] }))

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar
        nyala={mode === 'dulu'}
        onUbah={gantiMode}
        nonaktif={terkunci}
        label={lang === 'id' ? `Isi kursi ${kursiTerlarang} dulu` : `Fill the ${kursiTerlarang} seat first`}
      />
      <button
        type="button"
        data-isi-sisanya
        onClick={isiSisanya}
        disabled={terkunci || lengkap}
        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        {lang === 'id' ? 'Isi sisanya' : 'Fill in the rest'}
      </button>
      {terkunci && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru kursinya bisa diisi.' : 'Guess first, then the seats open.'}
        </p>
      )}
    </div>
  )

  const hasil =
    tebakan !== null && pernahLengkap ? (
      <div
        data-hasil-tebakan={tebakan === totalSah ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tebakan === totalSah
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tebakan === totalSah
            ? lang === 'id'
              ? `Tepat: ${totalSah} cara.`
              : `Spot on: ${totalSah} ways.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${totalSah} cara.`
              : `You guessed ${tebakan}; it is ${totalSah} ways.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Kalau kursi ${kursiTerlarang} diisi terakhir, cabangnya tidak seragam: kadang 2 pilihan, kadang 1, dan ada jalur yang buntu karena tinggal ${orangTerlarang}. Hitungan 3 × 2 × 1 = 6 tidak berlaku di pohon seperti itu. Kalau kursi ${kursiTerlarang} diisi dulu, setiap level punya banyak pilihan yang sama: 2 × 2 × 1 = 4.`
            : `If the ${kursiTerlarang} seat is filled last, the branches are not uniform: sometimes 2 options, sometimes 1, and some paths dead-end because only ${orangTerlarang} is left. The count 3 × 2 × 1 = 6 does not hold on a tree like that. If the ${kursiTerlarang} seat is filled first, every level has the same number of options: 2 × 2 × 1 = 4.`}
        </p>
      </div>
    ) : undefined

  return (
    <div data-kursi-mode={mode} data-cara-didapat={sahDidapat}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="flex justify-center gap-3 sm:gap-6">
          {kursi.map((k) => {
            const ke = urutanKursi.indexOf(k)
            const isi = ke < duduk.length ? duduk[ke] : undefined
            const giliran = !terkunci && !sibuk && ke === duduk.length
            const buntuDiSini = pesan === 'buntu' && ke === duduk.length
            return (
              <div key={k} data-kursi={k} className="flex flex-col items-center gap-1">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                    giliran ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                  aria-label={lang === 'id' ? `diisi ke-${ke + 1}` : `filled ${ke + 1}${['st', 'nd', 'rd'][ke] ?? 'th'}`}
                >
                  {ke + 1}
                </span>
                <div
                  className={`relative flex h-16 w-16 items-end justify-center rounded-t-2xl border-4 border-b-0 transition-colors duration-300 ${
                    buntuDiSini
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                      : giliran
                        ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'border-slate-400 bg-slate-50 dark:border-slate-500 dark:bg-slate-900'
                  }`}
                >
                  {isi !== undefined && (
                    <span
                      data-duduk={orang[isi]}
                      className="mb-1 flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white shadow transition duration-500 starting:-translate-y-6 starting:opacity-0 motion-reduce:transition-none"
                      style={{ backgroundColor: WARNA_ORANG[isi % WARNA_ORANG.length] }}
                    >
                      {orang[isi]}
                    </span>
                  )}
                  {buntuDiSini && <span className="mb-4 text-2xl font-bold text-rose-500">?</span>}
                </div>
                <div className="h-1.5 w-20 rounded bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{k}</span>
                {k === kursiTerlarang && (
                  <span className="rounded bg-rose-100 px-1.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
                    {lang === 'id' ? `bukan ${orangTerlarang}` : `not ${orangTerlarang}`}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2" role="group" aria-label={lang === 'id' ? 'Siapa duduk berikutnya?' : 'Who sits next?'}>
          {orang.map((o, i) => (
            <button
              key={o}
              type="button"
              data-orang={o}
              disabled={terkunci || sibuk || !bolehDuduk(i)}
              onClick={() => setDuduk((d) => [...d, i])}
              className="flex items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white py-1 pl-1 pr-3 text-sm font-medium text-slate-800 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-35 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <span className="h-6 w-6 rounded-full" style={{ backgroundColor: WARNA_ORANG[i % WARNA_ORANG.length] }} aria-hidden="true" />
              {o}
            </button>
          ))}
        </div>
        <p aria-live="polite" className={`mt-2 min-h-[2.5rem] text-center text-sm ${pesan === 'buntu' ? 'font-semibold text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>
          {pesan === 'buntu'
            ? lang === 'id'
              ? `Buntu! Tinggal ${orangTerlarang}, padahal ${orangTerlarang} tidak mau di kursi ${kursiTerlarang}.`
              : `Dead end! Only ${orangTerlarang} is left, and ${orangTerlarang} will not take the ${kursiTerlarang} seat.`
            : pesan === 'penuh'
              ? lang === 'id'
                ? 'Semua kursi terisi. Satu cara dicatat di pohon.'
                : 'Every seat is taken. One way is recorded on the tree.'
              : !terkunci && kursiBerikut
                ? lang === 'id'
                  ? `Siapa duduk di kursi ${kursiBerikut}?`
                  : `Who sits in the ${kursiBerikut} seat?`
                : ''}
        </p>

        <div className="mt-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <PohonTumbuh
            key={mode}
            kategori={[]}
            daftarSiswa={daun}
            labelSimpul={(a) => orang[a[a.length - 1] ?? 0] ?? ''}
            daunBuntu={(k) => kunciBuntu.has(kombinasiKey(k))}
            judulLevel={urutanKursi}
            tinggiBaris={30}
            xLevel={X_LEVEL}
            hitungGaris={false}
            teksKosong={lang === 'id' ? 'Setiap kali semua kursi terisi, satu jalur tumbuh di sini.' : 'Every time all the seats are filled, one path grows here.'}
            lang={lang}
          />
        </div>
      </PanggungPeraga>
    </div>
  )
}
