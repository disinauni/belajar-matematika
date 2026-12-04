import { useState } from 'react'
import { periksaTahap } from '../lib/inklusi-eksklusi.js'
import type { IsianTahap } from '../lib/inklusi-eksklusi.js'

/**
 * Instrumen STRUK kom.C23 -- korpus: "menerangkan mengapa suku irisan-tiga
 * ditambahkan kembali". Bentuknya tabel: berapa kali wilayah tengah dan
 * wilayah 'tepat dua himpunan' sudah tercacah setelah tiap tahap suku.
 * Kolom tengah yang turun ke 0 di tahap 2 ADALAH alasannya.
 */
const PILIHAN = [0, 1, 2, 3] as const

export function TabelTahapExercise({ nama, onSelesai, lang = 'id' }: { nama: readonly [string, string, string]; onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [isian, setIsian] = useState<IsianTahap>({ tengah: [null, null, null], duaSaja: [null, null, null] })
  const [salah, setSalah] = useState<readonly string[] | null>(null)
  const selesai = salah !== null && salah.length === 0
  const lengkap = [...isian.tengah, ...isian.duaSaja].every((v) => v !== null)
  const [A, B, C] = nama.map((x) => x[0])

  const sel = (baris: 'tengah' | 'duaSaja', i: number) => {
    const kunci = `${baris === 'tengah' ? 'tengah' : 'dua'}-${i}`
    return (
      <td key={i} className={`border px-1 py-1 dark:border-slate-700 ${salah?.includes(kunci) ? 'bg-red-50 dark:bg-red-900/20' : ''}`}>
        <div className="flex justify-center gap-0.5">
          {PILIHAN.map((v) => (
            <button
              key={v}
              type="button"
              data-tahap={`${kunci}-${v}`}
              disabled={selesai}
              onClick={() => {
                setSalah(null)
                setIsian((s) => ({ ...s, [baris]: s[baris].map((x, j) => (j === i ? v : x)) }))
              }}
              className={isian[baris][i] === v ? 'rounded border border-blue-500 bg-blue-50 px-1.5 text-xs text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'rounded border border-slate-300 px-1.5 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300'}
            >
              {v}
            </button>
          ))}
        </div>
      </td>
    )
  }

  return (
    <div data-struk-tahap-status={selesai ? 'selesai' : 'berjalan'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? 'Isi tabel: setelah tiap tahap, berapa kali wilayah itu sudah tercacah? (Peraga di atas boleh dipakai untuk memeriksa.)'
          : 'Fill the table: after each stage, how many times has the region been counted? (You may use the demo above to check.)'}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs text-slate-700 dark:text-slate-200">
          <thead>
            <tr>
              <th className="border px-1 py-1 text-left dark:border-slate-700">{lang === 'id' ? 'Wilayah' : 'Region'}</th>
              <th className="border px-1 py-1 font-mono dark:border-slate-700">+|{A}| +|{B}| +|{C}|</th>
              <th className="border px-1 py-1 font-mono dark:border-slate-700">−|{A}∩{B}| −|{A}∩{C}| −|{B}∩{C}|</th>
              <th className="border px-1 py-1 font-mono dark:border-slate-700">+|{A}∩{B}∩{C}|</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-1 py-1 dark:border-slate-700">{lang === 'id' ? `di ketiganya (${A}∩${B}∩${C})` : `in all three (${A}∩${B}∩${C})`}</td>
              {[0, 1, 2].map((i) => sel('tengah', i))}
            </tr>
            <tr>
              <td className="border px-1 py-1 dark:border-slate-700">{lang === 'id' ? `${A}∩${B} saja (bukan ${C})` : `${A}∩${B} only (not ${C})`}</td>
              {[0, 1, 2].map((i) => sel('duaSaja', i))}
            </tr>
          </tbody>
        </table>
      </div>
      {!selesai && (
        <button
          type="button"
          disabled={!lengkap}
          onClick={() => {
            const s = periksaTahap(isian)
            setSalah(s)
            if (s.length === 0) onSelesai?.()
          }}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa Tabel' : 'Check Table'}
        </button>
      )}
      {salah && salah.length > 0 && (
        <div role="alert" data-tahap-salah={salah.join(',')} className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id'
            ? 'Sel yang merah belum tepat. Hitung: suku mana saja yang memuat wilayah itu, dan apa tandanya?'
            : 'The red cells are not right yet. Count: which terms contain that region, and with what sign?'}
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id'
            ? 'Itu alasannya. Wilayah tengah ikut dalam ketiga suku tunggal (3 kali), lalu ikut dalam KETIGA suku pasangan (−3) — jadi ia jatuh ke 0, hilang sama sekali. Suku irisan-tiga bukan bagian pola yang dihafal: ia memperbaiki satu wilayah yang baru saja terhapus.'
            : 'That is the reason. The centre is in all three single terms (3 times), then in ALL THREE pair terms (−3) — so it drops to 0, vanishing completely. The triple term is not part of a memorised pattern: it repairs the one region that was just wiped out.'}
        </div>
      )}
    </div>
  )
}
