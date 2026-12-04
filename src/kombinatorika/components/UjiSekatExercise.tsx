import { useState } from 'react'
import { BATAS_TUNTAS_BINTANG, ujiSekatTuntas } from '../lib/bintang-sekat.js'
import type { AturanSekat, HasilUjiSekat } from '../lib/bintang-sekat.js'

/**
 * Instrumen DRAG (cakupan: tuntas) kom.C25 -- korpus: "pemasangan diuji
 * tuntas untuk n, k kecil sekaligus memverifikasi rumusnya". Siswa memilih
 * BANYAK SEKAT (miskonsepsi #4: sekat dikira k / n, bukan n-1); mesin
 * menjalankan pemasangan pembagian <-> deret untuk setiap n, k <= batas.
 */
const OPSI: readonly AturanSekat[] = ['k', 'n', 'n-1', 'k-1']

export function UjiSekatExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [hasil, setHasil] = useState<Partial<Record<AturanSekat, HasilUjiSekat>>>({})
  const [selesai, setSelesai] = useState(false)
  const jalankan = (a: AturanSekat) => {
    const h = ujiSekatTuntas(a)
    setHasil((s) => ({ ...s, [a]: h }))
    if (h.lolos && !selesai) {
      setSelesai(true)
      onSelesai?.()
    }
  }
  return (
    <div data-drag-sekat-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `k permen ke n anak: deretnya memakai k bintang dan berapa sekat? Pilih satu; mesin menjalankan pemasangan untuk SETIAP n ≤ ${BATAS_TUNTAS_BINTANG} dan k ≤ ${BATAS_TUNTAS_BINTANG} dan memeriksa apakah tiap pembagian mendapat tepat satu deret dan tiap deret tepat satu pembagian.`
          : `k sweets to n children: the row uses k stars and how many bars? Pick one; the machine runs the pairing for EVERY n ≤ ${BATAS_TUNTAS_BINTANG} and k ≤ ${BATAS_TUNTAS_BINTANG} and checks that each distribution gets exactly one row and each row exactly one distribution.`}
      </p>
      <div className="space-y-2">
        {OPSI.map((a) => {
          const h = hasil[a]
          return (
            <div key={a} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm text-slate-700 dark:text-slate-200">{lang === 'id' ? `${a} sekat` : `${a} bars`}</span>
                <button type="button" data-jalankan-sekat={a} onClick={() => jalankan(a)} className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">
                  {lang === 'id' ? 'Jalankan' : 'Run'}
                </button>
              </div>
              {h && (
                <p data-hasil-sekat={a} data-lolos={String(h.lolos)} className={`mt-1 text-sm ${h.lolos ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                  {h.lolos
                    ? lang === 'id'
                      ? `Lolos di semua ${h.kasus} kasus: tiap pembagian tepat satu deret, tiap deret tepat satu pembagian. Dan cacahnya selalu C(n+k−1, k)${h.rumusCocok ? '' : ' (?)'} — rumusnya ikut terverifikasi.`
                      : `Passes all ${h.kasus} cases: each distribution has exactly one row, each row exactly one distribution. And the count is always C(n+k−1, k)${h.rumusCocok ? '' : ' (?)'} — so the formula is verified along the way.`
                    : h.contoh &&
                      (lang === 'id'
                        ? `Gagal di n = ${h.contoh.n}, k = ${h.contoh.k}: ada ${h.contoh.pembagian} pembagian, tapi ${h.contoh.deret} deret dengan ${h.contoh.k} bintang dan ${h.contoh.sekat} sekat — ${h.contoh.sekat} sekat memotong deret jadi ${h.contoh.sekat + 1} bagian, bukan ${h.contoh.n}.`
                        : `Fails at n = ${h.contoh.n}, k = ${h.contoh.k}: there are ${h.contoh.pembagian} distributions but ${h.contoh.deret} rows with ${h.contoh.k} stars and ${h.contoh.sekat} bars — ${h.contoh.sekat} bars cut the row into ${h.contoh.sekat + 1} parts, not ${h.contoh.n}.`)}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
