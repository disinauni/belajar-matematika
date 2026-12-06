import { useState } from 'react'
import { SISWA, SYARAT, semesta } from '../lib/peluang-rasio.js'
import type { Tupel } from '../lib/peluang-rasio.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C34 (#98). Audit daya tarik: daftar dengan sorotan, mirip
 * formulir. Di sini setiap cara memilih 2 dari 5 siswa adalah satu kartu.
 * Pelajar menebak P(keduanya putri), lalu saklar menyaring: kartu yang
 * lolos meluncur ke satu lajur, sisanya ke lajur lain. Tidak ada kartu
 * baru dibuat, jadi pembilang terlihat sebagai daftar penyebut yang SAMA,
 * disaring.
 */
export interface PeragaSaringPasanganProps {
  readonly label: string
  readonly pemicu: string
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

type Pecahan = '3/10' | '6/10' | '3/20' | '2/5'
const OPSI: readonly Pecahan[] = ['3/10', '6/10', '3/20', '2/5']
const JAWABAN: Pecahan = '3/10'
const kunci = (t: Tupel) => t.join('-')

/** Isi kartu satu pasangan: dua nama bertumpuk, putri dan putra beda warna. */
export function IsiPasangan({ t, urut = false }: { readonly t: Tupel; readonly urut?: boolean }) {
  return (
    <span className="flex flex-col items-center text-[0.6rem] font-semibold leading-tight sm:text-xs">
      {t.map((i, j) => (
        <span key={i} className={SISWA[i]!.putri ? 'text-rose-600 dark:text-rose-400' : 'text-sky-700 dark:text-sky-300'}>
          {urut ? `${j + 1}. ` : ''}
          {SISWA[i]!.nama}
        </span>
      ))}
    </span>
  )
}

export function PeragaSaringPasangan({ label, pemicu, lang = 'id', onDicoba }: PeragaSaringPasanganProps) {
  const [saring, setSaring] = useState(false)
  const [tebakan, setTebakan] = useState<Pecahan | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const S = semesta(false)
  const lolos = S.filter(SYARAT['dua-putri'].uji)
  const lain = S.filter((t) => !SYARAT['dua-putri'].uji(t))

  const ubah = (nyala: boolean) => {
    setSaring(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={saring} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Saring: keduanya putri' : 'Filter: both are girls'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {saring ? `${lolos.length}/${S.length}` : S.length}
        </span>{' '}
        {saring ? (lang === 'id' ? 'pasangan lolos' : 'pairs pass') : lang === 'id' ? 'pasangan' : 'pairs'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}</p>
      )}
    </div>
  )

  const tepat = tebakan === JAWABAN
  const salahKarena: Record<Pecahan, { id: string; en: string }> = {
    '3/10': { id: '', en: '' },
    '6/10': { id: ' 6 adalah banyak URUTAN dua putri; di atas 10 pasangan, benda yang dicacah tidak sama.', en: ' 6 is the number of ORDERS of two girls; over 10 pairs, the things counted are not the same.' },
    '3/20': { id: ' 20 adalah banyak URUTAN; di bawah 3 pasangan, benda yang dicacah tidak sama.', en: ' 20 is the number of ORDERS; under 3 pairs, the things counted are not the same.' },
    '2/5': { id: ' 2/5 = 4/10 adalah peluang Ana terpilih, kejadian yang lain.', en: ' 2/5 = 4/10 is the chance that Ana is chosen, a different event.' },
  }
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? `Tepat: ${JAWABAN}.` : `Spot on: ${JAWABAN}.`) : lang === 'id' ? `Tebakanmu ${tebakan}, ternyata ${JAWABAN}.` : `You guessed ${tebakan}; it is ${JAWABAN}.`}
      >
        {lang === 'id'
          ? `Ketiga kartu yang lolos diambil dari ${S.length} kartu yang sama; tidak ada kartu baru yang dibuat. Jadi pembilang dan penyebut mencacah benda yang sama: pasangan tak berurut.${salahKarena[tebakan].id}`
          : `The three cards that pass came out of the same ${S.length} cards; no new card was made. So the numerator and the denominator count the same thing: unordered pairs.${salahKarena[tebakan].en}`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-saring-pasangan={saring ? 'saring' : 'semua'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakPilihan opsi={OPSI.map((o) => ({ id: o, teks: o }))} nilai={tebakan} onPilih={setTebakan} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Setiap kartu: satu cara memilih 2 siswa. ' : 'Each card: one way to choose 2 students. '}
          <span className="font-semibold text-rose-600 dark:text-rose-400">{lang === 'id' ? 'putri' : 'girls'}</span>
          {', '}
          <span className="font-semibold text-sky-700 dark:text-sky-300">{lang === 'id' ? 'putra' : 'boys'}</span>
        </p>
        <KisiKelompok
          kartu={S.map((t) => ({ kunci: kunci(t), isi: <IsiPasangan t={t} /> }))}
          kelompok={[lolos.map(kunci), lain.map(kunci)]}
          kumpul={saring}
          kolomLepas={5}
          kolomKumpul={2}
          tinggiKartu={36}
          judulKelompok={(g) =>
            g === 0 ? (lang === 'id' ? `keduanya putri: ${lolos.length}` : `both girls: ${lolos.length}`) : lang === 'id' ? `lainnya: ${lain.length}` : `the rest: ${lain.length}`
          }
        />
      </PanggungPeraga>
    </div>
  )
}
