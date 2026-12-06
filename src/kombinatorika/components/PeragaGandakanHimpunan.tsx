import { useState } from 'react'
import { HURUF, labelHimpunan } from '../lib/himpunan-bagian.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C38 (#100). Audit daya tarik: saklar a/b/c/d hanya menyorot
 * satu himpunan di daftar yang sudah lengkap. Di sini daftarnya dibangun:
 * mulai dari ∅ saja, dan setiap huruf baru menggandakan kartunya, karena
 * setiap himpunan lama muncul lagi dengan huruf itu. Kartu baru disorot.
 * 1 → 2 → 4 → 8 → 16, sebelum peraga lama mengelompokkannya menurut ukuran.
 */
export interface PeragaGandakanHimpunanProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const N = 4

export function PeragaGandakanHimpunan({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaGandakanHimpunanProps) {
  const [k, setK] = useState(0)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const selesai = k >= N
  const huruf = [...HURUF.slice(0, N)]
  const jawaban = 2 ** N

  const tambah = () => {
    if (tebakan === null || selesai) return
    setK(k + 1)
    if (k + 1 >= N) onDicoba?.()
  }

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        data-tambah-huruf={huruf[k] ?? ''}
        disabled={tebakan === null || selesai}
        onClick={tambah}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {selesai ? (lang === 'id' ? 'Semua huruf sudah masuk' : 'Every letter is in') : lang === 'id' ? `Tambah ${huruf[k]}` : `Add ${huruf[k]}`}
      </button>
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {2 ** k}
        </span>{' '}
        {lang === 'id' ? 'himpunan bagian' : 'subsets'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru hurufnya bisa ditambahkan.' : 'Guess first, then the letters can be added.'}</p>
      )}
    </div>
  )

  const tepat = tebakan === jawaban
  const hasil =
    selesai && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? `Tepat: ${jawaban}.` : `Spot on: ${jawaban}.`) : lang === 'id' ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.` : `You guessed ${tebakan}; it is ${jawaban}.`}
      >
        {lang === 'id'
          ? `Setiap huruf baru menggandakan: setiap himpunan bagian yang lama muncul dua kali, tanpa dan dengan huruf itu. 1, 2, 4, 8, ${jawaban}, jadi ${N} huruf memberi 2 × 2 × 2 × 2 = 2⁴. ∅ dan {a, b, c, d} sendiri ikut terhitung.`
          : `Every new letter doubles: every old subset appears twice, without and with that letter. 1, 2, 4, 8, ${jawaban}, so ${N} letters give 2 × 2 × 2 × 2 = 2⁴. ∅ and {a, b, c, d} itself are counted too.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-gandakan-himpunan={k}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />} kontrol={kontrol} hasil={hasil}>
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {k === 0
            ? lang === 'id'
              ? 'Belum ada huruf: satu-satunya himpunan bagian adalah himpunan kosong.'
              : 'No letters yet: the only subset is the empty set.'
            : lang === 'id'
              ? `Huruf ${huruf.slice(0, k).join(', ')}. Kartu hijau: yang baru, yaitu kartu lama ditambah ${huruf[k - 1]}.`
              : `Letters ${huruf.slice(0, k).join(', ')}. Green cards: the new ones, the old cards with ${huruf[k - 1]} added.`}
        </p>
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
          {Array.from({ length: 2 ** k }, (_, m) => {
            const baru = k > 0 && m >= 2 ** (k - 1)
            return (
              <div
                key={m}
                data-kartu-himpunan={labelHimpunan(m, N)}
                data-baru={baru ? 'ya' : 'tidak'}
                className={`flex h-9 items-center justify-center whitespace-nowrap rounded-md border font-mono text-[0.65rem] shadow-sm transition duration-500 starting:scale-75 starting:opacity-0 motion-reduce:transition-none sm:text-xs ${
                  baru
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {/* Tanpa spasi supaya {a,b,c,d} muat di kartu HP. */}
                {labelHimpunan(m, N).replace(/, /g, ',')}
              </div>
            )
          })}
        </div>
      </PanggungPeraga>
    </div>
  )
}
