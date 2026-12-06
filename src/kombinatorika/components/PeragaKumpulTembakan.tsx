import { useState } from 'react'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C36 (#98). Audit daya tarik: penggeser dan batang yang bisa
 * dibuka, tanpa pertanyaan di depan. Tebakannya deterministik (korpus C36
 * melarang PRED): dari 16 urutan masuk/gagal untuk 4 tembakan, berapa
 * yang tepat 2 masuk. Saklar mengumpulkan kartunya per banyak masuk;
 * lajurnya 1, 4, 6, 4, 1, sehingga batang sebaran terlihat sebagai
 * tumpukan urutan.
 */
export interface PeragaKumpulTembakanProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const N = 4
const SASARAN = 2

export function PeragaKumpulTembakan({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaKumpulTembakanProps) {
  const [kumpul, setKumpul] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const [masuk, gagal] = lang === 'id' ? ['M', 'G'] : ['H', 'M']
  const kartu = Array.from({ length: 2 ** N }, (_, i) =>
    Array.from({ length: N }, (_, j) => ((i >> (N - 1 - j)) & 1 ? gagal : masuk)).join(''),
  )
  const banyakMasuk = (s: string) => [...s].filter((c) => c === masuk).length
  const kelompok = Array.from({ length: N + 1 }, (_, k) => kartu.filter((s) => banyakMasuk(s) === k))
  const jawaban = kelompok[SASARAN]?.length ?? 0

  const ubah = (nyala: boolean) => {
    setKumpul(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={kumpul} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Kumpulkan per banyak masuk' : 'Group by number of hits'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {kumpul ? kelompok.length : kartu.length}
        </span>{' '}
        {kumpul ? (lang === 'id' ? 'lajur' : 'lanes') : lang === 'id' ? 'urutan' : 'sequences'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}</p>
      )}
    </div>
  )

  const tepat = tebakan === jawaban
  const ukuran = kelompok.map((g) => g.length).join(', ')
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={
          tepat
            ? lang === 'id'
              ? `Tepat: ${jawaban} urutan.`
              : `Spot on: ${jawaban} sequences.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `Lajurnya ${ukuran}: baris segitiga Pascal untuk n = ${N} (C20). Tepat ${SASARAN} masuk berarti memilih ${SASARAN} dari ${N} tembakan yang masuk: C(${N}, ${SASARAN}) = ${jawaban}. Kalau p = ½, setiap urutan berpeluang 1/16, jadi P(tepat ${SASARAN} masuk) = ${jawaban}/16. Lajur tengah paling panjang, dan itulah sebabnya hasil tengah paling mungkin.`
          : `The lanes are ${ukuran}: the row of Pascal's triangle for n = ${N} (C20). Exactly ${SASARAN} hits means choosing which ${SASARAN} of the ${N} shots go in: C(${N}, ${SASARAN}) = ${jawaban}. If p = ½, every sequence has probability 1/16, so P(exactly ${SASARAN} hits) = ${jawaban}/16. The middle lane is the longest, and that is why the middle result is the most likely.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-kumpul-tembakan={kumpul ? 'kumpul' : 'lepas'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id'
            ? `Setiap kartu: satu urutan 4 tembakan, ${masuk} = masuk, ${gagal} = gagal. Saat dikumpulkan, judul lajur = banyak yang masuk.`
            : `Each card: one sequence of 4 shots, ${masuk} = hit, ${gagal} = miss. Once grouped, the lane heading = the number of hits.`}
        </p>
        <KisiKelompok
          kartu={kartu.map((s) => ({
            kunci: s,
            isi: (
              <span className="font-mono text-[0.65rem] font-semibold tracking-wider sm:text-sm">
                {[...s].map((c, i) => (
                  <span key={i} className={c === masuk ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}>
                    {c}
                  </span>
                ))}
              </span>
            ),
          }))}
          kelompok={kelompok}
          kumpul={kumpul}
          kolomLepas={4}
          kolomKumpul={N + 1}
          tinggiKartu={24}
          judulKelompok={(g) => (
            <span className="flex flex-col items-center leading-tight">
              <span className={g === SASARAN ? 'text-indigo-700 dark:text-indigo-300' : ''}>{g}</span>
              <span className="text-[0.6rem] font-normal text-slate-500 dark:text-slate-400">×{kelompok[g]?.length}</span>
            </span>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
