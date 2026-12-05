import type { ReactNode } from 'react'
import type { Kategori, Kombinasi } from '../lib/types.js'

/**
 * Pemilih bergambar bersama C01 dan C02 (panggung, #78): satu baris per
 * kategori berisi opsi bergambar, pratinjau pasangan yang sedang dipilih,
 * dan tombol "Tambah ke Daftar". Terkunci sampai pelajar menebak.
 */
export interface PemilihBergambarProps {
  readonly kategori: readonly Kategori[]
  readonly pilihan: readonly number[]
  readonly onPilih: (pilihan: number[]) => void
  readonly onTambah: () => void
  readonly terkunci: boolean
  readonly gambarOpsi: (kategori: number, opsi: number) => ReactNode
  readonly gambarPilihan: (k: Kombinasi) => ReactNode
  readonly lang?: 'id' | 'en'
}

export function PemilihBergambar({ kategori, pilihan, onPilih, onTambah, terkunci, gambarOpsi, gambarPilihan, lang = 'id' }: PemilihBergambarProps) {
  return (
    <div className="space-y-2">
      {kategori.map((kat, ki) => (
        <div key={kat.label} className="flex items-center gap-2">
          <div className="w-16 shrink-0 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{kat.label}</div>
          <div role="group" aria-label={kat.label} className="flex flex-wrap gap-1.5">
            {kat.options.map((opt, oi) => {
              const aktif = pilihan[ki] === oi
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={aktif}
                  disabled={terkunci}
                  onClick={() => {
                    const next = [...pilihan]
                    next[ki] = oi
                    onPilih(next)
                  }}
                  className={`flex w-16 flex-col items-center rounded-lg border-2 px-1 pb-0.5 pt-1 transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    aktif
                      ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-900/40'
                      : 'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800'
                  }`}
                >
                  {gambarOpsi(ki, oi)}
                  <span className="text-[11px] leading-tight text-slate-700 dark:text-slate-200">{opt}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-3 pt-1">
        <div className="flex h-[4.5rem] w-14 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800" aria-hidden="true">
          {gambarPilihan(pilihan)}
        </div>
        <button
          type="button"
          onClick={onTambah}
          disabled={terkunci}
          className="inline-flex items-center justify-center rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-600 dark:hover:bg-slate-500"
        >
          {lang === 'id' ? 'Tambah ke Daftar' : 'Add to List'}
        </button>
        {terkunci && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Tebak dulu, baru lemarinya terbuka.' : 'Guess first, then the wardrobe opens.'}
          </span>
        )}
      </div>
    </div>
  )
}
