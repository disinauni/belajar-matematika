import type { ReactNode } from 'react'

/**
 * Bingkai bersama untuk peraga (agenda evaluasi peraga, pilot C09).
 *
 * Audit daya tarik C01-C40 menemukan peraga terasa seperti formulir:
 * jawaban tampil sebelum pertanyaan, dan tidak ada yang terjadi untuk
 * ditonton. Bingkai ini memaksakan urutan yang sama di setiap peraga:
 *   1. pemicu   -- satu pertanyaan, bukan instruksi;
 *   2. tebakan  -- pelajar berkomitmen sebelum melihat;
 *   3. panggung -- benda yang bisa dimainkan;
 *   4. kontrol  -- sedikit dan besar;
 *   5. hasil    -- dibandingkan dengan tebakan (momen "lho kok").
 * Semua slot kecuali pemicu dan panggung opsional, supaya peraga yang
 * memang tidak butuh tebakan tetap bisa memakai bingkai yang sama.
 */
export interface PanggungPeragaProps {
  readonly label: string
  readonly pemicu: ReactNode
  readonly tebakan?: ReactNode
  readonly kontrol?: ReactNode
  readonly hasil?: ReactNode
  readonly children: ReactNode
}

export function PanggungPeraga({ label, pemicu, tebakan, kontrol, hasil, children }: PanggungPeragaProps) {
  return (
    <div
      data-panggung
      className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900 dark:bg-indigo-950/30"
    >
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
        <span aria-hidden="true">▶</span>
        {label}
      </div>
      <p className="mt-2 text-base font-medium leading-snug text-slate-900 dark:text-white">{pemicu}</p>
      {tebakan && <div className="mt-3">{tebakan}</div>}
      <div className="mt-4 rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
        {children}
      </div>
      {kontrol && <div className="mt-3">{kontrol}</div>}
      {hasil && (
        <div className="mt-3" aria-live="polite">
          {hasil}
        </div>
      )}
    </div>
  )
}
