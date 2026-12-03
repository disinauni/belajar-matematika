import { useState } from 'react'
import { BATAS_N_SIMETRI, ujiSimetriTuntas } from '../lib/simetri.js'
import type { HasilUjiSimetri, JenisKlaimSimetri } from '../lib/simetri.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Instrumen DRAG (cakupan: tuntas, batas_tuntas 8) kom.C15 -- korpus:
 * "klaim simetri diuji pada SEMUA pasangan sampai batas, bukan sebagian".
 * Dua klaim wajib diuji: simetri untuk C (bertahan di 45 pasangan) dan
 * klaim tandingan untuk P (runtuh) -- yang kedua menyerang miskonsepsi #4
 * ("simetri dikira berlaku juga untuk P(n,k)") dengan contoh penyangkal
 * dari mesin, bukan dengan larangan.
 */
export interface UjiSimetriExerciseProps {
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const TEX: Record<JenisKlaimSimetri, string> = {
  C: 'C(n,k) = C(n,n-k)',
  P: 'P(n,k) = P(n,n-k)',
}

export function UjiSimetriExercise({ onSelesai, lang = 'id' }: UjiSimetriExerciseProps) {
  const [hasil, setHasil] = useState<Partial<Record<JenisKlaimSimetri, HasilUjiSimetri>>>({})
  const [selesai, setSelesai] = useState(false)

  const uji = (j: JenisKlaimSimetri) => {
    const baru = { ...hasil, [j]: ujiSimetriTuntas(j) }
    setHasil(baru)
    if (!selesai && baru.C && baru.P) {
      setSelesai(true)
      onSelesai?.()
    }
  }

  return (
    <div data-drag-simetri-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Uji kedua klaim di bawah pada SEMUA pasangan (n, k) dengan n ≤ ${BATAS_N_SIMETRI}. Mesin mencacah himpunan dan susunannya satu per satu — bukan memakai rumus.`
          : `Test both claims below on EVERY pair (n, k) with n ≤ ${BATAS_N_SIMETRI}. The machine counts the sets and arrangements one by one — not with a formula.`}
      </p>
      <div className="space-y-2">
        {(['C', 'P'] as const).map((j) => {
          const h = hasil[j]
          return (
            <div key={j} className="rounded border border-slate-200 p-2 dark:border-slate-700" data-klaim={j}>
              <div className="flex items-center justify-between gap-2">
                <KatexExpr expr={TEX[j]} />
                <button
                  type="button"
                  data-uji-klaim={j}
                  onClick={() => uji(j)}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  {lang === 'id' ? 'Uji Tuntas' : 'Exhaustive Test'}
                </button>
              </div>
              {h && (
                <div
                  data-hasil-klaim={h.semuaBenar ? 'bertahan' : 'runtuh'}
                  className={
                    h.semuaBenar
                      ? 'mt-2 text-sm text-emerald-700 dark:text-emerald-300'
                      : 'mt-2 text-sm text-red-700 dark:text-red-300'
                  }
                >
                  {h.semuaBenar
                    ? lang === 'id'
                      ? `Bertahan di seluruh ${h.diuji} pasangan.`
                      : `Holds on all ${h.diuji} pairs.`
                    : lang === 'id'
                      ? `Runtuh: gagal di ${h.jumlahGagal} dari ${h.diuji} pasangan. Contoh: n=${h.contohGagal?.n}, k=${h.contohGagal?.k} memberi ${h.contohGagal?.kiri} di kiri tapi ${h.contohGagal?.kanan} di kanan.`
                      : `Collapses: fails on ${h.jumlahGagal} of ${h.diuji} pairs. Example: n=${h.contohGagal?.n}, k=${h.contohGagal?.k} gives ${h.contohGagal?.kiri} on the left but ${h.contohGagal?.kanan} on the right.`}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
