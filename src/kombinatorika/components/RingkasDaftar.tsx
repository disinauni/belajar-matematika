import { useState } from 'react'
import { DaftarTerurutView } from './DaftarTerurutView.js'
import { KatexExpr } from './KatexExpr.js'
import { hitungTotalPerkalian } from '../lib/aturan-perkalian.js'
import type { Kategori, Kombinasi } from '../lib/types.js'

/**
 * "Daftar C01 yang runtuh jadi satu perkalian saat tombol 'ringkas'
 * ditekan. Perpindahan daftar->bilangan terjadi di layar, tidak
 * diceritakan." (kom.C03). Tidak ada prop lubang -- di C03 daftar SELALU
 * pra-lengkap (auto-generated, bukan dibangun manual), jadi tidak pernah
 * ada lubang untuk ditandai.
 */
export interface RingkasDaftarProps {
  readonly kategori: readonly Kategori[]
  readonly terurut: readonly Kombinasi[]
  readonly lang?: 'id' | 'en'
}

export function RingkasDaftar({ kategori, terurut, lang = 'id' }: RingkasDaftarProps) {
  const [ringkas, setRingkas] = useState(false)

  return (
    <div data-ringkas-status={ringkas ? 'ringkas' : 'daftar'}>
      <button
        type="button"
        onClick={() => setRingkas((prev) => !prev)}
        className="mb-2 text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        {ringkas ? (lang === 'id' ? 'Tampilkan Daftar' : 'Show List') : lang === 'id' ? 'Ringkas' : 'Summarize'}
      </button>
      {ringkas ? (
        <div className="rounded border border-slate-200 p-4 text-lg dark:border-slate-700">
          <KatexExpr
            display
            expr={`${kategori.map((k) => k.options.length).join(' \\times ')} = ${hitungTotalPerkalian(kategori)}`}
          />
        </div>
      ) : (
        <DaftarTerurutView kategori={kategori} terurut={terurut} lubang={[]} lang={lang} />
      )}
    </div>
  )
}
