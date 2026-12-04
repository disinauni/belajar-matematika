import { useState } from 'react'

/**
 * Instrumen SYM generik (kom.C21, dipakai ulang C22/C23): siswa mengetik
 * ekspresi, `periksa` memutuskan dan menyusun umpan balik. Parser &
 * pembanding di src/lib/sym/ (disalin dari input-ekspresi, PR #21).
 * Tanpa pratinjau KaTeX -- dicatat sebagai batasan di README.
 */
export interface HasilIsianSym {
  readonly benar: boolean
  readonly pesan: string
  readonly status?: string
}

export interface IsianSymExerciseProps {
  readonly prompt: string
  readonly periksa: (input: string) => HasilIsianSym
  readonly placeholder?: string
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function IsianSymExercise({ prompt, periksa, placeholder, onBenar, lang = 'id' }: IsianSymExerciseProps) {
  const [input, setInput] = useState('')
  const [hasil, setHasil] = useState<HasilIsianSym | null>(null)
  const [attempts, setAttempts] = useState(0)
  const benar = hasil?.benar === true

  const kirim = () => {
    const h = periksa(input)
    setAttempts((a) => a + 1)
    setHasil(h)
    if (h.benar) onBenar?.()
  }

  return (
    <div data-sym-status={benar ? 'benar' : 'belum'} data-sym-hasil={hasil?.status ?? ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setHasil(null)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && input.trim() !== '' && !benar) kirim()
          }}
          disabled={benar}
          placeholder={placeholder}
          spellCheck={false}
          aria-label={lang === 'id' ? 'Ekspresimu' : 'Your expression'}
          className="min-w-0 flex-1 rounded border border-slate-300 px-2.5 py-1.5 font-mono text-sm text-slate-800 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        />
        <button
          type="button"
          onClick={kirim}
          disabled={benar || input.trim() === ''}
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id'
          ? 'Tulis: n! untuk faktorial, * atau spasi untuk kali, / untuk bagi, ^ untuk pangkat, tanda kurung seperlunya.'
          : 'Write: n! for factorial, * or a space for times, / for divide, ^ for powers, brackets as needed.'}
      </p>
      {hasil && (
        <div
          role={hasil.benar ? 'status' : 'alert'}
          className={
            hasil.benar
              ? 'mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {hasil.pesan} ({attempts} {lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})
        </div>
      )}
    </div>
  )
}
