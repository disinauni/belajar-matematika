import { useState } from 'react'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C33 (#98). Audit daya tarik: ribuan lemparan muncul seketika,
 * dan belum ada yang dipertaruhkan. Tebakannya sengaja deterministik
 * (korpus C33 melarang PRED probe stokastik): berapa dari 36 pasangan
 * (merah, putih) yang berjumlah 7. Saklar mengumpulkan ke-36 kartu ke 11
 * lajur jumlah; lajurnya 1, 2, …, 6, …, 2, 1, jadi kalau pasangan
 * berpeluang sama, jumlah tidak mungkin berpeluang sama.
 */
export interface PeragaKumpulJumlahProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const MUKA = [1, 2, 3, 4, 5, 6] as const
const kunci = (a: number, b: number) => `${a}+${b}`
const KARTU = MUKA.flatMap((a) => MUKA.map((b) => kunci(a, b)))
const KELOMPOK = Array.from({ length: 11 }, (_, i) => MUKA.flatMap((a) => MUKA.filter((b) => a + b === i + 2).map((b) => kunci(a, b))))
const SASARAN = 7

export function PeragaKumpulJumlah({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaKumpulJumlahProps) {
  const [kumpul, setKumpul] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const jawaban = KELOMPOK[SASARAN - 2]?.length ?? 0

  const ubah = (nyala: boolean) => {
    setKumpul(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={kumpul} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Kumpulkan per jumlah' : 'Group by sum'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {kumpul ? KELOMPOK.length : KARTU.length}
        </span>{' '}
        {kumpul ? (lang === 'id' ? 'jumlah' : 'sums') : lang === 'id' ? 'pasangan' : 'pairs'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}</p>
      )}
    </div>
  )

  const tepat = tebakan === jawaban
  const ukuran = KELOMPOK.map((g) => g.length).join(', ')
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={
          tepat
            ? lang === 'id'
              ? `Tepat: ${jawaban} pasangan berjumlah ${SASARAN}.`
              : `Spot on: ${jawaban} pairs add up to ${SASARAN}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `Lajurnya ${ukuran}: sebelas jumlah, tidak sama besar. Jumlah ${SASARAN} dicapai ${jawaban} pasangan, jumlah 2 hanya oleh 1+1. Jadi kalau ke-36 pasangan sama mungkinnya, ke-11 jumlah TIDAK mungkin sama mungkinnya. Mana yang benar-benar sama mungkin? Peraga di bawah mengujinya dengan ribuan lemparan.`
          : `The lanes are ${ukuran}: eleven sums, not the same size. A sum of ${SASARAN} is reached by ${jawaban} pairs, a sum of 2 only by 1+1. So if the 36 pairs are equally likely, the 11 sums CANNOT be equally likely. Which ones really are equally likely? The model below tests it with thousands of rolls.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-kumpul-jumlah={kumpul ? 'kumpul' : 'lepas'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? (
            <>
              Setiap kartu: <span className="font-bold text-rose-600 dark:text-rose-400">merah</span>+putih. Misalnya 3+4: dadu merah 3, dadu putih 4.
            </>
          ) : (
            <>
              Each card: <span className="font-bold text-rose-600 dark:text-rose-400">red</span>+white. For example 3+4: red die 3, white die 4.
            </>
          )}
        </p>
        <KisiKelompok
          kartu={KARTU.map((k) => {
            const [a, b] = k.split('+')
            return {
              kunci: k,
              isi: (
                <span className="font-mono text-[0.6rem] leading-none text-slate-700 sm:text-xs dark:text-slate-200">
                  <span className="font-bold text-rose-600 dark:text-rose-400">{a}</span>+{b}
                </span>
              ),
            }
          })}
          kelompok={KELOMPOK}
          kumpul={kumpul}
          kolomLepas={6}
          kolomKumpul={11}
          tinggiKartu={18}
          judulKelompok={(g) => (
            <span className="flex flex-col items-center leading-tight">
              <span className={g + 2 === SASARAN ? 'text-indigo-700 dark:text-indigo-300' : ''}>{g + 2}</span>
              <span className="text-[0.6rem] font-normal text-slate-500 dark:text-slate-400">×{KELOMPOK[g]?.length}</span>
            </span>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
