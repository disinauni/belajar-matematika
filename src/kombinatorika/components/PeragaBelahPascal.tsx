import { useState } from 'react'
import { generateHimpunan } from '../lib/simetri.js'
import { BulatanOrang } from './BulatanOrang.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C20 (#90). Audit daya tarik: segitiga Pascal sudah lengkap saat
 * dibuka, jadi tidak ada yang ditunggu. Di sini pelajar mulai dari isi satu
 * entri: semua tim k orang dari n orang, masing-masing satu kartu. Pelajar
 * menebak berapa tim yang memuat orang terakhir, lalu saklar membelah kartu
 * menjadi dua lajur, memuat dan tanpa orang itu. Itulah C(n,k) =
 * C(n−1,k−1) + C(n−1,k) sebelum segitiganya ditunjukkan.
 */
export interface PeragaBelahPascalProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly string[]
  readonly k: number
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaBelahPascal({ label, pemicu, nama, k, opsiTebakan, lang = 'id', onDicoba }: PeragaBelahPascalProps) {
  const [belah, setBelah] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const n = nama.length
  const terakhir = nama[n - 1] ?? ''

  const tim = generateHimpunan(n, k)
  const kunci = (h: readonly number[]) => h.join(',')
  const memuat = tim.filter((h) => h.includes(n - 1)).map(kunci)
  const tanpa = tim.filter((h) => !h.includes(n - 1)).map(kunci)

  const ubah = (nyala: boolean) => {
    setBelah(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={belah} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? `Belah menurut ${terakhir}` : `Split by ${terakhir}`} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {belah ? `${memuat.length} + ${tanpa.length}` : tim.length}
        </span>{' '}
        {lang === 'id' ? 'tim' : 'teams'}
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
        tepat={tebakan === memuat.length}
        judul={
          tebakan === memuat.length
            ? lang === 'id'
              ? `Tepat: ${memuat.length} tim memuat ${terakhir}.`
              : `Spot on: ${memuat.length} teams include ${terakhir}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${memuat.length}.`
              : `You guessed ${tebakan}; it is ${memuat.length}.`
        }
      >
        {lang === 'id'
          ? `Tim yang memuat ${terakhir} tinggal memilih ${k - 1} orang lagi dari ${n - 1} lainnya: C(${n - 1},${k - 1}) = ${memuat.length}. Tim tanpa ${terakhir} memilih semua ${k} orangnya dari ${n - 1} lainnya: C(${n - 1},${k}) = ${tanpa.length}. Tidak ada tim di dua lajur sekaligus, dan tidak ada yang tertinggal, jadi ${tim.length} = ${memuat.length} + ${tanpa.length}.`
          : `A team that includes ${terakhir} only needs ${k - 1} more from the ${n - 1} others: C(${n - 1},${k - 1}) = ${memuat.length}. A team without ${terakhir} takes all ${k} of its members from the ${n - 1} others: C(${n - 1},${k}) = ${tanpa.length}. No team is in both lanes, and none is left out, so ${tim.length} = ${memuat.length} + ${tanpa.length}.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-belah-pascal={belah ? 'belah' : 'utuh'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <KisiKelompok
          kartu={tim.map((h) => ({
            kunci: kunci(h),
            isi: (
              <span className="flex items-center gap-1.5">
                {h.map((i) => (
                  <BulatanOrang key={i} nama={nama[i] ?? ''} indeks={i} />
                ))}
              </span>
            ),
          }))}
          kelompok={[memuat, tanpa]}
          kumpul={belah}
          kolomLepas={n}
          kolomKumpul={2}
          judulKelompok={(g) => (
            <span className="flex items-center gap-1">
              <BulatanOrang nama={terakhir} indeks={n - 1} kecil />
              <span>{g === 0 ? (lang === 'id' ? 'memuat' : 'with') : lang === 'id' ? 'tanpa' : 'without'}</span>
              <span className="rounded-full bg-indigo-600 px-1.5 text-[0.65rem] font-bold text-white">×{g === 0 ? memuat.length : tanpa.length}</span>
            </span>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
