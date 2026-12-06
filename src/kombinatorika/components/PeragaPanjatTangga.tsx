import { useState } from 'react'
import { T } from '../lib/tangga.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C29 (#96). Audit daya tarik: naik +1/+2 dan tabel terisi,
 * tapi tabelnya sudah ada sebelum pelajar naik. Di sini pelajar menebak
 * dulu banyaknya cara menaiki n anak tangga, lalu menaikinya sendiri:
 * tokohnya melompat satu atau dua anak tangga, dan setiap jalur yang
 * sampai ke atas masuk koleksi, diwarnai menurut langkah terakhirnya.
 * Koleksi yang lengkap sudah terbelah dua, persis T(n−1) + T(n−2).
 */
export interface PeragaPanjatTanggaProps {
  readonly label: string
  readonly pemicu: string
  readonly n: number
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaPanjatTangga({ label, pemicu, n, opsiTebakan, lang = 'id', onDicoba }: PeragaPanjatTanggaProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [jalan, setJalan] = useState<readonly number[]>([])
  const [koleksi, setKoleksi] = useState<readonly string[]>([])
  const [ganda, setGanda] = useState(false)
  const [dicoba, setDicoba] = useState(false)
  const tinggi = jalan.reduce((a, b) => a + b, 0)
  const jawaban = T(n)

  const langkah = (d: 1 | 2) => {
    const baru = [...jalan, d]
    const t = tinggi + d
    setGanda(false)
    if (t < n) {
      setJalan(baru)
      return
    }
    const k = baru.join('+')
    setJalan(baru)
    if (koleksi.includes(k)) {
      setGanda(true)
    } else {
      const kol = [...koleksi, k]
      setKoleksi(kol)
      if (kol.length >= jawaban && !dicoba) {
        setDicoba(true)
        onDicoba?.()
      }
    }
    // Tokoh tetap di puncak sebentar, lalu turun lagi untuk jalur berikutnya.
    window.setTimeout(() => setJalan([]), 700)
  }

  const btn =
    'h-10 min-w-12 rounded-full border-2 border-indigo-300 px-3 text-base font-semibold text-indigo-700 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-700 dark:text-indigo-200 dark:hover:bg-indigo-900/40'
  const sampai = tinggi >= n
  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" data-naik="1" className={btn} disabled={tebakan === null || sampai || tinggi + 1 > n} onClick={() => langkah(1)}>
        +1
      </button>
      <button type="button" data-naik="2" className={btn} disabled={tebakan === null || sampai || tinggi + 2 > n} onClick={() => langkah(2)}>
        +2
      </button>
      <span className="font-mono text-sm text-slate-700 dark:text-slate-300" data-jalan-panggung={jalan.join('+')}>
        {jalan.length ? jalan.join(' + ') : '—'}
      </span>
      <p className="w-full text-xs text-slate-500 dark:text-slate-400">
        {tebakan === null
          ? lang === 'id'
            ? 'Tebak dulu, baru tangganya bisa dinaiki.'
            : 'Guess first, then you can climb.'
          : ganda
            ? lang === 'id'
              ? 'Jalur itu sudah ada di koleksi. Coba urutan lain.'
              : 'That path is already in the collection. Try another order.'
            : dicoba
              ? lang === 'id'
                ? 'Koleksinya lengkap.'
                : 'The collection is complete.'
              : lang === 'id'
                ? `Naiki sampai ke atas dengan urutan yang berbeda-beda. Jalur ditemukan: ${koleksi.length}.`
                : `Climb to the top in different orders. Paths found: ${koleksi.length}.`}
      </p>
    </div>
  )

  const akhir1 = koleksi.filter((k) => k.endsWith('1'))
  const akhir2 = koleksi.filter((k) => k.endsWith('2'))
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === jawaban}
        judul={
          tebakan === jawaban
            ? lang === 'id'
              ? `Tepat: ${jawaban} jalur.`
              : `Spot on: ${jawaban} paths.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `Lihat warnanya. ${akhir1.length} jalur berakhir dengan langkah 1: tanpa langkah terakhir itu, masing-masing adalah jalur ke anak tangga ${n - 1}. ${akhir2.length} jalur berakhir dengan langkah 2: masing-masing jalur ke anak tangga ${n - 2}. Jadi T(${n}) = T(${n - 1}) + T(${n - 2}) = ${akhir1.length} + ${akhir2.length}.`
          : `Look at the colours. ${akhir1.length} paths end with a step of 1: without that last step, each is a path to stair ${n - 1}. ${akhir2.length} paths end with a step of 2: each is a path to stair ${n - 2}. So T(${n}) = T(${n - 1}) + T(${n - 2}) = ${akhir1.length} + ${akhir2.length}.`}
      </HasilTebakan>
    ) : undefined

  // Tangga: anak tangga ke-i (1..n) setinggi i, tokoh di atas anak tangga ke-tinggi.
  const lebar = 100 / (n + 1)
  return (
    <div data-panjat-tangga={koleksi.length}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="relative mx-auto h-36 w-full max-w-sm" data-tangga-panggung>
          {Array.from({ length: n }, (_, i) => (
            <div
              key={i}
              className={`absolute bottom-0 rounded-t border-x border-t ${i + 1 === n ? 'border-emerald-400 bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-900/40' : 'border-amber-300 bg-amber-100 dark:border-amber-700 dark:bg-amber-900/30'}`}
              style={{ left: `${(i + 1) * lebar}%`, width: `${lebar}%`, height: `${((i + 1) / n) * 75}%` }}
            >
              <span className="absolute bottom-0.5 left-1 text-[0.6rem] text-slate-500">{i + 1}</span>
            </div>
          ))}
          <div className="absolute bottom-0 left-0 border-t border-slate-300 dark:border-slate-600" style={{ width: `${lebar}%` }} />
          <span
            aria-hidden="true"
            data-tokoh={tinggi}
            className="absolute flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white shadow transition-all duration-500 ease-out motion-reduce:transition-none"
            style={{ left: `${(tinggi + 0.5) * lebar}%`, bottom: `calc(${(tinggi / n) * 75}% + 2px)` }}
          >
            ●
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { daftar: akhir1, judul: lang === 'id' ? 'langkah terakhir 1' : 'last step 1', warna: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-300', data: '1' },
            { daftar: akhir2, judul: lang === 'id' ? 'langkah terakhir 2' : 'last step 2', warna: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-300', data: '2' },
          ].map((k) => (
            <div key={k.data} data-koleksi-akhir={k.data} data-cacah={k.daftar.length} className={`min-h-12 rounded-lg p-2 ${k.warna}`}>
              <div className="mb-1 text-xs font-medium">
                {k.judul}: {k.daftar.length}
              </div>
              <div className="flex flex-wrap gap-1">
                {k.daftar.map((j) => (
                  <span key={j} className="rounded bg-white/70 px-1.5 font-mono text-xs transition duration-500 starting:scale-75 starting:opacity-0 dark:bg-slate-900/40">
                    {j}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PanggungPeraga>
    </div>
  )
}
