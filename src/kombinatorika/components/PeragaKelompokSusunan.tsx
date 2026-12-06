import { useMemo, useState } from 'react'
import { generateSemuaSusunan, kunciSetUrutan, labelSusunan } from '../lib/susunan.js'
import type { Kombinasi } from '../lib/types.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C10 dan C14 (#86). Setiap susunan r dari n benda berbeda tampil
 * sebagai kartu berisi bulatan berwarna, dibaca kiri ke kanan. Pelajar
 * menebak dulu berapa yang tersisa kalau urutan tidak penting; setelah
 * saklar "Urutan penting" dimatikan, kartu meluncur ke lajur himpunannya.
 *
 * C10 (n=3, r=2): 6 kartu menjadi 3 lajur berisi 2, tanpa menyebut
 * pembagian (korpus menahannya untuk C14). C14 (n=4, r=3,
 * `tampilkanUkuran`): 24 kartu menjadi 4 lajur berisi 6, dan hasilnya
 * membaca 24 sebagai 4 blok berisi 6.
 */
export interface PeragaKelompokSusunanProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly string[]
  readonly r: number
  /** Kelas warna bulatan per benda (latar + teks). */
  readonly warna: readonly string[]
  readonly opsiTebakan: readonly number[]
  readonly kolomLepas: number
  readonly tampilkanUkuran?: boolean
  readonly lang?: 'id' | 'en'
  readonly onUrutanPentingBerubah?: (urutanPenting: boolean) => void
  /** Dipanggil sekali, saat urutan pertama kali dimatikan setelah menebak. */
  readonly onDicoba?: () => void
}

export function PeragaKelompokSusunan({
  label,
  pemicu,
  nama,
  r,
  warna,
  opsiTebakan,
  kolomLepas,
  tampilkanUkuran = false,
  lang = 'id',
  onUrutanPentingBerubah,
  onDicoba,
}: PeragaKelompokSusunanProps) {
  const [urutanPenting, setUrutanPenting] = useState(true)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const semua = useMemo(() => generateSemuaSusunan(nama.length, r), [nama.length, r])
  const kelompok = useMemo(() => {
    const m = new Map<string, Kombinasi[]>()
    for (const s of semua) {
      const k = kunciSetUrutan(s)
      m.set(k, [...(m.get(k) ?? []), s])
    }
    return [...m.values()]
  }, [semua])
  const akhir = kelompok.length
  const ukuran = kelompok[0]?.length ?? 1

  const bulatan = (s: Kombinasi, kecil = false) => (
    <span className={`flex items-center ${kecil ? 'gap-0.5' : 'gap-0.5 sm:gap-1'}`}>
      {s.map((i) => (
        <span
          key={i}
          title={nama[i]}
          className={`inline-flex items-center justify-center rounded-full font-bold ${kecil ? 'h-3.5 w-3.5 text-[0.55rem]' : 'h-[1.1rem] w-[1.1rem] text-[0.65rem] sm:h-5 sm:w-5 sm:text-[0.7rem]'} ${warna[i] ?? ''}`}
        >
          {nama[i]?.[0]}
        </span>
      ))}
    </span>
  )

  const ubah = (nyala: boolean) => {
    setUrutanPenting(nyala)
    onUrutanPentingBerubah?.(nyala)
    if (!nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar
        nyala={urutanPenting}
        onUbah={ubah}
        nonaktif={tebakan === null}
        label={lang === 'id' ? 'Urutan penting' : 'Order matters'}
      />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {urutanPenting ? semua.length : akhir}
        </span>{' '}
        {urutanPenting ? (lang === 'id' ? 'susunan' : 'arrangements') : lang === 'id' ? 'himpunan' : 'selections'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}
        </p>
      )}
    </div>
  )

  const contoh = kelompok[0] ?? []
  const tepat = tebakan === akhir
  const hasil =
    dicoba && tebakan !== null ? (
      <div
        data-hasil-tebakan={tepat ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tepat
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tepat
            ? lang === 'id'
              ? `Tepat: ${semua.length} → ${akhir}.`
              : `Spot on: ${semua.length} → ${akhir}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${akhir}.`
              : `You guessed ${tebakan}; it is ${akhir}.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Tidak ada kartu yang hilang; semuanya cuma pindah lajur. Satu lajur berisi kartu dengan benda yang sama, hanya urutannya beda, misalnya ${labelSusunan(contoh[0] ?? [], nama)} dan ${labelSusunan(contoh[contoh.length - 1] ?? [], nama)}. Lajurnya ${akhir}, dan semuanya sama panjang: ${ukuran} kartu.`
            : `No card disappeared; they only changed lanes. A lane holds the cards with the same things in a different order, such as ${labelSusunan(contoh[0] ?? [], nama)} and ${labelSusunan(contoh[contoh.length - 1] ?? [], nama)}. There are ${akhir} lanes, all the same length: ${ukuran} cards.`}
          {tampilkanUkuran &&
            (lang === 'id'
              ? ` Jadi ${semua.length} kartu tadi adalah ${akhir} blok berisi ${ukuran}: menghitung himpunan berarti menghitung bloknya.`
              : ` So those ${semua.length} cards are ${akhir} blocks of ${ukuran}: counting selections means counting the blocks.`)}
        </p>
      </div>
    ) : undefined

  return (
    <div data-jumlah-susunan={semua.length} data-jumlah-kelompok={urutanPenting ? semua.length : akhir}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          {nama.map((n, i) => (
            <span key={n} className="flex items-center gap-1">
              {bulatan([i], true)} {n}
            </span>
          ))}
        </div>
        <KisiKelompok
          kartu={semua.map((s) => ({ kunci: s.join(','), isi: bulatan(s) }))}
          kelompok={kelompok.map((g) => g.map((s) => s.join(',')))}
          kumpul={!urutanPenting}
          kolomLepas={kolomLepas}
          kolomKumpul={akhir}
          judulKelompok={(g) => (
            <>
              {bulatan([...(kelompok[g]?.[0] ?? [])].sort((a, b) => a - b), true)}
              <span className="rounded-full bg-indigo-600 px-1.5 text-[0.65rem] font-bold text-white">×{kelompok[g]?.length}</span>
            </>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
