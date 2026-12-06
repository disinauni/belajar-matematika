import { useMemo, useState } from 'react'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C18 (#92). Audit daya tarik: menarik garis pasangan terasa
 * aktif, tapi tidak ada pertanyaan. Di sini penonton dan kursi tersebar
 * acak sehingga sulit dihitung sekilas. Pelajar menebak mana yang lebih
 * banyak, lalu menyuruh semua duduk: setiap penonton meluncur ke satu
 * kursi. Tidak ada yang berdiri (satu-satu) dan tidak ada kursi kosong
 * (pada), jadi sama banyak tanpa menghitung satu pun. Sesudahnya satu
 * penonton terlambat bisa ditambahkan: ia tetap berdiri. Contohnya sengaja
 * bukan panitia, supaya latihan pemasangan sesudahnya tetap pekerjaan
 * pelajar sendiri.
 */
export interface PeragaPenontonKursiProps {
  readonly label: string
  readonly pemicu: string
  readonly banyak: number
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

type Pilihan = 'penonton' | 'sama' | 'kursi'
const KOLOM = 8
const BARIS = 6

function acak(benih: number) {
  let a = benih
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Petak acak berjitter (dalam persen) untuk kursi dan penonton, tanpa tumpang tindih. */
function tebar(banyak: number) {
  const r = acak(18)
  const petak = Array.from({ length: KOLOM * BARIS }, (_, i) => i)
  for (let i = petak.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[petak[i], petak[j]] = [petak[j]!, petak[i]!]
  }
  const titik = (p: number) => ({
    x: ((p % KOLOM) + 0.25 + r() * 0.5) * (100 / KOLOM),
    y: (Math.floor(p / KOLOM) + 0.25 + r() * 0.5) * (100 / BARIS),
  })
  return { kursi: petak.slice(0, banyak).map(titik), penonton: petak.slice(banyak, 2 * banyak).map(titik), kosong: titik(petak[2 * banyak] ?? 0) }
}

export function PeragaPenontonKursi({ label, pemicu, banyak, lang = 'id', onDicoba }: PeragaPenontonKursiProps) {
  const [tebakan, setTebakan] = useState<Pilihan | null>(null)
  const [duduk, setDuduk] = useState(false)
  const [terlambat, setTerlambat] = useState(false)
  const { kursi, penonton, kosong } = useMemo(() => tebar(banyak), [banyak])

  const suruhDuduk = () => {
    setDuduk(true)
    onDicoba?.()
  }

  const opsi = [
    { id: 'penonton' as const, teks: lang === 'id' ? 'Penonton lebih banyak' : 'More people' },
    { id: 'sama' as const, teks: lang === 'id' ? 'Sama banyak' : 'Equal' },
    { id: 'kursi' as const, teks: lang === 'id' ? 'Kursi lebih banyak' : 'More chairs' },
  ]

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        data-suruh-duduk
        disabled={tebakan === null || duduk}
        onClick={suruhDuduk}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {lang === 'id' ? 'Suruh semua duduk' : 'Ask everyone to sit'}
      </button>
      {duduk && (
        <Saklar nyala={terlambat} onUbah={setTerlambat} label={lang === 'id' ? 'Satu orang datang terlambat' : 'One person arrives late'} />
      )}
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru penontonnya bisa disuruh duduk.' : 'Guess first, then you can ask the audience to sit.'}
        </p>
      )}
    </div>
  )

  const tepat = tebakan === 'sama'
  const hasil =
    duduk && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? 'Tepat: sama banyak.' : 'Spot on: equal.') : lang === 'id' ? 'Ternyata sama banyak.' : 'It turns out they are equal.'}
      >
        {terlambat
          ? lang === 'id'
            ? 'Orang yang terlambat tidak punya kursi: setiap kursi sudah dipakai satu orang, dan dua orang tidak boleh duduk di kursi yang sama. Pemasangannya tidak lagi satu-satu, jadi penontonnya lebih banyak, dan itu pun ketahuan tanpa menghitung.'
            : 'The late arrival has no chair: every chair is already taken by one person, and two people may not share a chair. The pairing is no longer one-to-one, so there are more people, and again you can tell without counting.'
          : lang === 'id'
            ? 'Tidak ada yang menghitung. Setiap penonton duduk di kursinya sendiri, jadi tidak ada dua penonton di satu kursi; dan tidak ada kursi yang kosong. Dua syarat itu saja sudah cukup untuk tahu bahwa penonton dan kursi sama banyak, berapa pun banyaknya.'
            : 'Nobody counted. Every person sits on their own chair, so no two people share a chair; and no chair is left empty. Those two conditions alone are enough to know that people and chairs are equal in number, however many there are.'}
      </HasilTebakan>
    ) : undefined

  const ukuran = 'h-4 w-4 sm:h-5 sm:w-5'
  return (
    <div data-penonton-kursi={duduk ? 'duduk' : 'berdiri'} data-terlambat={terlambat}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakPilihan opsi={opsi} nilai={tebakan} onPilih={setTebakan} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="mb-2 flex flex-wrap gap-x-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <span className="inline-block h-3 w-3 rounded-sm border-2 border-amber-500" /> {lang === 'id' ? 'kursi' : 'chair'}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-3 w-3 rounded-full bg-indigo-500" /> {lang === 'id' ? 'penonton' : 'person'}
          </span>
        </div>
        <div className="relative h-56 w-full overflow-hidden rounded-lg bg-slate-50 dark:bg-slate-800/60" data-arena>
          {kursi.map((k, i) => (
            <span
              key={`k${i}`}
              data-kursi={i}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-amber-500 bg-amber-50 dark:bg-amber-900/30 ${ukuran}`}
              style={{ left: `${k.x}%`, top: `${k.y}%` }}
            />
          ))}
          {penonton.map((p, i) => {
            const t = duduk ? kursi[i]! : p
            return (
              <span
                key={`p${i}`}
                data-penonton={duduk ? 'duduk' : 'berdiri'}
                className={`absolute -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full bg-indigo-500 ring-2 ring-white transition-all duration-1000 ease-in-out motion-reduce:transition-none dark:ring-slate-900 ${ukuran}`}
                style={{ left: `${t.x}%`, top: `${t.y}%`, transitionDelay: duduk ? `${(i % 7) * 60}ms` : '0ms' }}
              />
            )
          })}
          {terlambat && (
            <span
              data-penonton="terlambat"
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 ring-2 ring-rose-200 transition duration-500 starting:opacity-0 motion-reduce:transition-none ${ukuran}`}
              style={{ left: `${kosong.x}%`, top: `${kosong.y}%` }}
            />
          )}
        </div>
      </PanggungPeraga>
    </div>
  )
}
