import { useState } from 'react'
import { BulatanOrang } from './BulatanOrang.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C19 (#90). Audit daya tarik: C19 tidak punya peraga, hanya 46
 * tombol 1x/2x/3x. Di sini cara "pilih satu perempuan dulu, lalu satu orang
 * lagi" dijalankan sebagai kartu: setiap kartu satu hasil cara itu, dengan
 * perempuan yang dipilih pertama ditandai 1. Pelajar menebak berapa panitia
 * BERBEDA yang sebenarnya ada, lalu saklar mengumpulkan kartu per panitia:
 * lajur yang berisi lebih dari satu kartu disorot. Contohnya sengaja lebih
 * kecil dari soal latihan (2 perempuan, 3 laki-laki), supaya latihan
 * Kelipatan sesudahnya tetap pekerjaan pelajar sendiri.
 */
export interface OrangPanggung {
  readonly nama: string
  /** Indeks warna, supaya orang yang sama berwarna sama dengan soal latihan. */
  readonly warna: number
  readonly perempuan: boolean
}

export interface PeragaHitungGandaProps {
  readonly label: string
  readonly pemicu: string
  readonly orang: readonly OrangPanggung[]
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaHitungGanda({ label, pemicu, orang, opsiTebakan, lang = 'id', onDicoba }: PeragaHitungGandaProps) {
  const [kumpul, setKumpul] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const perempuan = orang.map((o, i) => (o.perempuan ? i : -1)).filter((i) => i >= 0)
  const semua = perempuan.flatMap((w) => orang.map((_, i) => i).filter((i) => i !== w).map((o) => `${w}>${o}`))
  const m = new Map<string, string[]>()
  for (const k of semua) {
    const [a, b] = k.split('>').map(Number) as [number, number]
    const kunci = [a, b].sort((x, y) => x - y).join(',')
    m.set(kunci, [...(m.get(kunci) ?? []), k])
  }
  const kelompok = [...m.values()]
  const kunciKelompok = [...m.keys()]
  const ganda = kelompok.filter((g) => g.length > 1).length
  const jawaban = kelompok.length

  const b = (i: number, kecil = false, tanda?: string) => <BulatanOrang nama={orang[i]?.nama ?? ''} indeks={orang[i]?.warna ?? i} kecil={kecil} {...(tanda ? { tanda } : {})} />

  const ubah = (nyala: boolean) => {
    setKumpul(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={kumpul} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Kumpulkan per panitia' : 'Gather by committee'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {kumpul ? jawaban : semua.length}
        </span>{' '}
        {kumpul ? (lang === 'id' ? 'panitia berbeda' : 'different committees') : lang === 'id' ? 'kartu' : 'cards'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}
        </p>
      )}
    </div>
  )

  const namaGanda = kunciKelompok
    .filter((_, g) => (kelompok[g]?.length ?? 0) > 1)
    .map((k) => '{' + k.split(',').map((i) => orang[Number(i)]?.nama).join(', ') + '}')
    .join(lang === 'id' ? ' dan ' : ' and ')
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === jawaban}
        judul={
          tebakan === jawaban
            ? lang === 'id'
              ? `Tepat: ${semua.length} kartu, tapi hanya ${jawaban} panitia.`
              : `Spot on: ${semua.length} cards, but only ${jawaban} committees.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}: ${semua.length} kartu, tapi hanya ${jawaban} panitia.`
              : `You guessed ${tebakan}; it is ${jawaban}: ${semua.length} cards, but only ${jawaban} committees.`
        }
      >
        {lang === 'id'
          ? `Panitia ${namaGanda} terhitung dua kali: sekali saat perempuan yang satu dipilih pertama, sekali lagi saat yang lain. Panitia dengan satu perempuan hanya punya satu calon "yang pertama", jadi terhitung sekali. Bilangan ${semua.length} tidak kelihatan aneh sama sekali; kesalahannya baru terlihat saat kartunya dikumpulkan.`
          : `The committee ${namaGanda} was counted twice: once when one woman was picked first, and again when the other was. A committee with one woman has only one candidate for "first", so it is counted once. The number ${semua.length} does not look strange at all; the mistake only shows once the cards are gathered.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-hitung-ganda={kumpul ? 'kumpul' : 'lepas'} data-lajur-ganda={kumpul ? ganda : 0}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          {orang.map((o, i) => (
            <span key={o.nama} className="flex items-center gap-1">
              {b(i, true)} {o.nama} ({o.perempuan ? (lang === 'id' ? 'P' : 'W') : lang === 'id' ? 'L' : 'M'})
            </span>
          ))}
          <span>{lang === 'id' ? '1 = perempuan yang dipilih pertama' : '1 = the woman picked first'}</span>
        </div>
        <KisiKelompok
          kartu={semua.map((k) => {
            const [w, o] = k.split('>').map(Number) as [number, number]
            return {
              kunci: k,
              isi: (
                <span className="flex items-center gap-1.5">
                  {b(w, false, '1')}
                  {b(o)}
                </span>
              ),
            }
          })}
          kelompok={kelompok}
          kumpul={kumpul}
          kolomLepas={4}
          kolomKumpul={4}
          lajurMencolok={(g) => (kelompok[g]?.length ?? 0) > 1}
          judulKelompok={(g) => (
            <span className="flex items-center gap-0.5">
              {(kunciKelompok[g] ?? '').split(',').map((i) => (
                <span key={i}>{b(Number(i), true)}</span>
              ))}
              <span className={`ml-0.5 rounded-full px-1.5 text-[0.65rem] font-bold text-white ${(kelompok[g]?.length ?? 0) > 1 ? 'bg-rose-600' : 'bg-indigo-600'}`}>
                ×{kelompok[g]?.length}
              </span>
            </span>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
