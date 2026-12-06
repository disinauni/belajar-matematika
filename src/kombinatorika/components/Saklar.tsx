/**
 * Saklar nyala/mati bersama untuk panggung peraga. Tetap <input
 * type="checkbox" role="switch"> di dalam <label>, jadi bisa dipakai
 * keyboard dan pembaca layar; tampilannya pil besar supaya mudah disentuh
 * di HP. Gerak kenop dimatikan oleh prefers-reduced-motion.
 */
export interface SaklarProps {
  readonly nyala: boolean
  readonly onUbah: (nyala: boolean) => void
  readonly label: string
  readonly nonaktif?: boolean
}

export function Saklar({ nyala, onUbah, label, nonaktif = false }: SaklarProps) {
  return (
    <label
      className={`inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium ${
        nonaktif
          ? 'cursor-not-allowed border-slate-200 text-slate-400 dark:border-slate-700 dark:text-slate-500'
          : 'cursor-pointer border-indigo-300 bg-white text-slate-800 dark:border-indigo-700 dark:bg-slate-900 dark:text-slate-100'
      }`}
    >
      <input
        type="checkbox"
        role="switch"
        checked={nyala}
        disabled={nonaktif}
        onChange={(e) => onUbah(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 shrink-0 rounded-full bg-slate-300 transition-colors peer-checked:bg-indigo-600 peer-disabled:opacity-50 dark:bg-slate-600 motion-reduce:transition-none after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5 motion-reduce:after:transition-none"
      />
      {label}
    </label>
  )
}
