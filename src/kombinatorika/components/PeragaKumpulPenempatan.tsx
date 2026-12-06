import { useMemo, useState } from 'react'
import { kunciKelompok, semuaPenempatan } from '../lib/empat-kasus.js'
import { HasilTebakan } from './HasilTebakan.js'
import { KisiKelompok } from './KisiKelompok.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C26 (#94). Audit daya tarik: 81 kode teks dalam kisi, tanpa
 * pertanyaan. Di sini setiap penempatan mentah (objek 1–4 ke kotak x, y,
 * z) adalah satu kartu kecil. Pelajar menebak berapa kelompok tersisa
 * kalau objeknya identik, lalu saklar mengumpulkan kartu yang hanya beda
 * nomor objeknya ke satu lajur. Lajurnya tidak sama besar (×1 sampai
 * ×12), dan itulah alasan kasus ini tidak bisa diselesaikan dengan
 * membagi.
 */
export interface PeragaKumpulPenempatanProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const K = 4
const N = 3
const KOTAK = 'xyz'

export function PeragaKumpulPenempatan({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaKumpulPenempatanProps) {
  const [identik, setIdentik] = useState(false)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const { kartu, kelompok, judul } = useMemo(() => {
    const semua = semuaPenempatan(K, N)
    const m = new Map<string, string[]>()
    for (const p of semua) {
      const g = kunciKelompok(p, N, true, false)
      m.set(g, [...(m.get(g) ?? []), p.map((b) => KOTAK[b]).join('')])
    }
    // Lajur kecil dulu, supaya tiap blok lajur kira-kira sama tinggi.
    const urut = [...m.entries()].sort((a, b) => a[1].length - b[1].length || a[0].localeCompare(b[0]))
    return {
      kartu: semua.map((p) => p.map((b) => KOTAK[b]).join('')),
      kelompok: urut.map(([, v]) => v),
      judul: urut.map(([g]) => g),
    }
  }, [])
  const ukuran = [...new Set(kelompok.map((g) => g.length))].sort((a, b) => a - b)

  const ubah = (nyala: boolean) => {
    setIdentik(nyala)
    if (nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={identik} onUbah={ubah} nonaktif={tebakan === null} label={lang === 'id' ? 'Objeknya identik' : 'Objects are identical'} />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {identik ? kelompok.length : kartu.length}
        </span>{' '}
        {identik ? (lang === 'id' ? 'kelompok' : 'groups') : lang === 'id' ? 'penempatan' : 'placements'}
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
        tepat={tebakan === kelompok.length}
        judul={
          tebakan === kelompok.length
            ? lang === 'id'
              ? `Tepat: ${kelompok.length} kelompok.`
              : `Spot on: ${kelompok.length} groups.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${kelompok.length}.`
              : `You guessed ${tebakan}; it is ${kelompok.length}.`
        }
      >
        {lang === 'id'
          ? `Kalau objeknya identik, yang tersisa hanya berapa objek di tiap kotak, dan itu bintang dan sekat dari C25. Perhatikan ukuran lajurnya: ${ukuran.map((u) => `×${u}`).join(', ')}. Karena tidak sama besar, ${kartu.length} tidak bisa dibagi dengan satu bilangan untuk mendapat ${kelompok.length}; yang berhasil adalah mencacah kelompoknya langsung.`
          : `If the objects are identical, all that is left is how many objects go in each box, and that is stars and bars from C25. Look at the lane sizes: ${ukuran.map((u) => `×${u}`).join(', ')}. Because they are not the same size, ${kartu.length} cannot be divided by one number to get ${kelompok.length}; what works is counting the groups directly.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-kumpul-penempatan={identik ? 'identik' : 'beda'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id'
            ? 'Setiap kartu: huruf ke-i = kotak tempat objek ke-i. Misalnya xxyz: objek 1 dan 2 di x, objek 3 di y, objek 4 di z.'
            : 'Each card: letter i = the box of object i. For example xxyz: objects 1 and 2 in x, object 3 in y, object 4 in z.'}
        </p>
        <KisiKelompok
          kartu={kartu.map((k) => ({ kunci: k, isi: <span className="font-mono text-[0.65rem] leading-none text-slate-700 sm:text-xs dark:text-slate-200">{k}</span> }))}
          kelompok={kelompok}
          kumpul={identik}
          kolomLepas={9}
          kolomKumpul={5}
          tinggiKartu={20}
          judulKelompok={(g) => (
            <span className="flex flex-col items-center leading-tight">
              <span className="font-mono text-[0.65rem]">
                {(judul[g] ?? '')
                  .replace(/[()]/g, '')
                  .split(',')
                  .map((c, i) => `${KOTAK[i]}${c}`)
                  .join(' ')}
              </span>
              <span className={`rounded-full px-1.5 text-[0.6rem] font-bold text-white ${(kelompok[g]?.length ?? 0) > 1 ? 'bg-indigo-600' : 'bg-slate-400'}`}>×{kelompok[g]?.length}</span>
            </span>
          )}
        />
      </PanggungPeraga>
    </div>
  )
}
