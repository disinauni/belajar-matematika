import { useMemo, useState } from 'react'
import { rincikanHimpunan, type DuaHimpunan } from '../lib/himpunan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C04 (#78): dua kelompok kartu bilangan, lalu satu saklar
 * "Satukan". Kartu-kartu meluncur ke satu kumpulan yang terurut, dan
 * bilangan yang ada di kedua kelompok jatuh ke tempat yang sama dan
 * menumpuk. Hitung-dobel jadi sesuatu yang dilihat terjadi (kartu ada 10,
 * tempatnya cuma 8), bukan angka yang sudah ditulis merah sejak awal.
 *
 * Pola geraknya sama dengan pilot C09: posisi dihitung di sini, geraknya
 * transisi CSS left/top, dimatikan oleh prefers-reduced-motion.
 */
export interface PeragaSatukanProps {
  readonly dua: DuaHimpunan
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  /** Dipanggil sekali, saat kelompok pertama kali disatukan setelah menebak. */
  readonly onDicoba?: () => void
}

const KOLOM_AWAL = 6
const KOLOM_GABUNG = 4
const TINGGI_BARIS = 52
const GESER = 6

export function PeragaSatukan({ dua, label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaSatukanProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [satu, setSatu] = useState(false)
  const [dicoba, setDicoba] = useState(false)
  const r = useMemo(() => rincikanHimpunan(dua), [dua])
  const kolomAwal = Math.max(KOLOM_AWAL, dua.anggotaA.length, dua.anggotaB.length)
  const kartu = useMemo(
    () => [
      ...[...dua.anggotaA].sort((a, b) => a - b).map((n, i) => ({ n, asal: 'a' as const, i })),
      ...[...dua.anggotaB].sort((a, b) => a - b).map((n, i) => ({ n, asal: 'b' as const, i })),
    ],
    [dua],
  )
  const total = kartu.length
  const benar = r.ukuranGabungan

  // Posisi: sebelum disatukan, baris A di atas dan baris B di bawah (di bawah label masing-masing).
  // Sesudahnya, setiap bilangan berbeda mendapat satu tempat di kisi 4 kolom; kartu B yang
  // bilangannya juga ada di A jatuh ke tempat yang sama, sedikit bergeser.
  const posisi = (k: (typeof kartu)[number]) => {
    if (!satu) return { kiri: `${(k.i * 100) / kolomAwal}%`, atas: (k.asal === 'a' ? 0 : 1) * (TINGGI_BARIS + 22) + 20, lapis: 0 }
    const t = r.gabungan.indexOf(k.n)
    const lapis = k.asal === 'b' && r.keduanya.includes(k.n) ? 1 : 0
    return {
      kiri: `calc(${((t % KOLOM_GABUNG) * 100) / KOLOM_GABUNG}% + ${lapis * GESER}px)`,
      atas: Math.floor(t / KOLOM_GABUNG) * TINGGI_BARIS + 20 + lapis * GESER,
      lapis,
    }
  }
  const tinggi = 2 * (TINGGI_BARIS + 22) + 8

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar
        nyala={satu}
        onUbah={(v) => {
          setSatu(v)
          if (v && !dicoba) {
            setDicoba(true)
            onDicoba?.()
          }
        }}
        nonaktif={tebakan === null}
        label={lang === 'id' ? 'Satukan kedua kelompok' : 'Combine both groups'}
      />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{total}</span> {lang === 'id' ? 'kartu' : 'cards'}
        {satu && (
          <>
            {' · '}
            <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {benar}
            </span>{' '}
            {lang === 'id' ? 'bilangan berbeda' : 'different numbers'}
          </>
        )}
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
      <div
        data-hasil-tebakan={tebakan === benar ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tebakan === benar
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tebakan === benar
            ? lang === 'id'
              ? `Tepat: ${benar}.`
              : `Spot on: ${benar}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${benar}.`
              : `You guessed ${tebakan}; it is ${benar}.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Kartunya ada ${total}, tapi ${r.keduanya.join(' dan ')} masuk ke kedua kelompok, jadi kartunya menumpuk di tempat yang sama. Menjumlahkan ${r.ukuranA} + ${r.ukuranB} menghitung bilangan-bilangan itu dua kali.`
            : `There are ${total} cards, but ${r.keduanya.join(' and ')} belong to both groups, so their cards stack in the same spot. Adding ${r.ukuranA} + ${r.ukuranB} counts those numbers twice.`}
        </p>
      </div>
    ) : undefined

  return (
    <div data-satukan={satu ? 'satu' : 'pisah'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="relative" style={{ height: tinggi }}>
          <div
            className={`absolute left-0 top-0 text-xs font-semibold uppercase tracking-wide text-indigo-700 transition-opacity duration-500 dark:text-indigo-300 ${satu ? 'opacity-0' : ''}`}
          >
            {dua.labelA}
          </div>
          <div
            className={`absolute left-0 text-xs font-semibold uppercase tracking-wide text-amber-700 transition-opacity duration-500 dark:text-amber-300 ${satu ? 'opacity-0' : ''}`}
            style={{ top: TINGGI_BARIS + 22 }}
          >
            {dua.labelB}
          </div>
          <div
            className={`absolute left-0 top-0 text-xs font-semibold uppercase tracking-wide text-slate-600 transition-opacity duration-500 dark:text-slate-300 ${satu ? '' : 'opacity-0'}`}
            aria-hidden={!satu}
          >
            {lang === 'id' ? 'Satu kumpulan' : 'One collection'}
          </div>
          {kartu.map((k) => {
            const p = posisi(k)
            return (
              <div
                key={`${k.asal}-${k.n}`}
                data-kartu-bilangan={k.n}
                data-asal={k.asal}
                className={`absolute flex h-10 items-center justify-center rounded-lg border-2 text-lg font-bold tabular-nums shadow-sm transition-[left,top] duration-700 ease-in-out motion-reduce:transition-none ${
                  k.asal === 'a'
                    ? 'border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100'
                    : 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950 dark:text-amber-100'
                }`}
                style={{ width: `calc(${100 / kolomAwal}% - 8px)`, left: p.kiri, top: p.atas, zIndex: 10 + p.lapis }}
              >
                {k.n}
                {satu && p.lapis === 1 && (
                  <span className="absolute -right-2 -top-2 rounded-full bg-rose-600 px-1.5 text-xs font-bold leading-5 text-white shadow">×2</span>
                )}
              </div>
            )
          })}
        </div>
      </PanggungPeraga>
    </div>
  )
}
