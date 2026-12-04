import { useState } from 'react'
import { pecahanSama } from '../lib/peluang-rasio.js'

/**
 * Instrumen NUM berbentuk pecahan (kom.C34, dipakai ulang C35-C36) --
 * pembilang dan penyebut diisi terpisah. Pecahan SETARA diterima: tidak
 * wajib disederhanakan (korpus: "peluang dikira harus disederhanakan
 * supaya benar"). Hasil > 1 diberi pesan khusus: bukti salah cacah.
 */
export interface IsianPecahanExerciseProps {
  readonly prompt: string
  readonly target: readonly [number, number]
  readonly umpanBalik?: (p: number, q: number) => string | null
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function IsianPecahanExercise({ prompt, target, umpanBalik, onBenar, lang = 'id' }: IsianPecahanExerciseProps) {
  const [p, setP] = useState('')
  const [q, setQ] = useState('')
  const [pesan, setPesan] = useState<string | null>(null)
  const [benar, setBenar] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const input = 'w-20 rounded border border-slate-300 px-2 py-1 text-center text-sm dark:border-slate-600 dark:bg-slate-800'
  const periksa = () => {
    const a = Number.parseInt(p, 10)
    const b = Number.parseInt(q, 10)
    setAttempts((x) => x + 1)
    if (pecahanSama(a, b, target[0], target[1])) {
      setBenar(true)
      setPesan(null)
      onBenar?.()
      return
    }
    if (b > 0 && a > b) setPesan(lang === 'id' ? `${a}/${b} lebih dari 1. Peluang tidak pernah lebih dari 1 — ini bukan "hampir pasti", ini bukti bahwa pembilang dan penyebut tidak mencacah hal yang sama.` : `${a}/${b} is more than 1. A probability is never more than 1. This is not "almost certain": it is proof that the numerator and the denominator do not count the same thing.`)
    else setPesan(umpanBalik?.(a, b) ?? (lang === 'id' ? 'Belum tepat, coba lagi.' : 'Not quite, try again.'))
  }
  return (
    <div data-pecahan-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <div className="flex items-center gap-2">
        <div className="flex flex-col items-center gap-1">
          <input type="number" aria-label={lang === 'id' ? 'pembilang' : 'numerator'} value={p} disabled={benar} onChange={(e) => setP(e.target.value)} className={input} data-input-pembilang />
          <div className="h-px w-20 bg-slate-500" />
          <input type="number" aria-label={lang === 'id' ? 'penyebut' : 'denominator'} value={q} disabled={benar} onChange={(e) => setQ(e.target.value)} className={input} data-input-penyebut />
        </div>
        <button type="button" disabled={benar || p === '' || q === ''} onClick={periksa} className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      </div>
      {attempts > 0 && (
        <div role={benar ? 'status' : 'alert'} className={`mt-2 rounded border px-3 py-2 text-sm ${benar ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' : 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'}`}>
          {benar
            ? lang === 'id'
              ? `Tepat${p !== String(target[0]) ? ` — ${p}/${q} sama dengan ${target[0]}/${target[1]}; tidak perlu disederhanakan untuk benar` : ''}.`
              : `Right${p !== String(target[0]) ? `: ${p}/${q} equals ${target[0]}/${target[1]}; it does not need to be simplified to be correct` : ''}.`
            : pesan}{' '}
          ({attempts} {lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})
        </div>
      )}
    </div>
  )
}
