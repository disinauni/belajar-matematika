import { useState } from 'react'
import { totalJalur } from '../lib/strategi.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PapanStrategi } from './PapanStrategi.js'
import type { KolomJalur } from './PapanStrategi.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C28 (#94). Audit daya tarik: tiga panel kosong menunggu
 * "langkah berikut", tanpa alasan untuk menekannya. Di sini pelajar
 * menebak dulu jalur mana yang paling murah, lalu menjalankan ketiganya;
 * hasilnya membandingkan banyak langkah dengan tebakan, dan ketiga total
 * yang sama menjadi pemeriksa C17.
 */
export interface PeragaPilihJalurProps {
  readonly label: string
  readonly pemicu: string
  readonly jalur: readonly KolomJalur[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaPilihJalur({ label, pemicu, jalur, lang = 'id', onDicoba }: PeragaPilihJalurProps) {
  const [tebakan, setTebakan] = useState<string | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const termurah = [...jalur].sort((a, b) => a.langkah.length - b.langkah.length)[0]
  const total = totalJalur(jalur[0]?.langkah ?? [])

  const selesai = () => {
    setDicoba(true)
    onDicoba?.()
  }

  const kontrol =
    tebakan === null ? (
      <p className="text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru jalurnya bisa dijalankan.' : 'Guess first, then the paths can be run.'}</p>
    ) : undefined

  const tepat = tebakan === termurah?.id
  const hasil =
    dicoba && tebakan !== null && termurah ? (
      <HasilTebakan
        tepat={tepat}
        judul={
          tepat
            ? lang === 'id'
              ? `Tepat: ${termurah.judul.toLowerCase()} paling murah.`
              : `Spot on: ${termurah.judul.toLowerCase()} is the cheapest.`
            : lang === 'id'
              ? `Ternyata ${termurah.judul.toLowerCase()} yang paling murah.`
              : `It turns out ${termurah.judul.toLowerCase()} is the cheapest.`
        }
      >
        {lang === 'id'
          ? `${jalur.map((j) => `${j.judul}: ${j.langkah.length} langkah`).join('; ')}. Ketiganya sampai di ${total}. Yang menentukan biayanya adalah struktur soal: "minimal satu" punya kebalikan yang hanya satu kasus, "tidak ada angka 7 sama sekali".`
          : `${jalur.map((j) => `${j.judul}: ${j.langkah.length} steps`).join('; ')}. All three reach ${total}. What decides the cost is the structure of the problem: "at least one" has an opposite that is a single case, "no digit 7 at all".`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-pilih-jalur={dicoba ? 'selesai' : tebakan ?? 'menunggu'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakPilihan opsi={jalur.map((j) => ({ id: j.id, teks: j.judul }))} nilai={tebakan} onPilih={setTebakan} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <PapanStrategi jalur={jalur} terkunci={tebakan === null} onSemuaSelesai={selesai} lang={lang} />
      </PanggungPeraga>
    </div>
  )
}
