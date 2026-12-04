import { useMemo, useState } from 'react'
import { frekuensiHuruf, hitungSusunanIdentik, hurufKata, kelompokKembar, periksaPembagi } from '../lib/objek-identik.js'
import type { ChipPembagi, StatusPembagi } from '../lib/objek-identik.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Instrumen STRUK kom.C16 -- korpus: "STRUK menyusun pembaginya kelompok
 * demi kelompok"; "yang membedakan adalah STRUK" (rumus multinomial bisa
 * dihafal utuh). Bank chip memuat jawaban (faktorial tiap kelompok kembar)
 * dan pengecoh miskonsepsi: cacah tanpa faktorial (3, 2), faktorial
 * gabungan (5! untuk 2+3 huruf kembar), dan n! seluruh kata.
 */
export interface SusunPembagiExerciseProps {
  readonly kata: string
  readonly bank: readonly ChipPembagi[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const ANGKA = {
  id: ['Nol', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan'],
  en: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'],
} as const

/**
 * Umpan balik STRUK. Huruf dan banyak salinan diambil dari kata soal (dulu
 * tertulis untuk KAKATUA saja), supaya terjemahan boleh memakai kata lain
 * yang strukturnya sama (BANANAS). Untuk KAKATUA, teks Indonesianya sama
 * persis dengan versi lama.
 */
export function pesanPembagi(status: Exclude<StatusPembagi, 'benar'>, kata: string, lang: 'id' | 'en'): string {
  const kembar = kelompokKembar(kata)
  const terbanyak = kembar.reduce<{ huruf: string; cacah: number } | null>((m, k) => (m === null || k.cacah > m.cacah ? k : m), null)
  const sebut = (c: number) => ANGKA[lang][c] ?? String(c)
  switch (status) {
    case 'bukan-faktorial': {
      const tanya = terbanyak
        ? lang === 'id'
          ? ` ${sebut(terbanyak.cacah)} salinan ${terbanyak.huruf} bisa ditukar dengan berapa cara?`
          : ` In how many ways can ${sebut(terbanyak.cacah).toLowerCase()} copies of ${terbanyak.huruf} be swapped?`
        : ''
      return lang === 'id'
        ? `Ada huruf kembar yang kamu bagi dengan banyaknya, bukan dengan banyak cara menukar salinannya.${tanya}`
        : `You divided a repeated letter by how many copies it has, not by the number of ways to swap its copies.${tanya}`
    }
    case 'digabung': {
      const [p, q] = kembar
      if (lang === 'id') {
        const contoh = p && q ? `Tapi ${p.huruf} hanya bisa bertukar dengan ${p.huruf}, dan ${q.huruf} dengan ${q.huruf} — ` : 'Tapi '
        return `Kamu membagi sekali untuk semua huruf kembar sekaligus. ${contoh}${p && q ? 'tiap' : 'setiap'} kelompok punya pembaginya sendiri.`
      }
      const contoh = p && q ? `But ${p.huruf} can only swap with ${p.huruf}, and ${q.huruf} with ${q.huruf}: ` : 'But '
      return `You divided once for all the repeated letters together. ${contoh}each group has its own divisor.`
    }
    case 'kurang':
      return lang === 'id' ? 'Masih ada kelompok huruf kembar yang belum punya pembagi.' : 'There is still a group of repeated letters with no divisor yet.'
    case 'salah':
      return lang === 'id'
        ? 'Pembaginya belum tepat. Lihat lagi: huruf mana yang kembar, dan berapa salinannya?'
        : 'The divisor is not right yet. Look again: which letters repeat, and how many copies does each have?'
  }
}

export function SusunPembagiExercise({ kata, bank, onSelesai, lang = 'id' }: SusunPembagiExerciseProps) {
  const [dipilih, setDipilih] = useState<ChipPembagi[]>([])
  const [status, setStatus] = useState<StatusPembagi | null>(null)
  const [attempts, setAttempts] = useState(0)
  const selesai = status === 'benar'

  const n = hurufKata(kata).length
  const frek = useMemo(() => frekuensiHuruf(kata), [kata])
  const tex = (c: ChipPembagi) => (c.faktorial ? `${c.nilai}!` : `${c.nilai}`)

  const periksa = () => {
    setAttempts((a) => a + 1)
    const s = periksaPembagi(dipilih, kata)
    setStatus(s)
    if (s === 'benar') onSelesai?.()
  }

  return (
    <div data-struk-pembagi-status={selesai ? 'selesai' : 'berjalan'}>
      <p className="mb-1 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Kata ${kata} punya ${n} huruf: ${frek.map((f) => `${f.huruf}×${f.cacah}`).join(', ')}. Susun pembaginya — satu faktor untuk setiap kelompok huruf kembar.`
          : `The word ${kata} has ${n} letters: ${frek.map((f) => `${f.huruf}×${f.cacah}`).join(', ')}. Build the divisor — one factor per group of repeated letters.`}
      </p>
      <div className="mb-2 rounded border border-slate-200 px-3 py-2 text-center dark:border-slate-700" data-pembagi-tersusun={dipilih.map(tex).join('*')}>
        <KatexExpr display expr={`\\dfrac{${n}!}{${dipilih.length ? dipilih.map(tex).join(' \\times ') : '\;?\;'}}${selesai ? ` = ${hitungSusunanIdentik(kata)}` : ''}`} />
      </div>
      {!selesai && (
        <>
          <div className="mb-2 flex flex-wrap gap-1">
            {bank.map((c) => (
              <button
                key={c.id}
                type="button"
                data-chip-pembagi={c.id}
                onClick={() => {
                  setStatus(null)
                  setDipilih((d) => [...d, c])
                }}
                className="rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <KatexExpr expr={tex(c)} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={periksa}
              disabled={dipilih.length === 0}
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              {lang === 'id' ? 'Periksa Pembagi' : 'Check Divisor'}
            </button>
            {dipilih.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setDipilih([])
                  setStatus(null)
                }}
                className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                {lang === 'id' ? 'Ulangi' : 'Retry'}
              </button>
            )}
          </div>
        </>
      )}
      {status && status !== 'benar' && (
        <div role="alert" data-umpan-balik={status} className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {pesanPembagi(status, kata, lang)} ({attempts} {lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Pembagi tepat: satu faktorial untuk setiap kelompok huruf kembar.' : 'Divisor right: one factorial per group of repeated letters.'}
        </div>
      )}
    </div>
  )
}
