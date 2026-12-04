import { useState } from 'react'
import { BATAS_N_BIJEKSI, ujiAturanTuntas } from '../lib/bijeksi.js'
import type { HasilUjiAturan, IdAturan } from '../lib/bijeksi.js'
import { labelHimpunan } from '../lib/simetri.js'

/**
 * Instrumen DRAG (cakupan: tuntas) kom.C18 -- korpus: "aturan pemasangan
 * pilihan siswa dijalankan atas seluruh himpunan untuk n kecil, lalu
 * diperiksa injektif & surjektif". Aturan dipilih dari daftar (korpus:
 * aturan tulisan bebas tak bisa dieksekusi). Selesai setelah siswa
 * menemukan SATU aturan yang lolos; daftar sengaja memuat dua yang lolos,
 * salah satunya tidak alami.
 */
export interface OpsiAturan {
  readonly id: IdAturan
  readonly teks: string
}

export interface UjiAturanExerciseProps {
  readonly aturan: readonly OpsiAturan[]
  readonly nama: readonly string[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function UjiAturanExercise({ aturan, nama, onSelesai, lang = 'id' }: UjiAturanExerciseProps) {
  const [hasil, setHasil] = useState<Partial<Record<IdAturan, HasilUjiAturan>>>({})
  const [selesai, setSelesai] = useState(false)

  const jalankan = (id: IdAturan) => {
    const h = ujiAturanTuntas(id)
    setHasil((s) => ({ ...s, [id]: h }))
    if (h.bijeksi && !selesai) {
      setSelesai(true)
      onSelesai?.()
    }
  }
  const lbl = (s: readonly number[]) => labelHimpunan(s, nama)

  return (
    <div data-drag-aturan-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Pilih satu aturan pemasangan dari himpunan k orang ke himpunan n−k orang. Mesin menjalankannya untuk SETIAP n ≤ ${BATAS_N_BIJEKSI} dan setiap k, lalu memeriksa: adakah yang menabrak? adakah yang tersisa? Temukan aturan yang lolos.`
          : `Pick a pairing rule from k-person sets to (n−k)-person sets. The machine runs it for EVERY n ≤ ${BATAS_N_BIJEKSI} and every k, then checks: does anything collide? is anything left over? Find a rule that passes.`}
      </p>
      <div className="space-y-2">
        {aturan.map((a) => {
          const h = hasil[a.id]
          const c = h?.contoh
          return (
            <div key={a.id} data-aturan={a.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-700 dark:text-slate-200">{a.teks}</span>
                <button
                  type="button"
                  data-jalankan-aturan={a.id}
                  onClick={() => jalankan(a.id)}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  {lang === 'id' ? 'Jalankan' : 'Run'}
                </button>
              </div>
              {h && (
                <div data-hasil-aturan={h.bijeksi ? 'lolos' : 'gagal'} className={h.bijeksi ? 'mt-1 text-sm text-emerald-700 dark:text-emerald-300' : 'mt-1 text-sm text-red-700 dark:text-red-300'}>
                  {h.bijeksi
                    ? lang === 'id'
                      ? `Lolos di seluruh ${h.diuji} kasus: tidak ada yang menabrak, tidak ada yang tersisa.`
                      : `Passes in all ${h.diuji} cases: nothing collides, nothing is left over.`
                    : c &&
                      (lang === 'id'
                        ? `Gagal di ${h.kasusGagal} dari ${h.diuji} kasus. Contoh n=${c.n}, k=${c.k}:${c.tabrakan ? ` ${lbl(c.tabrakan[0])} dan ${lbl(c.tabrakan[1])} sama-sama dipasangkan ke ${lbl(c.tabrakan[2])} (menabrak).` : ''}${c.tersisa ? ` ${lbl(c.tersisa)} tidak kebagian pasangan (tersisa).` : ''}`
                        : `Fails in ${h.kasusGagal} of ${h.diuji} cases. Example n=${c.n}, k=${c.k}:${c.tabrakan ? ` ${lbl(c.tabrakan[0])} and ${lbl(c.tabrakan[1])} both go to ${lbl(c.tabrakan[2])} (collision).` : ''}${c.tersisa ? ` ${lbl(c.tersisa)} gets no partner (left over).` : ''}`)}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
