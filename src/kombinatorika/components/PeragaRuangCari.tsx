import { useMemo, useState } from 'react'
import { KEGIATAN, KEGIATAN_EN, aturan, pangkas, periksaSemua } from '../lib/ruang-cari.js'

/**
 * Peraga kom.C32 -- korpus: "pencacah ruang pencarian dan penghitung
 * langkah dari dua strategi -- memeriksa semua vs memangkas -- berjalan
 * berdampingan". Keduanya dihitung sungguhan (bukan rumus), dan cacah
 * jadwal sah keduanya ditampilkan bersebelahan: memangkas tidak membuang
 * jawaban.
 */

export interface PeragaRuangCariProps {
  readonly lang?: 'id' | 'en'
  /** Penggeser n terkunci (panggung C32 #96: sebelum menebak). */
  readonly terkunci?: boolean
  readonly onUbahN?: (n: number) => void
}

export function PeragaRuangCari({ lang = 'id', terkunci = false, onUbahN }: PeragaRuangCariProps) {
  const fmt = (x: number) => x.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')
  const keg = lang === 'id' ? KEGIATAN : KEGIATAN_EN
  const [n, setN] = useState(6)
  const semua = useMemo(() => periksaSemua(n), [n])
  const pang = useMemo(() => pangkas(n), [n])
  const maks = Math.max(semua.diperiksa, pang.diperiksa)
  const kolom = (judul: string, id: string, h: { diperiksa: number; sah: number }, warna: string, catatan: string) => (
    <div className="flex-1 rounded border border-slate-200 p-2 dark:border-slate-700" data-strategi={id} data-diperiksa={h.diperiksa} data-sah={h.sah}>
      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{judul}</div>
      <div className="mt-1 h-3 w-full rounded bg-slate-100 dark:bg-slate-800">
        <div className={`h-3 rounded ${warna}`} style={{ width: `${Math.max(1, (100 * h.diperiksa) / maks)}%` }} />
      </div>
      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        {lang === 'id' ? 'diperiksa' : 'checked'}: <b className="font-mono">{fmt(h.diperiksa)}</b>
      </div>
      {!terkunci && (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          {lang === 'id' ? 'jadwal sah ditemukan' : 'valid schedules found'}: <b className="font-mono">{fmt(h.sah)}</b>
        </div>
      )}
      <p className="mt-1 text-[11px] text-slate-500">{catatan}</p>
    </div>
  )
  return (
    <div data-peraga-ruang-cari={n}>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
        <label className="flex items-center gap-1">
          {lang === 'id' ? 'banyak kegiatan' : 'number of tasks'} n = <b data-n-cari={n}>{n}</b>
          <input type="range" min={4} max={9} value={n} data-slider-cari disabled={terkunci} onChange={(e) => { setN(Number(e.target.value)); onUbahN?.(Number(e.target.value)) }} />
        </label>
      </div>
      <p className="mb-2 text-xs text-slate-600 dark:text-slate-300">
        {lang === 'id' ? 'Kegiatan: ' : 'Tasks: '}
        {keg.slice(0, n).join(', ')}.{' '}
        {lang === 'id' ? 'Aturan: ' : 'Rules: '}
        {aturan(n).map(([a, b]) => `${keg[a]} ${lang === 'id' ? 'sebelum' : 'before'} ${keg[b]}`).join('; ')}.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        {kolom(
          lang === 'id' ? 'Periksa semua' : 'Check everything',
          'semua',
          semua,
          'bg-rose-500',
          lang === 'id' ? `Bangkitkan setiap urutan lengkap (${n}! = ${fmt(semua.diperiksa)}), lalu periksa aturannya. Benar — hanya mahal.` : `Generate every complete order (${n}! = ${fmt(semua.diperiksa)}), then check the rules. Correct — just expensive.`,
        )}
        {kolom(
          lang === 'id' ? 'Pangkas' : 'Prune',
          'pangkas',
          pang,
          'bg-emerald-500',
          lang === 'id' ? `Susun dari depan; begitu ${keg[1]} dicoba sebelum ${keg[0]}, seluruh cabang itu ditinggalkan tanpa dibangkitkan.` : `Build from the front; as soon as ${keg[1]} is tried before ${keg[0]}, that whole branch is abandoned without being generated.`,
        )}
      </div>
      {/* Kesimpulan disembunyikan sebelum menebak (panggung C32 #96), supaya jawabannya tidak bocor. */}
      <p hidden={terkunci} className="mt-2 text-xs text-slate-700 dark:text-slate-200" data-hemat={semua.diperiksa - pang.diperiksa}>
        {lang === 'id'
          ? semua.sah === pang.sah
            ? `Jadwal sah yang ditemukan sama: ${fmt(semua.sah)}. Memangkas tidak membuang jawaban — ia membuang cabang yang PASTI tak berisi jawaban.${pang.diperiksa < semua.diperiksa ? ` Pemeriksaan yang dihemat: ${fmt(semua.diperiksa - pang.diperiksa)}.` : ' Untuk n sekecil ini, memangkas belum menghemat apa-apa.'}`
            : ''
          : semua.sah === pang.sah
            ? `Both find the same valid schedules: ${fmt(semua.sah)}. Pruning does not throw answers away — it throws away branches that CERTAINLY contain no answer.${pang.diperiksa < semua.diperiksa ? ` Checks saved: ${fmt(semua.diperiksa - pang.diperiksa)}.` : ' For an n this small, pruning saves nothing yet.'}`
            : ''}
      </p>
    </div>
  )
}
