import { useEffect, useMemo, useState } from 'react'
import { buatSoalCocok, semuaPasanganCocok } from '../lib/cocok-daun.js'
import type { Kategori, Kombinasi } from '../lib/types.js'

/**
 * Instrumen COCOK: klik satu kartu kiri (label daun) lalu satu kartu kanan
 * (deskripsi lengkap) untuk mengklaim pasangan. Klik-pasangkan dipilih
 * dibanding drag-and-drop -- lebih mudah diverifikasi Playwright & lebih
 * aksesibel (bisa dioperasikan penuh dengan keyboard lewat klik/Enter).
 *
 * Dirender oleh PohonPemilihanExercise HANYA setelah checkKelengkapanTuntas
 * correct:true -- soal ini mengasumsikan daftarSiswa sudah lengkap.
 */
export interface CocokDaunExerciseProps {
  readonly kategori: readonly Kategori[]
  readonly daftarSiswa: readonly Kombinasi[]
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function CocokDaunExercise({ kategori, daftarSiswa, seed = 1, onSelesai, lang = 'id' }: CocokDaunExerciseProps) {
  const soal = useMemo(() => buatSoalCocok(kategori, daftarSiswa, seed, lang === 'id' ? 'Daun' : 'Leaf'), [kategori, daftarSiswa, seed, lang])

  const [pilihanKiri, setPilihanKiri] = useState<string | null>(null)
  const [pilihanKanan, setPilihanKanan] = useState<string | null>(null)
  const [terkunci, setTerkunci] = useState<Set<string>>(new Set())
  const [salah, setSalah] = useState<{ kiri: string; kanan: string } | null>(null)

  const selesai = semuaPasanganCocok(soal, terkunci)

  useEffect(() => {
    if (selesai) onSelesai?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selesai])

  function pilihKiri(id: string) {
    if (terkunci.has(id)) return
    setPilihanKiri(id)
    if (pilihanKanan !== null) cobaCocokkan(id, pilihanKanan)
  }

  function pilihKanan(id: string) {
    if (terkunci.has(id)) return
    setPilihanKanan(id)
    if (pilihanKiri !== null) cobaCocokkan(pilihanKiri, id)
  }

  function cobaCocokkan(idKiri: string, idKanan: string) {
    if (idKiri === idKanan) {
      setTerkunci((prev) => new Set(prev).add(idKiri))
      setPilihanKiri(null)
      setPilihanKanan(null)
    } else {
      setSalah({ kiri: idKiri, kanan: idKanan })
      setTimeout(() => {
        setSalah(null)
        setPilihanKiri(null)
        setPilihanKanan(null)
      }, 600)
    }
  }

  return (
    <div className="rounded border border-slate-200 p-3 dark:border-slate-700" data-cocok-status={selesai ? 'selesai' : 'berjalan'}>
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'Cocokkan daun dengan pasangannya' : 'Match each leaf to its description'}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          {soal.kiri.map((kartu) => {
            const kunci = terkunci.has(kartu.id)
            const aktif = pilihanKiri === kartu.id
            const isSalah = salah?.kiri === kartu.id
            return (
              <button
                key={kartu.id}
                type="button"
                disabled={kunci}
                onClick={() => pilihKiri(kartu.id)}
                className={cardClass(kunci, aktif, isSalah)}
              >
                {kartu.daunText}
              </button>
            )
          })}
        </div>
        <div className="space-y-1">
          {soal.kanan.map((kartu) => {
            const kunci = terkunci.has(kartu.id)
            const aktif = pilihanKanan === kartu.id
            const isSalah = salah?.kanan === kartu.id
            return (
              <button
                key={kartu.id}
                type="button"
                disabled={kunci}
                onClick={() => pilihKanan(kartu.id)}
                className={cardClass(kunci, aktif, isSalah)}
              >
                {kartu.deskripsi}
              </button>
            )
          })}
        </div>
      </div>
      {selesai && (
        <div role="status" className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Semua pasangan cocok.' : 'All pairs matched.'}
        </div>
      )}
    </div>
  )
}

function cardClass(kunci: boolean, aktif: boolean, isSalah: boolean): string {
  if (kunci) return 'w-full rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-left text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
  if (isSalah) return 'w-full rounded border border-red-400 bg-red-50 px-2.5 py-1.5 text-left text-sm text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
  if (aktif) return 'w-full rounded border border-blue-600 bg-blue-600 px-2.5 py-1.5 text-left text-sm font-medium text-white'
  return 'w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
}
