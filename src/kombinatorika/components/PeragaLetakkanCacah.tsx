import { useState } from 'react'
import { CACAH, PENANDA, apit, banyakAngka, teksLabel } from '../lib/garis-log.js'
import { GarisLogBerpenanda } from './GarisLogBerpenanda.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C37 (#100). Audit daya tarik: 20! di antara atom dan molekul
 * adalah kejutan skala yang nyata, tapi titiknya sudah terpasang sebelum
 * ditanya. Di sini garis hanya memuat penanda; pelajar menebak di selang
 * mana 20! jatuh, lalu menekan "Letakkan 20!" dan titiknya meluncur dari
 * 10⁰ ke tempatnya.
 */
export interface PeragaLetakkanCacahProps {
  readonly label: string
  readonly pemicu: string
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const SASARAN = CACAH.find((c) => c.id === 'f20')!
/** Selang antar penanda yang ditawarkan sebagai tebakan, sebagai pasangan id penanda. */
const SELANG = [
  ['tahun', 'bumi'],
  ['bumi', 'semesta-detik'],
  ['garam', 'air'],
  ['air', 'atom'],
] as const

export function PeragaLetakkanCacah({ label, pemicu, lang = 'id', onDicoba }: PeragaLetakkanCacahProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [diletakkan, setDiletakkan] = useState(false)
  const [dicoba, setDicoba] = useState(false)
  const { bawah, atas } = apit(SASARAN.log10)
  const jawaban = `${bawah?.id}|${atas?.id}`
  const nama = (id: string) => teksLabel(PENANDA.find((p) => p.id === id)!, lang)

  const letakkan = () => {
    setDiletakkan(true)
    // Hasil muncul setelah titiknya sampai.
    setTimeout(() => {
      setDicoba(true)
      onDicoba?.()
    }, 1100)
  }

  const opsi = SELANG.map(([a, b]) => ({
    id: `${a}|${b}`,
    teks: lang === 'id' ? `antara ${nama(a)} dan ${nama(b)}` : `between ${nama(a)} and ${nama(b)}`,
  }))

  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        data-letakkan
        disabled={tebakan === null || diletakkan}
        onClick={letakkan}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {lang === 'id' ? 'Letakkan 20!' : 'Place 20!'}
      </button>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru 20! bisa diletakkan.' : 'Guess first, then 20! can be placed.'}</p>
      )}
    </div>
  )

  const tepat = tebakan === jawaban
  const hasil =
    dicoba && tebakan !== null && bawah && atas ? (
      <HasilTebakan
        tepat={tepat}
        judul={
          tepat
            ? lang === 'id'
              ? `Tepat: antara ${bawah.teks} dan ${atas.teks}.`
              : `Spot on: between ${bawah.en} and ${atas.en}.`
            : lang === 'id'
              ? `Ternyata antara ${bawah.teks} dan ${atas.teks}.`
              : `It turns out to be between ${bawah.en} and ${atas.en}.`
        }
      >
        {lang === 'id'
          ? `20! adalah bilangan dengan ${banyakAngka(SASARAN.log10)} angka. Banyak cara mengurutkan 20 kota sudah melewati banyak detik sejak alam semesta lahir dan banyak atom dalam sebutir garam. Padahal 20 kota bisa ditulis di satu halaman.`
          : `20! is a number with ${banyakAngka(SASARAN.log10)} digits. The number of ways to order 20 cities is already past the number of seconds since the universe began and the number of atoms in a grain of salt. Yet 20 cities fit on one page.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-letakkan-cacah={diletakkan ? 'diletakkan' : 'belum'}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={<TebakPilihan opsi={opsi} nilai={tebakan} onPilih={setTebakan} />} kontrol={kontrol} hasil={hasil}>
        <GarisLogBerpenanda lang={lang} terkunci={!diletakkan} />
      </PanggungPeraga>
    </div>
  )
}
