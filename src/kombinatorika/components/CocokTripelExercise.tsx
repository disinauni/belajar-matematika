import { useEffect, useMemo, useState } from 'react'
import { buatSoalTripel, cocokTripel } from '../lib/simetri.js'
import type { TripelSimetri } from '../lib/simetri.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Instrumen COCOK kom.C15 -- korpus: "C(n,k) <-> C(n,n-k) <-> deskripsi
 * verbal". Tiga kolom; pilih satu kartu dari tiap kolom, triple terkunci
 * hanya kalau ketiganya satu kelompok. Notasi sengaja dicampur (C(n,k),
 * nCk, binom) untuk miskonsepsi #3 ("tiga notasi dikira tiga benda").
 * Kolom notasi dirender KaTeX; kolom verbal teks biasa.
 *
 * Dipakai ulang kom.C26 (situasi <-> posisi matriks <-> rumus) lewat prop
 * opsional judulKolom/katexKolom/instruksi; default mereproduksi C15.
 */
export interface CocokTripelExerciseProps {
  readonly tripel: readonly TripelSimetri[]
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
  readonly judulKolom?: readonly [string, string, string]
  readonly katexKolom?: readonly [boolean, boolean, boolean]
  readonly instruksi?: string
}

type Kolom = 'a' | 'b' | 'v'

export function CocokTripelExercise({ tripel, seed = 1, onSelesai, lang = 'id', judulKolom, katexKolom = [true, true, false], instruksi }: CocokTripelExerciseProps) {
  const soal = useMemo(() => buatSoalTripel(tripel, seed), [tripel, seed])
  const [pilih, setPilih] = useState<Partial<Record<Kolom, string>>>({})
  const [terkunci, setTerkunci] = useState<ReadonlySet<string>>(new Set())
  const [salah, setSalah] = useState(false)
  const [attempts, setAttempts] = useState(0)

  const selesai = tripel.length > 0 && terkunci.size === tripel.length

  useEffect(() => {
    if (selesai) onSelesai?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selesai])

  const klik = (kol: Kolom, id: string) => {
    if (terkunci.has(id) || salah) return
    const baru = { ...pilih, [kol]: id }
    if (baru.a && baru.b && baru.v) {
      setAttempts((x) => x + 1)
      if (cocokTripel(baru.a, baru.b, baru.v)) {
        setTerkunci(new Set(terkunci).add(baru.a))
        setPilih({})
      } else {
        setPilih(baru)
        setSalah(true)
        setTimeout(() => {
          setSalah(false)
          setPilih({})
        }, 700)
      }
    } else {
      setPilih(baru)
    }
  }

  const kartu = (kol: Kolom, id: string) => {
    const kunci = terkunci.has(id)
    const aktif = pilih[kol] === id
    if (kunci) return 'w-full rounded border border-emerald-300 bg-emerald-50 px-2 py-1.5 text-left text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
    if (aktif && salah) return 'w-full rounded border border-red-400 bg-red-50 px-2 py-1.5 text-left text-sm text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
    if (aktif) return 'w-full rounded border border-blue-400 bg-blue-50 px-2 py-1.5 text-left text-sm text-blue-800 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
    return 'w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
  }

  const kolom = (kol: Kolom, judul: string, katex: boolean) => (
    <div>
      <div className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">{judul}</div>
      <div className="space-y-1">
        {soal[kol].map((c) => (
          <button key={c.id} type="button" data-kartu={`${kol}-${c.id}`} onClick={() => klik(kol, c.id)} className={kartu(kol, c.id)}>
            {katex ? <KatexExpr expr={c.isi} /> : c.isi}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div data-cocok-tripel-status={selesai ? 'selesai' : 'berjalan'} data-tripel-terkunci={terkunci.size}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {instruksi ??
          (lang === 'id'
            ? 'Pilih satu kartu dari setiap kolom yang menyatakan hal yang SAMA. Notasinya sengaja dicampur.'
            : 'Pick one card from each column that says the SAME thing. The notations are deliberately mixed.')}
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {kolom('a', judulKolom?.[0] ?? (lang === 'id' ? 'Notasi' : 'Notation'), katexKolom[0])}
        {kolom('b', judulKolom?.[1] ?? (lang === 'id' ? 'Notasi lain' : 'Other notation'), katexKolom[1])}
        {kolom('v', judulKolom?.[2] ?? (lang === 'id' ? 'Kalimat' : 'Sentence'), katexKolom[2])}
      </div>
      {salah && (
        <div role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">
          {lang === 'id' ? `Belum satu kelompok. (${attempts} percobaan)` : `Not one group yet. (${attempts} attempts)`}
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Semua kelompok cocok.' : 'All groups matched.'}
        </div>
      )}
    </div>
  )
}
