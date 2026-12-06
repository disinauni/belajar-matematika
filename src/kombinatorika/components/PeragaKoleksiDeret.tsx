import { useState } from 'react'
import { dariDeret, keDeret, semuaDeret } from '../lib/bintang-sekat.js'
import type { Deret } from '../lib/bintang-sekat.js'
import { DeretBintangSekat } from './DeretBintangSekat.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C25 (#94). Audit daya tarik: deret bintang dan sekat sudah
 * terbaca, tapi tidak ada yang ditebak dan tidak ada yang dikumpulkan. Di
 * sini pelajar menebak dulu banyaknya pembagian, lalu menggeser sekat;
 * setiap pembagian baru masuk koleksi. Setelah beberapa ditemukan, seluruh
 * deret yang mungkin muncul sekaligus, dengan temuan pelajar disorot:
 * banyaknya deret adalah banyaknya pembagian.
 */
export interface PeragaKoleksiDeretProps {
  readonly label: string
  readonly pemicu: string
  readonly anak: readonly string[]
  readonly permen: number
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const CUKUP = 5

export function PeragaKoleksiDeret({ label, pemicu, anak, permen, opsiTebakan, lang = 'id', onDicoba }: PeragaKoleksiDeretProps) {
  const [deret, setDeret] = useState<Deret>(() => keDeret([2, 2, 1]))
  const [temuan, setTemuan] = useState<readonly string[]>(() => [keDeret([2, 2, 1]).join('')])
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const sekat = anak.length - 1
  const semua = semuaDeret(permen, sekat)
  const tempat = permen + sekat

  const ubah = (d: Deret) => {
    setDeret(d)
    const k = d.join('')
    if (temuan.includes(k)) return
    const baru = [...temuan, k]
    setTemuan(baru)
    if (baru.length >= CUKUP && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <p className="text-sm text-slate-700 dark:text-slate-300">
      {tebakan === null ? (
        <span className="text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru sekatnya bisa digeser.' : 'Guess first, then the bars can be moved.'}</span>
      ) : (
        <>
          {lang === 'id' ? 'Pembagian yang sudah kamu buat: ' : 'Distributions you have made: '}
          <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {temuan.length}
          </span>
          {!dicoba && (lang === 'id' ? ` (geser sekat dengan ‹ › sampai ada ${CUKUP})` : ` (move the bars with ‹ › until you have ${CUKUP})`)}
        </>
      )}
    </p>
  )

  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === semua.length}
        judul={
          tebakan === semua.length
            ? lang === 'id'
              ? `Tepat: ${semua.length} pembagian.`
              : `Spot on: ${semua.length} distributions.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${semua.length}.`
              : `You guessed ${tebakan}; it is ${semua.length}.`
        }
      >
        {lang === 'id'
          ? `Setiap pembagian punya tepat satu deret, dan setiap deret dibaca balik menjadi tepat satu pembagian. Jadi cukup mencacah deret: ${permen} bintang dan ${sekat} sekat di ${tempat} tempat, dan sebuah deret ditentukan oleh tempat kelima bintangnya, C(${tempat},${permen}) = ${semua.length}.`
          : `Every distribution has exactly one row, and every row reads back as exactly one distribution. So it is enough to count rows: ${permen} stars and ${sekat} bars in ${tempat} places, and a row is fixed by where its five stars go, C(${tempat},${permen}) = ${semua.length}.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-koleksi-deret={temuan.length}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <DeretBintangSekat deret={deret} {...(tebakan !== null ? { onChange: ubah } : {})} anak={anak} lang={lang} />
        {dicoba && (
          <div className="mt-3" data-semua-deret={semua.length}>
            <div className="mb-1 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'id' ? `Semua deret yang mungkin (${semua.length}); yang sudah kamu buat disorot.` : `Every possible row (${semua.length}); the ones you made are highlighted.`}
            </div>
            <div className="grid grid-cols-3 gap-1 sm:grid-cols-7">
              {semua.map((d, i) => {
                const k = d.join('')
                const ditemukan = temuan.includes(k)
                return (
                  <span
                    key={k}
                    data-deret-semua={k}
                    data-ditemukan={ditemukan}
                    title={dariDeret(d).join(', ')}
                    className={`rounded border px-1 py-0.5 text-center font-mono text-xs tracking-tight transition duration-500 starting:scale-75 starting:opacity-0 motion-reduce:transition-none ${
                      ditemukan
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200'
                        : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                    }`}
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {d.map((s) => (s === '*' ? '★' : '|')).join('')}
                  </span>
                )
              })}
            </div>
          </div>
        )}
      </PanggungPeraga>
    </div>
  )
}
