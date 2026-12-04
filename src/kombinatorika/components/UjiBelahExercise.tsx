import { useState } from 'react'
import { BATAS_N_PASCAL, ujiKriteriaTuntas } from '../lib/pascal.js'
import type { HasilUjiPascal, KriteriaBelah } from '../lib/pascal.js'
import { labelHimpunan } from '../lib/simetri.js'

/**
 * Instrumen DRAG (cakupan: tuntas, batas_tuntas: 10) kom.C20. Yang diuji
 * bukan angka segitiga, melainkan KRITERIA PEMBELAHAN: apakah kedua
 * kasusnya lepas (tak ada yang masuk dua-duanya) dan menutupi (tak ada
 * yang terlewat) -- mis.kasus-tidak-lepas korpus. Selesai setelah
 * kriteria sah ditemukan dan satu kriteria cacat sudah dijalankan.
 */
export interface OpsiKriteria {
  readonly id: KriteriaBelah
  readonly teks: string
}

export interface UjiBelahExerciseProps {
  readonly kriteria: readonly OpsiKriteria[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const NAMA_GENERIK = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10']

export function UjiBelahExercise({ kriteria, onSelesai, lang = 'id' }: UjiBelahExerciseProps) {
  const [hasil, setHasil] = useState<Partial<Record<KriteriaBelah, HasilUjiPascal>>>({})
  const [selesai, setSelesai] = useState(false)

  const jalankan = (id: KriteriaBelah) => {
    const baru = { ...hasil, [id]: ujiKriteriaTuntas(id) }
    setHasil(baru)
    const v = Object.values(baru)
    if (!selesai && v.some((h) => h.sah) && v.some((h) => !h.sah)) {
      setSelesai(true)
      onSelesai?.()
    }
  }
  const lbl = (h: readonly number[]) => labelHimpunan(h, NAMA_GENERIK)

  return (
    <div data-drag-belah-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Untuk membuktikan rekurensinya, himpunan k benda dari n dibelah menjadi dua kasus. Pilih cara membelahnya. Mesin membelah SETIAP himpunan untuk semua n ≤ ${BATAS_N_PASCAL} (benda b1, …, bn) dan memeriksa: adakah yang masuk dua kasus sekaligus? adakah yang tidak masuk kasus mana pun? Jalankan pembelahan yang sah dan setidaknya satu yang cacat.`
          : `To prove the recurrence, the k-sets of n items are split into two cases. Pick how to split. The machine splits EVERY set for all n ≤ ${BATAS_N_PASCAL} (items b1, …, bn) and checks: does anything land in both cases? does anything land in neither? Run the valid split and at least one flawed one.`}
      </p>
      <div className="space-y-2">
        {kriteria.map((kr) => {
          const h = hasil[kr.id]
          const c = h?.contoh
          return (
            <div key={kr.id} data-kriteria={kr.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-700 dark:text-slate-200">{kr.teks}</span>
                <button
                  type="button"
                  data-jalankan-kriteria={kr.id}
                  onClick={() => jalankan(kr.id)}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  {lang === 'id' ? 'Belah' : 'Split'}
                </button>
              </div>
              {h && (
                <div data-hasil-kriteria={h.sah ? 'sah' : 'cacat'} className={h.sah ? 'mt-1 text-sm text-emerald-700 dark:text-emerald-300' : 'mt-1 text-sm text-red-700 dark:text-red-300'}>
                  {h.sah
                    ? lang === 'id'
                      ? `Di seluruh ${h.diuji} pasangan (n, k): setiap himpunan masuk TEPAT SATU kasus. Lepas dan menutupi — jadi kedua cacah boleh dijumlahkan.`
                      : `Across all ${h.diuji} pairs (n, k): every set lands in EXACTLY ONE case. Disjoint and covering — so the two counts may be added.`
                    : lang === 'id'
                      ? `Tidak lepas di ${h.kasusTakLepas} dari ${h.diuji} pasangan, tidak menutupi di ${h.kasusTakMenutupi}.${c ? ` Contoh n=${c.n}, k=${c.k}:${c.irisan[0] ? ` ${lbl(c.irisan[0])} masuk dua kasus (terhitung dua kali).` : ''}${c.terlewat[0] ? ` ${lbl(c.terlewat[0])} tidak masuk kasus mana pun (terlewat).` : ''}` : ''}`
                      : `Not disjoint in ${h.kasusTakLepas} of ${h.diuji} pairs, not covering in ${h.kasusTakMenutupi}.${c ? ` Example n=${c.n}, k=${c.k}:${c.irisan[0] ? ` ${lbl(c.irisan[0])} lands in both cases (counted twice).` : ''}${c.terlewat[0] ? ` ${lbl(c.terlewat[0])} lands in neither (missed).` : ''}` : ''}`}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
