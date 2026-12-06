import { useState } from 'react'
import { SYARAT, semesta } from '../lib/peluang-rasio.js'
import type { Tupel } from '../lib/peluang-rasio.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { IsiPasangan } from './PeragaSaringPasangan.js'
import { Saklar } from './Saklar.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C35 (#98). Audit daya tarik: dua kolom saklar ditambah daftar,
 * padat. Di sini ke-20 URUTAN (pertama, kedua) adalah kartu, dan urutan
 * dua putri disorot. Pelajar menebak siapa yang benar, Wati (6/10) atau
 * Yudi (3/20), lalu saklar "abaikan urutan" mengumpulkan setiap dua
 * urutan ke satu pasangan: 20 menjadi 10 dan 6 menjadi 3, SERENTAK.
 * Keputusan identitas mengubah pembilang dan penyebut bersama-sama.
 */
export interface PeragaUrutKePasanganProps {
  readonly label: string
  readonly pemicu: string
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

type Pilihan = 'wati' | 'yudi' | 'keduanya-salah'
const kunci = (t: Tupel) => t.join('-')

export function PeragaUrutKePasangan({ label, pemicu, lang = 'id', onDicoba }: PeragaUrutKePasanganProps) {
  const [abaikan, setAbaikan] = useState(false)
  const [tebakan, setTebakan] = useState<Pilihan | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const urutan = semesta(true)
  const pasangan = semesta(false)
  const putri = SYARAT['dua-putri'].uji
  const kelompok = pasangan.map(([a, b]) => [kunci([a, b]), kunci([b, a])])
  const atas = abaikan ? pasangan.filter(putri).length : urutan.filter(putri).length
  const bawah = abaikan ? pasangan.length : urutan.length

  const ubah = (nyala: boolean) => {
    setAbaikan(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const opsi: readonly { id: Pilihan; teks: string }[] = [
    { id: 'wati', teks: 'Wati: 6/10' },
    { id: 'yudi', teks: 'Yudi: 3/20' },
    { id: 'keduanya-salah', teks: lang === 'id' ? 'Keduanya salah' : 'Both are wrong' },
  ]

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={abaikan} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Abaikan urutan' : 'Ignore the order'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung={`${atas}/${bawah}`} className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {atas}/{bawah}
        </span>{' '}
        {abaikan ? (lang === 'id' ? 'pasangan' : 'pairs') : lang === 'id' ? 'urutan' : 'orders'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}</p>
      )}
    </div>
  )

  const tepat = tebakan === 'keduanya-salah'
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={
          tepat
            ? lang === 'id'
              ? 'Tepat: keduanya salah.'
              : 'Spot on: both are wrong.'
            : lang === 'id'
              ? 'Ternyata keduanya salah.'
              : 'It turns out both are wrong.'
        }
      >
        {lang === 'id'
          ? 'Saat urutan diabaikan, 20 urutan menjadi 10 pasangan dan 6 urutan putri menjadi 3 pasangan putri, serentak. Setiap angka Wati dan Yudi benar, tapi masing-masing mencampur dua jenis benda: Wati menaruh urutan di atas pasangan, Yudi pasangan di atas urutan. Satu jenis benda di kedua tempat memberi 6/20 atau 3/10, dan nilainya sama.'
          : 'When the order is ignored, 20 orders become 10 pairs and 6 orders of girls become 3 pairs of girls, at the same time. Every number Wati and Yudi wrote is right, but each mixes two kinds of thing: Wati puts orders over pairs, Yudi puts pairs over orders. One kind of thing in both places gives 6/20 or 3/10, and they are equal.'}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-urut-ke-pasangan={abaikan ? 'pasangan' : 'urutan'}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={<TebakPilihan opsi={opsi} nilai={tebakan} onPilih={setTebakan} />} kontrol={kontrol} hasil={hasil}>
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Setiap kartu: siapa dipilih pertama, siapa kedua. Kartu hijau: keduanya putri.' : 'Each card: who is chosen first, who second. Green cards: both are girls.'}
        </p>
        <KisiKelompok
          kartu={urutan.map((t) => ({
            kunci: kunci(t),
            isi: (
              <span data-urutan-putri={putri(t) ? 'ya' : 'tidak'} className={`flex h-full w-full items-center justify-center rounded-md ${putri(t) ? 'bg-emerald-100 dark:bg-emerald-900/40' : ''}`}>
                <IsiPasangan t={t} urut />
              </span>
            ),
          }))}
          kelompok={kelompok}
          kumpul={abaikan}
          kolomLepas={5}
          kolomKumpul={5}
          tinggiKartu={34}
        />
      </PanggungPeraga>
    </div>
  )
}
