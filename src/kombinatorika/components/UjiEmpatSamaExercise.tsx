import { useState } from 'react'
import { BATAS_EMPAT, ujiKlaimEmpat } from '../lib/satu-bilangan.js'
import type { HasilKlaimEmpat, IdKlaimEmpat } from '../lib/satu-bilangan.js'

/**
 * Instrumen DRAG kom.C40 (cakupan: tuntas) -- korpus: untuk klaim
 * "keempatnya selalu sama". Dua pengecoh ikut diuji: "diagonal = C(n,2)"
 * (miskonsepsi: rumus diagonal dikira fakta lepas) dan "pasangan = n²/2".
 * Selesai setelah klaim utama lolos.
 */
const KLAIM: readonly { id: IdKlaimEmpat; teks: string; en: string }[] = [
  { id: 'setengah-kuadrat', teks: 'banyak pasangan dari n benda = n²/2', en: 'the number of pairs from n objects = n²/2' },
  { id: 'empat-sama', teks: 'keempat panel selalu menunjukkan bilangan yang sama', en: 'the four panels always show the same number' },
  { id: 'diagonal-c-n-2', teks: 'banyak diagonal segi-n = C(n, 2)', en: 'the number of diagonals of an n-gon = C(n, 2)' },
]

export function UjiEmpatSamaExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [hasil, setHasil] = useState<Partial<Record<IdKlaimEmpat, HasilKlaimEmpat>>>({})
  const selesai = hasil['empat-sama']?.lolos === true
  return (
    <div data-drag-empat-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? `Mesin menghitung tiap panel dengan caranya sendiri — memeriksa ruas antartitik, mendaftar pasangan, menjumlah segitiga Pascal, mengalikan (1 + x) berulang — untuk SETIAP n dari 0 sampai ${BATAS_EMPAT}. Tidak satu pun memakai rumus n(n − 1)/2.` : `The machine works out each panel in its own way, by checking the segments between points, listing the pairs, adding up Pascal’s triangle and multiplying out (1 + x) again and again, for EVERY n from 0 to ${BATAS_EMPAT}. None of them uses the formula n(n − 1)/2.`}
      </p>
      <div className="space-y-2">
        {KLAIM.map((k) => {
          const h = hasil[k.id]
          return (
            <div key={k.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm text-slate-800 dark:text-slate-100">{lang === 'id' ? k.teks : k.en}</div>
                <button
                  type="button"
                  data-jalankan-empat={k.id}
                  onClick={() => {
                    const r = ujiKlaimEmpat(k.id, undefined, lang)
                    setHasil((s) => ({ ...s, [k.id]: r }))
                    if (k.id === 'empat-sama' && r.lolos && !selesai) onSelesai?.()
                  }}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {lang === 'id' ? 'Jalankan' : 'Run'}
                </button>
              </div>
              {h && (
                <p data-hasil-empat={k.id} data-lolos={String(h.lolos)} className={`mt-1 text-sm ${h.lolos ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                  {h.lolos
                    ? lang === 'id' ? `Lolos untuk semua ${h.diuji} nilai n (0 sampai ${BATAS_EMPAT}).` : `Passes for all ${h.diuji} values of n (0 to ${BATAS_EMPAT}).`
                    : h.gagal && (lang === 'id'
                        ? `Gagal di n = ${h.gagal.n}: ${h.gagal.rincian}.${k.id === 'diagonal-c-n-2' ? ' Segitiga tidak punya diagonal — ketiga ruasnya sisi. C(n, 2) menghitung SEMUA ruas; diagonal adalah sisanya setelah n sisi dikurangkan.' : ' Pasangan {a, b} dan {b, a} sama, dan tak ada pasangan {a, a}: yang dibagi dua adalah n(n − 1), bukan n².'}`
                        : `Fails at n = ${h.gagal.n}: ${h.gagal.rincian}.${k.id === 'diagonal-c-n-2' ? ' A triangle has no diagonals: all three of its segments are sides. C(n, 2) counts ALL the segments; the diagonals are what is left after the n sides are taken away.' : ' The pairs {a, b} and {b, a} are the same, and there is no pair {a, a}: what gets halved is n(n − 1), not n².'}`)}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
