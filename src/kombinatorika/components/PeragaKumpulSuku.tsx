import { useState } from 'react'
import { kumpulkanSuku } from '../lib/binomial.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KatexExpr } from './KatexExpr.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Kata } from './PeragaJabaran.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C22 (#92). Audit daya tarik: warna per kurung membantu, tapi
 * "kumpulkan" belum terlihat sebagai proses. Di sini setiap suku hasil
 * jabaran (a+b)³ adalah satu kartu, dengan huruf ke-i berwarna kurung
 * ke-i. Pelajar menebak koefisien a²b, lalu saklar mengumpulkan kartu
 * sejenis ke lajurnya: koefisien adalah banyaknya kartu di lajur itu.
 */
export interface PeragaKumpulSukuProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const N = 3
const monomial = (pa: number, pb: number) =>
  [pa > 0 ? `a${pa > 1 ? `^${pa}` : ''}` : '', pb > 0 ? `b${pb > 1 ? `^${pb}` : ''}` : ''].join('') || '1'

export function PeragaKumpulSuku({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaKumpulSukuProps) {
  const [kumpul, setKumpul] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const kelompok = kumpulkanSuku(N)
  const semua = kelompok.flatMap((g) => g.kata)
  // Urutan lepas = urutan jabaran asli (aaa, aab, aba, abb, ...), bukan urutan kelompok.
  const lepas = [...semua].sort()
  const jawaban = kelompok[1]?.kata.length ?? 0

  const ubah = (nyala: boolean) => {
    setKumpul(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={kumpul} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Kumpulkan suku sejenis' : 'Gather like terms'} />
      <div data-cacah-panggung className="text-slate-900 dark:text-white">
        <KatexExpr
          expr={
            kumpul
              ? kelompok.map((g) => `${g.kata.length > 1 ? g.kata.length : ''}${monomial(g.pangkatA, g.pangkatB)}`).join(' + ')
              : `${semua.length}\\text{ ${lang === 'id' ? 'suku' : 'terms'}}`
          }
        />
      </div>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}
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
              ? `Tepat: ada ${jawaban} kartu a²b.`
              : `Spot on: there are ${jawaban} a²b cards.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `Koefisien a²b bukan dihafal: ia banyaknya kartu di lajur a²b. Ketiga kartunya, aab, aba, dan baa, hanya berbeda di kurung mana yang menyumbang b, dan memilih 1 kurung dari ${N} bisa dilakukan dengan ${jawaban} cara.`
          : `The coefficient of a²b is not memorised: it is the number of cards in the a²b lane. Its three cards, aab, aba and baa, differ only in which bracket gives the b, and choosing 1 bracket out of ${N} can be done in ${jawaban} ways.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-kumpul-suku={kumpul ? 'kumpul' : 'jabar'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <p className="mb-2 font-mono text-sm">
          <span className="text-rose-600">(a+b)</span>
          <span className="text-sky-600">(a+b)</span>
          <span className="text-amber-600">(a+b)</span>
          <span className="ml-2 font-sans text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'warna huruf = kurung asalnya' : 'letter colour = its bracket'}
          </span>
        </p>
        <KisiKelompok
          kartu={lepas.map((w) => ({ kunci: w, isi: <span className="text-base"><Kata kata={w} /></span> }))}
          kelompok={kelompok.map((g) => g.kata)}
          kumpul={kumpul}
          kolomLepas={4}
          kolomKumpul={4}
          judulKelompok={(g) => {
            const k = kelompok[g]
            return k ? (
              <span className="flex items-center gap-1">
                <KatexExpr expr={monomial(k.pangkatA, k.pangkatB)} />
                <span className="rounded-full bg-indigo-600 px-1.5 text-[0.65rem] font-bold text-white">×{k.kata.length}</span>
              </span>
            ) : null
          }}
        />
      </PanggungPeraga>
    </div>
  )
}
