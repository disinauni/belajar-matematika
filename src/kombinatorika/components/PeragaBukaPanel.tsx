import { useState } from 'react'
import { empatNilai } from '../lib/satu-bilangan.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PeragaEmpatPanel } from './PeragaEmpatPanel.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C40 (#100). Audit daya tarik: satu penggeser, empat panel, tapi
 * keempatnya sudah = 10 sebelum ada yang bertanya. Di sini hanya panel
 * ruas yang terbuka, tanpa bilangannya. Pelajar menebak banyak ruas,
 * lalu membuka panel lain satu per satu, dan setiap panel ternyata
 * memberi bilangan yang sama. Penggeser n baru terbuka setelah keempat
 * panel terbuka.
 */
export interface PeragaBukaPanelProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly n: number
  readonly setN: (n: number) => void
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaBukaPanel({ label, pemicu, opsiTebakan, n, setN, lang = 'id', onDicoba }: PeragaBukaPanelProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [terbuka, setTerbuka] = useState(1)
  // n dikunci sampai keempat panel terbuka; hasil memakai n saat menebak.
  const [n0] = useState(n)
  const jawaban = empatNilai(n0).ruas
  const selesai = terbuka >= 4

  const buka = () => {
    if (tebakan === null || selesai) return
    setTerbuka(terbuka + 1)
    if (terbuka + 1 >= 4) onDicoba?.()
  }

  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        data-buka-panel={terbuka + 1}
        disabled={tebakan === null || selesai}
        onClick={buka}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {selesai ? (lang === 'id' ? 'Keempat panel terbuka' : 'All four panels are open') : lang === 'id' ? `Buka panel ${terbuka + 1}` : `Open panel ${terbuka + 1}`}
      </button>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tebak dulu, baru panel lain bisa dibuka.' : 'Guess first, then the other panels can be opened.'}</p>
      )}
      {selesai && <p className="w-full text-xs text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Sekarang geser n, dan perhatikan keempatnya.' : 'Now move n, and watch all four.'}</p>}
    </div>
  )

  const tepat = tebakan === jawaban
  const hasil =
    selesai && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? `Tepat: ${jawaban} ruas.` : `Spot on: ${jawaban} segments.`) : lang === 'id' ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.` : `You guessed ${tebakan}; it is ${jawaban}.`}
      >
        {lang === 'id'
          ? `Empat pertanyaan yang tampak tidak berhubungan: ruas antara ${n0} titik, pasangan dari ${n0} benda, entri C(${n0}, 2) segitiga Pascal, dan koefisien x² pada (1 + x) pangkat ${n0}. Keempatnya ${jawaban}. Itu bukan kebetulan: setiap ruas ADALAH sebuah pasangan titik, dan dua panel lainnya mencacah pasangan yang sama dengan cara lain.`
          : `Four questions that seem unrelated: segments between ${n0} points, pairs from ${n0} objects, the entry C(${n0}, 2) of Pascal's triangle, and the coefficient of x² in (1 + x) to the power ${n0}. All four are ${jawaban}. That is no coincidence: every segment IS a pair of points, and the other two panels count the same pairs in another way.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-buka-panel-terbuka={terbuka}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />} kontrol={kontrol} hasil={hasil}>
        <PeragaEmpatPanel n={n} setN={setN} lang={lang} terbuka={terbuka} nilaiTampil={tebakan === null ? 0 : terbuka} terkunci={!selesai} />
      </PanggungPeraga>
    </div>
  )
}
