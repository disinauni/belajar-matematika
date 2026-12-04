import { useMemo, useState } from 'react'
import { generateHimpunan, labelHimpunan } from '../lib/simetri.js'
import { periksaPemasangan } from '../lib/bijeksi.js'

/**
 * Peraga + MANIP kom.C18 -- korpus: "siswa menggambar garis antara dua
 * kolom; sistem menyorot objek kiri yang tidak tepat satu garisnya, objek
 * kanan tanpa garis (tidak pada), dan objek kanan dengan >=2 garis (tidak
 * satu-satu)". Klik satu objek kiri lalu satu objek kanan untuk menarik
 * (atau menghapus) garis.
 *
 * Domain: himpunan k orang (kiri) dan himpunan n-k orang (kanan) dari n.
 * SETIAP pemasangan satu-satu dan pada diterima, alami atau tidak --
 * menolak pemasangan "aneh" justru akan menanam miskonsepsi #3.
 */
export interface PemasanganExerciseProps {
  readonly nama: readonly string[]
  readonly k: number
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

const TINGGI = 36
const TENGAH = 16

export function PemasanganExercise({ nama, k, onBenar, lang = 'id' }: PemasanganExerciseProps) {
  const n = nama.length
  const kiri = useMemo(() => generateHimpunan(n, k), [n, k])
  const kanan = useMemo(() => generateHimpunan(n, n - k), [n, k])
  const [garis, setGaris] = useState<readonly (readonly [number, number])[]>([])
  const [pilihKiri, setPilihKiri] = useState<number | null>(null)
  const [diperiksa, setDiperiksa] = useState(false)
  const [benar, setBenar] = useState(false)

  const hasil = periksaPemasangan(garis, kiri.length, kanan.length)
  const alami = benar && garis.every(([a, b]) => (kanan[b] ?? []).every((x) => !(kiri[a] ?? []).includes(x)))

  const klikKanan = (j: number) => {
    if (pilihKiri === null || benar) return
    const i = pilihKiri
    setGaris((g) => (g.some(([a, b]) => a === i && b === j) ? g.filter(([a, b]) => !(a === i && b === j)) : [...g, [i, j]]))
    setPilihKiri(null)
    setDiperiksa(false)
  }

  const periksa = () => {
    setDiperiksa(true)
    if (hasil.bijeksi && !benar) {
      setBenar(true)
      onBenar?.()
    }
  }

  const kelasKiri = (i: number) => {
    if (pilihKiri === i) return 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
    if (diperiksa && hasil.kiriTidakTunggal.includes(i)) return 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
    return 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
  }
  const kelasKanan = (j: number) => {
    if (diperiksa && hasil.kananGanda.includes(j)) return 'border-red-400 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300'
    if (diperiksa && hasil.kananKosong.includes(j)) return 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
    return 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
  }
  const status = (j: number, sisi: 'kiri' | 'kanan') =>
    sisi === 'kiri'
      ? hasil.kiriTidakTunggal.includes(j) ? 'tidak-tunggal' : 'ok'
      : hasil.kananGanda.includes(j) ? 'ganda' : hasil.kananKosong.includes(j) ? 'kosong' : 'ok'

  const tinggi = Math.max(kiri.length, kanan.length) * TINGGI
  const tombol = 'h-8 w-full rounded border px-2 text-left text-xs transition-colors'

  return (
    <div data-manip-pasang-status={benar ? 'benar' : 'belum'} data-manip-garis={garis.length}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Pasangkan setiap panitia ${k} orang (kiri) dengan tepat satu kelompok ${n - k} orang (kanan) — klik satu di kiri, lalu satu di kanan. Klik pasangan yang sama lagi untuk menghapus garisnya.`
          : `Pair each committee of ${k} (left) with exactly one group of ${n - k} (right) — click one on the left, then one on the right. Click the same pair again to remove its line.`}
      </p>
      <div className="grid grid-cols-[1fr_80px_1fr] items-start">
        <div className="flex flex-col gap-1">
          {kiri.map((s, i) => (
            <button key={i} type="button" data-kiri={i} data-status-kiri={status(i, 'kiri')} disabled={benar} onClick={() => setPilihKiri(i)} className={`${tombol} ${kelasKiri(i)}`}>
              {labelHimpunan(s, nama)}
            </button>
          ))}
        </div>
        <svg width="80" height={tinggi} aria-hidden="true">
          {garis.map(([a, b]) => (
            <line key={`${a}-${b}`} x1="0" y1={a * TINGGI + TENGAH} x2="80" y2={b * TINGGI + TENGAH} className={benar ? 'stroke-emerald-500' : 'stroke-slate-500'} strokeWidth="2" />
          ))}
        </svg>
        <div className="flex flex-col gap-1">
          {kanan.map((s, j) => (
            <button key={j} type="button" data-kanan={j} data-status-kanan={status(j, 'kanan')} disabled={benar || pilihKiri === null} onClick={() => klikKanan(j)} className={`${tombol} ${kelasKanan(j)} disabled:cursor-default`}>
              {labelHimpunan(s, nama)}
            </button>
          ))}
        </div>
      </div>
      {!benar && (
        <button
          type="button"
          onClick={periksa}
          disabled={garis.length === 0}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Periksa Pemasangan' : 'Check Pairing'}
        </button>
      )}
      {diperiksa && !hasil.bijeksi && (
        <div role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {[
            hasil.kiriTidakTunggal.length > 0 &&
              (lang === 'id' ? `${hasil.kiriTidakTunggal.length} panitia di kiri belum punya tepat satu garis.` : `${hasil.kiriTidakTunggal.length} committees on the left do not have exactly one line.`),
            hasil.kananGanda.length > 0 &&
              (lang === 'id' ? `${hasil.kananGanda.length} kelompok di kanan kena lebih dari satu garis — pemasangannya menabrak.` : `${hasil.kananGanda.length} groups on the right get more than one line — the pairing collides.`),
            hasil.kananKosong.length > 0 &&
              (lang === 'id' ? `${hasil.kananKosong.length} kelompok di kanan tidak kebagian garis — ada yang tersisa.` : `${hasil.kananKosong.length} groups on the right get no line — something is left over.`),
          ]
            .filter(Boolean)
            .join(' ')}
        </div>
      )}
      {benar && (
        <div role="status" data-pemasangan-alami={alami ? 'ya' : 'tidak'} className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id'
            ? `Setiap panitia punya tepat satu pasangan, tidak ada yang menabrak, tidak ada yang tersisa — jadi kedua kolom pasti sama banyak, tanpa menghitung satu pun.${alami ? ' Pemasanganmu kebetulan alami: setiap panitia dipasangkan dengan orang-orang yang tidak terpilih.' : ' Pemasanganmu tidak mengikuti pola "alami" — dan itu tetap sah. Yang dituntut hanya satu-satu dan pada.'}`
            : `Every committee has exactly one partner, nothing collides, nothing is left over — so both columns must be the same size, without counting a single one.${alami ? ' Your pairing happens to be natural: each committee goes with the people not chosen.' : ' Your pairing does not follow the "natural" pattern — and it is still valid. All that is required is one-to-one and onto.'}`}
        </div>
      )}
    </div>
  )
}
