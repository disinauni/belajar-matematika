/**
 * Tebakan sekali pilih sebelum peraga dibuka (pola "tebak dulu" dari audit
 * daya tarik). Sengaja terkunci setelah dipilih: tebakan yang bisa diubah
 * sesudah melihat hasil tidak lagi menjadi komitmen, jadi tidak ada
 * kejutan untuk dibandingkan.
 */
export interface TebakAngkaProps {
  readonly opsi: readonly number[]
  readonly nilai: number | null
  readonly onPilih: (n: number) => void
  readonly lang?: 'id' | 'en'
}

export function TebakAngka({ opsi, nilai, onPilih, lang = 'id' }: TebakAngkaProps) {
  if (nilai !== null)
    return (
      <p data-tebakan={nilai} className="text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Tebakanmu: ' : 'Your guess: '}
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-indigo-600 px-2 font-semibold text-white">
          {nilai}
        </span>
      </p>
    )
  return (
    <div role="group" aria-label={lang === 'id' ? 'Tebakanmu' : 'Your guess'} className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-slate-600 dark:text-slate-400">{lang === 'id' ? 'Tebakanmu:' : 'Your guess:'}</span>
      {opsi.map((n) => (
        <button
          key={n}
          type="button"
          data-tebak={n}
          onClick={() => onPilih(n)}
          className="h-10 min-w-10 rounded-full border-2 border-indigo-300 bg-white px-3 text-base font-semibold text-indigo-700 transition-colors hover:border-indigo-500 hover:bg-indigo-100 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-indigo-900/50"
        >
          {n}
        </button>
      ))}
    </div>
  )
}
