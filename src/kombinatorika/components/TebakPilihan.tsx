/**
 * Tebakan kualitatif bersama (#92): sederet tombol pilihan yang terkunci
 * sesudah satu dipilih, dengan atribut `data-tebak-pilihan` seperti C08,
 * C12, dan C21.
 */
export interface TebakPilihanProps<T extends string> {
  readonly opsi: readonly { readonly id: T; readonly teks: string }[]
  readonly nilai: T | null
  readonly onPilih: (id: T) => void
}

export function TebakPilihan<T extends string>({ opsi, nilai, onPilih }: TebakPilihanProps<T>) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {opsi.map((o) => (
        <button
          key={o.id}
          type="button"
          data-tebak-pilihan={o.id}
          aria-pressed={nilai === o.id}
          disabled={nilai !== null}
          onClick={() => onPilih(o.id)}
          className={`rounded-full border-2 px-3 py-1 text-sm font-medium transition ${
            nilai === o.id
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-indigo-300 bg-white text-indigo-700 hover:border-indigo-500 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-300'
          }`}
        >
          {o.teks}
        </button>
      ))}
    </div>
  )
}
