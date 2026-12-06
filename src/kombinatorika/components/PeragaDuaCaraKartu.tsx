import { useState } from 'react'
import { BulatanOrang } from './BulatanOrang.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C17 (#90). Audit daya tarik: dua pohon dengan 25 tombol padat,
 * dan "himpunan yang sama" hanya terlihat lewat sorotan satu per satu.
 * Di sini setiap objek (panitia 2 orang + ketuanya) adalah SATU kartu.
 * Cara 1 menyusunnya per panitia (6 lajur berisi 2). Pelajar menebak isi
 * lajur kalau disusun per ketua, lalu saklar memindahkan kartu yang sama
 * ke 4 lajur. Karena tidak ada kartu yang dibuat atau dibuang, 6 × 2 dan
 * 4 × 3 wajib sama: dua cara mencacah himpunan yang sama.
 */
export interface PeragaDuaCaraKartuProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly string[]
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaDuaCaraKartu({ label, pemicu, nama, opsiTebakan, lang = 'id', onDicoba }: PeragaDuaCaraKartuProps) {
  const [ketuaDulu, setKetuaDulu] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const n = nama.length

  // Objek: pasangan terurut (ketua, anggota). Kunci "ketua>anggota".
  const panitia: [number, number][] = []
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) panitia.push([a, b])
  const perPanitia = panitia.map(([a, b]) => [`${a}>${b}`, `${b}>${a}`])
  const perKetua = nama.map((_, c) => nama.map((__, o) => o).filter((o) => o !== c).map((o) => `${c}>${o}`))
  const semua = perPanitia.flat()
  const isiLajur = perKetua[0]?.length ?? 0

  const kartu = (kunci: string) => {
    const [c, o] = kunci.split('>').map(Number) as [number, number]
    return (
      <span className="flex items-center gap-1.5">
        <BulatanOrang nama={nama[c] ?? ''} indeks={c} tanda="★" />
        <BulatanOrang nama={nama[o] ?? ''} indeks={o} />
      </span>
    )
  }

  const ubah = (nyala: boolean) => {
    setKetuaDulu(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={ketuaDulu} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Susun menurut ketua dulu' : 'Arrange by chair first'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {ketuaDulu ? `${perKetua.length} × ${isiLajur}` : `${perPanitia.length} × 2`}
        </span>{' '}
        = {semua.length} {lang === 'id' ? 'kartu' : 'cards'}
      </p>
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
        tepat={tebakan === isiLajur}
        judul={
          tebakan === isiLajur
            ? lang === 'id'
              ? `Tepat: ${perKetua.length} lajur berisi ${isiLajur}.`
              : `Spot on: ${perKetua.length} lanes of ${isiLajur}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${isiLajur}.`
              : `You guessed ${tebakan}; it is ${isiLajur}.`
        }
      >
        {lang === 'id'
          ? `Tidak ada kartu yang dibuat baru atau dibuang; ke-${semua.length} kartu yang sama hanya pindah lajur. Karena itu ${perPanitia.length} × 2 dan ${perKetua.length} × ${isiLajur} wajib sama, tanpa perlu dihitung: keduanya mencacah himpunan kartu yang sama.`
          : `No card was made or thrown away; the same ${semua.length} cards only changed lanes. That is why ${perPanitia.length} × 2 and ${perKetua.length} × ${isiLajur} must be equal, without calculating: both count the same set of cards.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-dua-cara={ketuaDulu ? 'ketua-dulu' : 'panitia-dulu'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? '★ = ketua. Setiap kartu satu panitia 2 orang beserta ketuanya.' : '★ = chair. Each card is one 2-person committee with its chair.'}
        </p>
        <KisiKelompok
          kartu={semua.map((k) => ({ kunci: k, isi: kartu(k) }))}
          kelompok={ketuaDulu ? perKetua : perPanitia}
          kumpul
          kolomLepas={3}
          kolomKumpul={ketuaDulu ? perKetua.length : 3}
          judulKelompok={(g) =>
            ketuaDulu ? (
              <span className="flex items-center gap-1">
                <BulatanOrang nama={nama[g] ?? ''} indeks={g} kecil />
                <span className="text-[0.65rem]">{lang === 'id' ? 'ketua' : 'chair'}</span>
              </span>
            ) : (
              <span className="flex items-center gap-0.5">
                {(panitia[g] ?? []).map((i) => (
                  <BulatanOrang key={i} nama={nama[i] ?? ''} indeks={i} kecil />
                ))}
              </span>
            )
          }
        />
      </PanggungPeraga>
    </div>
  )
}
