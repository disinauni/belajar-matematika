import { useState } from 'react'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C24 (#92). Audit daya tarik: mesin 500 acakan menarik, tapi
 * hasilnya hanya kalimat. Di sini pelajar sendiri yang berusaha: menaruh
 * merpati satu per satu ke sarang pilihannya, sambil menyebar sejauh
 * mungkin. Seberapa pun pintarnya ia menyebar, merpati terakhir tidak
 * punya sarang kosong lagi. Mesin acak lama muncul sesudahnya, untuk
 * pertanyaan yang tidak bisa dijawab dengan mencoba: apakah SELALU.
 */
export interface PeragaTaruhMerpatiProps {
  readonly label: string
  readonly pemicu: string
  readonly merpati: number
  readonly sarang: number
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

type Pilihan = 'bisa' | 'tidak-bisa' | 'tergantung'

export function PeragaTaruhMerpati({ label, pemicu, merpati, sarang, lang = 'id', onDicoba }: PeragaTaruhMerpatiProps) {
  const [tebakan, setTebakan] = useState<Pilihan | null>(null)
  const [isi, setIsi] = useState<readonly number[]>(() => Array.from({ length: sarang }, () => 0))
  const [dicoba, setDicoba] = useState(false)
  const ditaruh = isi.reduce((a, b) => a + b, 0)
  const habis = ditaruh >= merpati
  const penuhSatuSatu = isi.every((v) => v === 1)

  const taruh = (j: number) => {
    if (tebakan === null || habis) return
    const baru = isi.map((v, i) => (i === j ? v + 1 : v))
    setIsi(baru)
    if (baru.reduce((a, b) => a + b, 0) >= merpati && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const opsi = [
    { id: 'bisa' as const, teks: lang === 'id' ? 'Bisa' : 'Yes' },
    { id: 'tidak-bisa' as const, teks: lang === 'id' ? 'Tidak bisa' : 'No' },
    { id: 'tergantung' as const, teks: lang === 'id' ? 'Tergantung caranya' : 'It depends how' },
  ]

  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-sm text-slate-700 dark:text-slate-300">
        {tebakan === null
          ? lang === 'id'
            ? 'Tebak dulu, baru merpatinya bisa ditaruh.'
            : 'Guess first, then you can place the pigeons.'
          : habis
            ? lang === 'id'
              ? `Semua ${merpati} merpati sudah ditaruh.`
              : `All ${merpati} pigeons are placed.`
            : penuhSatuSatu
              ? lang === 'id'
                ? `Setiap sarang sudah berisi satu. Merpati ke-${ditaruh + 1} mau ditaruh di mana?`
                : `Every hole already holds one. Where will pigeon ${ditaruh + 1} go?`
              : lang === 'id'
                ? `Klik sebuah sarang untuk menaruh merpati ke-${ditaruh + 1}. Usahakan tidak ada sarang berisi dua.`
                : `Click a hole to place pigeon ${ditaruh + 1}. Try to keep every hole to at most one.`}
      </p>
      {dicoba && (
        <button
          type="button"
          data-ulangi-merpati
          onClick={() => setIsi(Array.from({ length: sarang }, () => 0))}
          className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          {lang === 'id' ? 'Coba sebar lagi' : 'Try spreading again'}
        </button>
      )}
    </div>
  )

  const ganda = isi.filter((v) => v >= 2).length
  const tepat = tebakan === 'tidak-bisa'
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? 'Tepat: tidak bisa.' : 'Spot on: it cannot be done.') : lang === 'id' ? 'Ternyata tidak bisa.' : 'It turns out it cannot be done.'}
      >
        {lang === 'id'
          ? `Kalau setiap sarang berisi paling banyak satu, ${sarang} sarang hanya menampung ${sarang} merpati. Merpati ke-${merpati} tidak punya pilihan selain sarang yang sudah berisi, ${tebakan === 'tergantung' ? 'jadi caranya tidak berpengaruh: ' : ''}menyebar sepintar apa pun tetap berakhir dengan sarang ganda.`
          : `If every hole holds at most one, ${sarang} holes take only ${sarang} pigeons. Pigeon ${merpati} has no choice but a hole that is already taken, ${tebakan === 'tergantung' ? 'so the method makes no difference: ' : 'and '}however cleverly you spread them, you end up with a shared hole.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-taruh-merpati={ditaruh} data-sarang-ganda={ganda}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakPilihan opsi={opsi} nilai={tebakan} onPilih={setTebakan} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="mb-3 flex min-h-7 flex-wrap items-center gap-1 text-xl" aria-label={lang === 'id' ? 'merpati yang belum ditaruh' : 'pigeons not yet placed'}>
          {Array.from({ length: merpati - ditaruh }, (_, i) => (
            <span key={i} data-merpati-antre className="transition duration-300 starting:opacity-0">
              🕊
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {isi.map((v, j) => (
            <button
              key={j}
              type="button"
              data-sarang-taruh={j}
              data-isi={v}
              disabled={tebakan === null || habis}
              onClick={() => taruh(j)}
              className={`flex h-20 flex-col items-center justify-end rounded-lg border-2 pb-1 transition disabled:cursor-default ${
                v >= 2
                  ? 'border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-900/30'
                  : v === 1
                    ? 'border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-900/30'
                    : 'border-dashed border-slate-300 bg-white hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-800'
              }`}
            >
              <span className="text-xl leading-none">
                {Array.from({ length: v }, (_, i) => (
                  <span key={i} className="inline-block transition duration-300 starting:-translate-y-3 starting:opacity-0">
                    🕊
                  </span>
                ))}
              </span>
              <span className="mt-1 text-[0.65rem] text-slate-500 dark:text-slate-400">
                {lang === 'id' ? 'sarang' : 'hole'} {j + 1}
              </span>
            </button>
          ))}
        </div>
      </PanggungPeraga>
    </div>
  )
}
