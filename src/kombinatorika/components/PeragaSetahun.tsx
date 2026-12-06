import { useState } from 'react'
import { DETIK_TAHUN, nilaiFungsi, waktuMikrodetik } from '../lib/ledakan.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PeragaLedakan } from './PeragaLedakan.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C31 (#96). Audit daya tarik: n! yang melesat di grafik sudah
 * kejutan nyata, tapi pelajar tidak sempat menduga dulu. Di sini pelajar
 * menebak mulai n berapa memeriksa semua n! susunan (1 mikrodetik per
 * susunan) butuh lebih dari setahun, lalu menggeser n sampai titik itu.
 * Sengaja bukan 15! atau 20!: keduanya ditanyakan latihan prediksi
 * sesudahnya.
 */
export interface PeragaSetahunProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

/** n terkecil dengan n! mikrodetik ≥ 1 tahun. */
export const nSetahun = () => {
  let n = 1
  while (nilaiFungsi('nf', n) * 1e-6 < DETIK_TAHUN) n++
  return n
}

export function PeragaSetahun({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaSetahunProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const jawaban = nSetahun()

  const ubahN = (n: number) => {
    if (n >= jawaban && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <p className="text-xs text-slate-500 dark:text-slate-400">
      {tebakan === null
        ? lang === 'id'
          ? 'Tebak dulu, baru n bisa digeser.'
          : 'Guess first, then n can be moved.'
        : dicoba
          ? ''
          : lang === 'id'
            ? 'Geser n ke kanan dan perhatikan waktu di baris n!.'
            : 'Move n to the right and watch the time in the n! row.'}
    </p>
  )

  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === jawaban}
        judul={
          tebakan === jawaban
            ? lang === 'id'
              ? `Tepat: n = ${jawaban}.`
              : `Spot on: n = ${jawaban}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `${jawaban - 1}! susunan masih selesai dalam ${waktuMikrodetik('nf', jawaban - 1, lang)}; ${jawaban}! sudah butuh ${waktuMikrodetik('nf', jawaban, lang)}. Satu benda tambahan mengalikan waktunya dengan ${jawaban}. Tidak ada lompatan mendadak, hanya perkalian yang terus berulang.`
          : `${jawaban - 1}! arrangements still finish in ${waktuMikrodetik('nf', jawaban - 1, lang)}; ${jawaban}! already needs ${waktuMikrodetik('nf', jawaban, lang)}. One more object multiplies the time by ${jawaban}. There is no sudden jump, only multiplication repeated over and over.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-setahun={dicoba ? 'lewat' : 'belum'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <PeragaLedakan lang={lang} terkunci={tebakan === null} onUbahN={ubahN} />
      </PanggungPeraga>
    </div>
  )
}
