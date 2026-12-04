import { useState } from 'react'
import { BATAS_GRID, tampilKata, ujiPasanganGrid } from '../lib/grid.js'
import type { HasilUjiGrid, OpsiPasangan } from '../lib/grid.js'

/**
 * Instrumen DRAG (cakupan: tuntas) kom.C30 -- korpus: "memverifikasi
 * pemasangan jalur<->kata tuntas untuk grid kecil". Tiga calon pasangan,
 * dua lolos (kata K/A dan posisi K -- dua wajah satu benda; presedan C18:
 * daftar sengaja memuat dua yang lolos). Selesai setelah satu lolos.
 */
const OPSI: readonly { id: OpsiPasangan; teks: string; en: string }[] = [
  { id: 'bebas', teks: 'kata K/A sepanjang m + n (banyak K dan A bebas)', en: 'R/U words of length m + n (any number of R and U)' },
  { id: 'kata', teks: 'kata dengan tepat m huruf K dan n huruf A', en: 'words with exactly m letters R and n letters U' },
  { id: 'posisi', teks: 'himpunan m posisi (dari m + n) tempat langkah K berada', en: 'the set of m positions (out of m + n) where the R steps are' },
]

export function UjiPasanganGridExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [hasil, setHasil] = useState<Partial<Record<OpsiPasangan, HasilUjiGrid>>>({})
  const [selesai, setSelesai] = useState(false)
  const lolos = Object.values(hasil).filter((h) => h?.lolos).length
  return (
    <div data-drag-grid-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Jalur dari (0,0) ke (m, n) dipasangkan dengan apa? Mesin menurunkan pasangan tiap jalur dari GAMBAR-nya, untuk setiap grid sampai ${BATAS_GRID}×${BATAS_GRID}, lalu memeriksa: tak ada dua jalur berpasangan sama, dan tak ada yang tersisa.`
          : `Paths from (0,0) to (m, n) are paired with what? The machine derives each path's partner from its PICTURE, for every grid up to ${BATAS_GRID}×${BATAS_GRID}, then checks that no two paths share a partner and that nothing is left over.`}
      </p>
      <div className="space-y-2">
        {OPSI.map((o) => {
          const h = hasil[o.id]
          return (
            <div key={o.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-slate-700 dark:text-slate-200">{lang === 'id' ? o.teks : o.en}</span>
                <button
                  type="button"
                  data-jalankan-pasangan={o.id}
                  onClick={() => {
                    const r = ujiPasanganGrid(o.id)
                    setHasil((s) => ({ ...s, [o.id]: r }))
                    if (r.lolos && !selesai) {
                      setSelesai(true)
                      onSelesai?.()
                    }
                  }}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {lang === 'id' ? 'Jalankan' : 'Run'}
                </button>
              </div>
              {h && (
                <p data-hasil-pasangan={o.id} data-lolos={String(h.lolos)} className={`mt-1 text-sm ${h.lolos ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                  {h.lolos
                    ? lang === 'id' ? `Lolos di semua ${h.grid} grid: pemasangan satu-satu.` : `Passes all ${h.grid} grids: a one-to-one pairing.`
                    : h.contoh && (lang === 'id'
                      ? `Gagal di grid ${h.contoh.m}×${h.contoh.n}: ${h.contoh.jalur} jalur, tapi ${h.contoh.sasaran} pasangan${h.contoh.yatim ? ` — ${h.contoh.yatim} tidak punya jalur (ia keluar dari grid)` : ''}.`
                      : `Fails on the ${h.contoh.m}×${h.contoh.n} grid: ${h.contoh.jalur} paths, but ${h.contoh.sasaran} partners${h.contoh.yatim ? ` — ${tampilKata(h.contoh.yatim, lang)} has no path (it leaves the grid)` : ''}.`)}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {lolos === 1 && (
        <p className="mt-1 text-xs text-slate-500">{lang === 'id' ? 'Ada calon lain yang juga lolos. Bisakah kamu menebak yang mana — dan kenapa keduanya sebenarnya benda yang sama?' : 'Another candidate passes too. Can you guess which one — and why the two are really the same thing?'}</p>
      )}
      {lolos === 2 && (
        <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">{lang === 'id' ? 'Dua-duanya lolos: kata dengan m K ditentukan tepat oleh posisi K-nya. Kata (C16) dan memilih posisi (C14) adalah benda yang sama.' : 'Both pass: a word with m R is fixed exactly by the positions of its R. Words (C16) and choosing positions (C14) are the same thing.'}</p>
      )}
    </div>
  )
}
