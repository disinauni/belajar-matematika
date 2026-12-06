import type { ReactNode } from 'react'

/**
 * Kotak hasil panggung (#90): hijau kalau tebakan tepat, jingga kalau
 * meleset. Dipakai panggung Unit 3; panggung lama menulis kotak yang sama
 * di tempat.
 */
export function HasilTebakan({ tepat, judul, children }: { readonly tepat: boolean; readonly judul: ReactNode; readonly children: ReactNode }) {
  return (
    <div
      data-hasil-tebakan={tepat ? 'tepat' : 'meleset'}
      className={`rounded-lg border px-3 py-2 text-sm ${
        tepat
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
          : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
      }`}
    >
      <p className="font-semibold">{judul}</p>
      <p className="mt-1">{children}</p>
    </div>
  )
}
