import { useState } from 'react'

/**
 * Gerbang pembagian kom.C14 -- korpus: "Komponen menolak melakukan
 * pembagian sampai siswa menyatakan berapa ukuran kelompoknya." Baru
 * setelah ukuran dinyatakan benar, pembagian ditampilkan -- dan dibaca
 * KUOTITIF (jembatan utang luar mat.N07, keputusan 2026-12-02): jumlah
 * susunan dipecah jadi blok-blok berukuran k!, lalu blok itu DIHITUNG.
 * Tak pernah "dibagi rata ke k! orang".
 *
 * Aktif hanya saat peraga sedang mengelompokkan (urutan tidak penting):
 * kalau urutan masih penting, setiap kelompok berukuran 1 dan pertanyaan
 * ukurannya kehilangan makna.
 */
export interface GerbangPembagianProps {
  readonly aktif: boolean
  readonly jumlahSusunan: number
  readonly ukuranKelompok: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function GerbangPembagian({ aktif, jumlahSusunan, ukuranKelompok, onSelesai, lang = 'id' }: GerbangPembagianProps) {
  const [tebakan, setTebakan] = useState('')
  const [salah, setSalah] = useState(false)
  const [terbuka, setTerbuka] = useState(false)

  const jumlahBlok = jumlahSusunan / ukuranKelompok

  const periksa = () => {
    if (Number.parseInt(tebakan, 10) === ukuranKelompok) {
      setTerbuka(true)
      setSalah(false)
      onSelesai?.()
    } else {
      setSalah(true)
    }
  }

  if (!aktif && !terbuka) {
    return (
      <p data-gerbang-status="menunggu" className="text-sm italic text-slate-500 dark:text-slate-400">
        {lang === 'id'
          ? 'Matikan "Urutan penting?" di atas dulu supaya susunan yang cuma bertukar urutan berkumpul jadi satu kelompok.'
          : 'Turn off "Does order matter?" above first so arrangements that only differ in order gather into one group.'}
      </p>
    )
  }

  return (
    <div data-gerbang-status={terbuka ? 'terbuka' : 'terkunci'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Ada ${jumlahSusunan} susunan. Sebelum membagi apa pun: berapa susunan di SETIAP kelompok?`
          : `There are ${jumlahSusunan} arrangements. Before dividing anything: how many arrangements are in EACH group?`}
      </p>
      {!terbuka && (
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={tebakan}
            onChange={(e) => {
              setTebakan(e.target.value)
              setSalah(false)
            }}
            className="w-24 rounded border border-slate-300 px-2.5 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          />
          <button
            type="button"
            onClick={periksa}
            disabled={tebakan.trim() === ''}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {lang === 'id' ? 'Nyatakan' : 'State'}
          </button>
        </div>
      )}
      {salah && !terbuka && (
        <div role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id'
            ? 'Belum. Baca lagi angka "ukuran" di samping tiap kelompok — apakah semuanya sama?'
            : 'Not yet. Read the "size" next to each group again — are they all the same?'}
        </div>
      )}
      {terbuka && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200">
          <div className="mb-2 flex flex-wrap gap-1" data-blok-kuotitif={jumlahBlok}>
            {Array.from({ length: jumlahBlok }, (_, i) => (
              <span key={i} className="rounded border border-emerald-400 bg-white px-2 py-0.5 font-mono text-xs dark:bg-slate-900">
                {ukuranKelompok}
              </span>
            ))}
          </div>
          {lang === 'id'
            ? `${jumlahSusunan} = ${Array.from({ length: jumlahBlok }, () => ukuranKelompok).join(' + ')}. Berapa blok berisi ${ukuranKelompok} yang muat dalam ${jumlahSusunan}? Tepat ${jumlahBlok}. Itulah arti ${jumlahSusunan} ÷ ${ukuranKelompok} = ${jumlahBlok} di sini — menghitung blok, bukan membagi rata.`
            : `${jumlahSusunan} = ${Array.from({ length: jumlahBlok }, () => ukuranKelompok).join(' + ')}. How many blocks of ${ukuranKelompok} fit in ${jumlahSusunan}? Exactly ${jumlahBlok}. That is what ${jumlahSusunan} ÷ ${ukuranKelompok} = ${jumlahBlok} means here — counting blocks, not sharing equally.`}
        </div>
      )}
    </div>
  )
}
