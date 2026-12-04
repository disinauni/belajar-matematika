import { useState } from 'react'
import { PERCOBAAN, cariPenyangkal, isiSarang } from '../lib/merpati.js'
import type { HasilPencarian } from '../lib/merpati.js'

/**
 * Peraga kom.C24 -- korpus: "merpati dan sarang yang bisa ditambah/
 * dikurangi, penempatan diacak berulang-ulang dan penghitung 'sudah
 * dicoba 500 penempatan, sarang berisi >= 2 selalu ada'. Lalu tombol yang
 * mengubah jumlah sarang jadi cukup, dan penghitung itu langsung
 * menemukan penyangkal." Mesin DRAG dipakai sebagai peraga: laporannya
 * sendiri menyatakan bahwa 500 dari 500 bukan bukti.
 */
export function PeragaMerpati({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [merpati, setMerpati] = useState(7)
  const [sarang, setSarang] = useState(6)
  const [hasil, setHasil] = useState<HasilPencarian | null>(null)
  const [putaran, setPutaran] = useState(0)

  const jalankan = (m = merpati, n = sarang) => {
    setHasil(cariPenyangkal(m, n, PERCOBAAN, putaran + 1))
    setPutaran((p) => p + 1)
  }
  const ubah = (m: number, n: number) => {
    setMerpati(m)
    setSarang(n)
    setHasil(null)
  }
  const stepBtn = 'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200'
  const tampil = hasil ? (hasil.penyangkal ?? hasil.terakhir) : null
  const isi = tampil ? isiSarang(tampil, sarang) : null

  return (
    <div data-peraga-merpati={`${merpati},${sarang}`} data-merpati-hasil={hasil ? (hasil.penyangkal ? 'penyangkal' : 'selalu-ganda') : ''}>
      <div className="mb-2 flex flex-wrap items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
        <span className="flex items-center gap-1">
          {lang === 'id' ? 'merpati' : 'pigeons'}
          <button type="button" data-merpati-kurang className={stepBtn} disabled={merpati <= 1} onClick={() => ubah(merpati - 1, sarang)}>−</button>
          <span className="w-5 text-center font-semibold" data-jumlah-merpati={merpati}>{merpati}</span>
          <button type="button" data-merpati-tambah className={stepBtn} disabled={merpati >= 12} onClick={() => ubah(merpati + 1, sarang)}>+</button>
        </span>
        <span className="flex items-center gap-1">
          {lang === 'id' ? 'sarang' : 'holes'}
          <button type="button" data-sarang-kurang className={stepBtn} disabled={sarang <= 1} onClick={() => ubah(merpati, sarang - 1)}>−</button>
          <span className="w-5 text-center font-semibold" data-jumlah-sarang={sarang}>{sarang}</span>
          <button type="button" data-sarang-tambah className={stepBtn} disabled={sarang >= 12} onClick={() => ubah(merpati, sarang + 1)}>+</button>
        </span>
        <button type="button" data-acak onClick={() => jalankan()} className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">
          {lang === 'id' ? `Acak ${PERCOBAAN} penempatan` : `Shuffle ${PERCOBAAN} placements`}
        </button>
      </div>

      {isi && (
        <div className="mb-2 flex flex-wrap gap-1">
          {isi.map((v, j) => (
            <div
              key={j}
              data-sarang={j}
              data-isi={v}
              className={`flex h-12 w-10 flex-col items-center justify-end rounded border text-xs ${v >= 2 ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20' : 'border-slate-300 dark:border-slate-600'}`}
            >
              <span className="leading-none">{'🕊'.repeat(Math.min(v, 3))}{v > 3 ? '…' : ''}</span>
              <span className="text-[10px] text-slate-500">{v}</span>
            </div>
          ))}
        </div>
      )}

      {hasil && (
        <div
          className={hasil.penyangkal ? 'rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200' : 'rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'}
        >
          {hasil.penyangkal
            ? lang === 'id'
              ? `Penyangkal ditemukan di percobaan ke-${hasil.penyangkalKe}: setiap sarang berisi paling banyak satu merpati. Dengan ${sarang} sarang untuk ${merpati} merpati, "pasti ada sarang ganda" SALAH — dan satu contoh cukup untuk menyangkalnya.`
              : `Counterexample found at try ${hasil.penyangkalKe}: every hole holds at most one pigeon. With ${sarang} holes for ${merpati} pigeons, "some hole must be shared" is FALSE — and one example is enough to refute it.`
            : lang === 'id'
              ? `Sudah dicoba ${hasil.dicoba} penempatan (separuhnya sengaja disebar sejauh mungkin): ${hasil.denganGanda} dari ${hasil.dicoba} punya sarang berisi ≥ 2. Tapi ${hasil.dicoba} bukan semua — ada ${(sarang ** merpati).toLocaleString('id-ID')} penempatan. Mesin bisa menyangkal klaim yang salah, tapi tidak bisa membuktikan yang benar. Buktinya harus datang dari argumen.`
              : `Tried ${hasil.dicoba} placements (half deliberately spread out): ${hasil.denganGanda} of ${hasil.dicoba} had a hole with ≥ 2. But ${hasil.dicoba} is not all — there are ${(sarang ** merpati).toLocaleString('en-US')} placements. The machine can refute a false claim, but cannot prove a true one. The proof must come from an argument.`}
        </div>
      )}
      {merpati > sarang && hasil && !hasil.penyangkal && (
        <button type="button" data-sarang-cukup onClick={() => { const n = merpati; setSarang(n); jalankan(merpati, n) }} className="mt-1 text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
          {lang === 'id' ? `Jadikan sarangnya cukup (${merpati}) dan acak lagi` : `Make there be enough holes (${merpati}) and shuffle again`}
        </button>
      )}
    </div>
  )
}
