import { useState } from 'react'
import { BATAS_N_DUA_CARA, labelObjek, ujiDuaCaraTuntas } from '../lib/dua-cara.js'
import type { CaraCacah, HasilUjiDuaCara } from '../lib/dua-cara.js'

/**
 * Instrumen DRAG (cakupan: tuntas) kom.C17 -- korpus: "mesin membangkitkan
 * kedua himpunan dan melaporkan selisih HIMPUNANNYA, bukan selisih
 * cacahnya". Dua perbandingan wajib dijalankan: satu yang himpunannya
 * sama, satu yang cacahnya bisa sama tapi himpunannya lain.
 *
 * Jembatan geo.G13 (keputusan 2026-12-02): laporan mesin sendiri menyatakan
 * bahwa memeriksa sampai n = BATAS bukan bukti untuk semua n.
 */
export interface PerbandinganDuaCara {
  readonly id: string
  readonly judul: string
  readonly a: CaraCacah
  readonly b: CaraCacah
}

export interface UjiDuaCaraExerciseProps {
  readonly nama: readonly string[]
  readonly perbandingan: readonly PerbandinganDuaCara[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function UjiDuaCaraExercise({ nama, perbandingan, onSelesai, lang = 'id' }: UjiDuaCaraExerciseProps) {
  const [hasil, setHasil] = useState<Record<string, HasilUjiDuaCara>>({})
  const [selesai, setSelesai] = useState(false)

  const uji = (p: PerbandinganDuaCara) => {
    const baru = { ...hasil, [p.id]: ujiDuaCaraTuntas(p.a, p.b) }
    setHasil(baru)
    if (!selesai && perbandingan.every((q) => baru[q.id])) {
      setSelesai(true)
      onSelesai?.()
    }
  }

  return (
    <div data-drag-dua-cara-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Mesin membangkitkan objek dari kedua cara untuk setiap n ≤ ${BATAS_N_DUA_CARA} dan setiap ukuran panitia, lalu mencari objek yang ada di satu cara tapi tidak di cara lain. Jalankan kedua perbandingan.`
          : `The machine generates the objects of both methods for every n ≤ ${BATAS_N_DUA_CARA} and every committee size, then looks for objects that are in one method but not the other. Run both comparisons.`}
      </p>
      <div className="space-y-2">
        {perbandingan.map((p) => {
          const h = hasil[p.id]
          const c = h?.contoh
          return (
            <div key={p.id} data-perbandingan={p.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-700 dark:text-slate-200">{p.judul}</span>
                <button
                  type="button"
                  data-uji-perbandingan={p.id}
                  onClick={() => uji(p)}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  {lang === 'id' ? 'Bandingkan Himpunan' : 'Compare Sets'}
                </button>
              </div>
              {h && (
                <div
                  data-hasil-perbandingan={h.himpunanSama ? 'sama' : 'beda'}
                  className={h.himpunanSama ? 'mt-2 text-sm text-emerald-700 dark:text-emerald-300' : 'mt-2 text-sm text-red-700 dark:text-red-300'}
                >
                  {h.himpunanSama
                    ? lang === 'id'
                      ? `Di seluruh ${h.diuji} kasus, tidak ada satu objek pun yang hanya muncul di satu cara: kedua cara mencacah himpunan yang sama.`
                      : `Across all ${h.diuji} cases, no object appears in only one method: both methods count the same set.`
                    : c &&
                      (lang === 'id'
                        ? `Di n=${c.n}, panitia ${c.k} orang: cacahnya ${c.cacahA} dan ${c.cacahB}${c.cacahA === c.cacahB ? ' — SAMA' : ''}. Tapi ${c.hanyaA.length} objek hanya ada di cara pertama (mis. ${c.hanyaA[0] ? labelObjek(c.hanyaA[0], nama) : '—'}) dan ${c.hanyaB.length} objek hanya ada di cara kedua (mis. ${c.hanyaB[0] ? labelObjek(c.hanyaB[0], nama) : '—'}). Himpunannya berbeda.`
                        : `At n=${c.n}, committee of ${c.k}: the counts are ${c.cacahA} and ${c.cacahB}${c.cacahA === c.cacahB ? ' — EQUAL' : ''}. But ${c.hanyaA.length} objects appear only in the first method (e.g. ${c.hanyaA[0] ? labelObjek(c.hanyaA[0], nama) : '—'}) and ${c.hanyaB.length} only in the second (e.g. ${c.hanyaB[0] ? labelObjek(c.hanyaB[0], nama) : '—'}). The sets differ.`)}
                </div>
              )}
            </div>
          )
        })}
      </div>
      {selesai && (
        <div role="note" className="mt-2 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
          {lang === 'id'
            ? `Catatan jujur: mesin hanya memeriksa sampai n = ${BATAS_N_DUA_CARA}. Itu memeriksa banyak kasus, bukan membuktikan untuk semua n. Buktinya bukan di mesin — buktinya adalah kalimat yang kamu susun di bawah.`
            : `Honest note: the machine only checked up to n = ${BATAS_N_DUA_CARA}. That is checking many cases, not proving it for every n. The proof is not in the machine — it is the sentence you build below.`}
        </div>
      )}
    </div>
  )
}
