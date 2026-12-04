import { useState } from 'react'
import { BATAS_TUNTAS, ujiKlaim } from '../lib/himpunan-bagian.js'
import type { HasilKlaim, IdKlaim } from '../lib/himpunan-bagian.js'

/**
 * Instrumen DRAG kom.C38 (cakupan: tuntas, batas_tuntas: 12) -- korpus:
 * "untuk klaim 'banyaknya himpunan bagian adalah 2ⁿ' DAN untuk klaim
 * 'jumlah satu baris Pascal adalah 2ⁿ' -- satu mesin, dua klaim". Dua
 * pengecoh ikut diuji supaya mesinnya terlihat bisa menolak. Selesai
 * setelah kedua klaim benar lolos.
 */
const KLAIM: readonly { id: IdKlaim; teks: string; cara: string; en: string; caraEn: string }[] = [
  { id: 'hb-dua-kali-n', teks: 'banyak himpunan bagian dari n benda = 2n', cara: 'mendaftar semua himpunan bagian', en: 'the number of subsets of n objects = 2n', caraEn: 'listing every subset' },
  { id: 'hb-2n', teks: 'banyak himpunan bagian dari n benda = 2ⁿ', cara: 'mendaftar semua himpunan bagian', en: 'the number of subsets of n objects = 2ⁿ', caraEn: 'listing every subset' },
  { id: 'hb-tanpa-tepi', teks: 'banyak himpunan bagian = 2ⁿ − 2 (∅ dan himpunan itu sendiri bukan bagian sungguhan)', cara: 'mendaftar semua himpunan bagian', en: 'the number of subsets = 2ⁿ − 2 (∅ and the set itself are not real parts)', caraEn: 'listing every subset' },
  { id: 'pascal-2n', teks: 'jumlah baris n segitiga Pascal = 2ⁿ', cara: 'membangun baris dengan aturan penjumlahan C20', en: 'the sum of row n of Pascal’s triangle = 2ⁿ', caraEn: 'building the row with the C20 addition rule' },
]
const BENAR: readonly IdKlaim[] = ['hb-2n', 'pascal-2n']

export function UjiDuaKlaimExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [hasil, setHasil] = useState<Partial<Record<IdKlaim, HasilKlaim>>>({})
  const selesai = BENAR.every((k) => hasil[k]?.lolos)
  return (
    <div data-drag-klaim-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? `Satu mesin menguji tiap klaim untuk SETIAP n dari 0 sampai ${BATAS_TUNTAS} — ia menghitung besarannya dengan mendaftar atau menjumlah, tidak memakai 2ⁿ. Jalankan setidaknya kedua klaim yang menurutmu benar.` : `One machine tests each claim for EVERY n from 0 to ${BATAS_TUNTAS}. It works out the quantity by listing or adding, never by using 2ⁿ. Run at least the two claims you think are true.`}
      </p>
      <div className="space-y-2">
        {KLAIM.map((k) => {
          const h = hasil[k.id]
          return (
            <div key={k.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm text-slate-800 dark:text-slate-100">{lang === 'id' ? k.teks : k.en}</div>
                  <div className="text-[11px] text-slate-500">{lang === 'id' ? `diperiksa dengan ${k.cara}` : `checked by ${k.caraEn}`}</div>
                </div>
                <button type="button" data-jalankan-klaim={k.id} onClick={() => {
                    const baru = { ...hasil, [k.id]: ujiKlaim(k.id) }
                    setHasil(baru)
                    if (!selesai && BENAR.every((b) => baru[b]?.lolos)) onSelesai?.()
                  }} className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">
                  {lang === 'id' ? 'Jalankan' : 'Run'}
                </button>
              </div>
              {h && (
                <p data-hasil-klaim={k.id} data-lolos={String(h.lolos)} className={`mt-1 text-sm ${h.lolos ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                  {h.lolos
                    ? lang === 'id' ? `Lolos untuk semua ${h.diuji} nilai n (0 sampai ${BATAS_TUNTAS}).` : `Passes for all ${h.diuji} values of n (0 to ${BATAS_TUNTAS}).`
                    : h.gagal && (lang === 'id' ? `Gagal di n = ${h.gagal.n}: sebenarnya ${h.gagal.sebenarnya}, klaim memberi ${h.gagal.klaim}.${h.gagal.n === 0 ? ' Himpunan kosong punya tepat satu himpunan bagian: dirinya sendiri.' : ''}` : `Fails at n = ${h.gagal.n}: the true value is ${h.gagal.sebenarnya}, the claim gives ${h.gagal.klaim}.${h.gagal.n === 0 ? ' The empty set has exactly one subset: itself.' : ''}`)}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {selesai && (
        <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-300">
          {lang === 'id' ? 'Dua klaim, satu bilangan. Bukan kebetulan: mengelompokkan himpunan bagian menurut ukurannya memberi baris Pascal, jadi menjumlah baris itu sama dengan mencacah semuanya. Tapi mesin hanya memeriksa sampai 12 — yang menjamin untuk SEMUA n adalah argumen keputusan biner di atas.' : 'Two claims, one number. Not a coincidence: grouping the subsets by size gives a row of Pascal’s triangle, so adding up that row is the same as counting them all. But the machine only checks up to 12; what guarantees it for EVERY n is the argument of binary decisions above.'}
        </p>
      )}
    </div>
  )
}
