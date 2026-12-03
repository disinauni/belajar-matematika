import { useMemo, useState } from 'react'
import {
  bangunPohonLengkap,
  hitungTotalBerbatasan,
  kumpulkanCabangPadaLevel,
  periksaPemangkasan,
} from '../lib/pembatasan.js'
import type { Pembatasan } from '../lib/pembatasan.js'

/**
 * Instrumen MANIP kom.C07: siswa memotong cabang terlarang SENDIRI pada
 * pohon PENUH (nol kesadaran larangan bawaan -- bangunPohonLengkap), lalu
 * membandingkan cacah daun sisa dengan hitungan (hitungTotalBerbatasan).
 * Render sendiri (BUKAN reuse PohonStatis) karena butuh state klik +
 * identitas path per cabang yang PohonStatis tak punya alasan menyimpan.
 */
export interface PemangkasanCabangExerciseProps {
  readonly pembatasan: Pembatasan
  readonly urutanKursi: readonly string[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function PemangkasanCabangExercise({ pembatasan, urutanKursi, onSelesai, lang = 'id' }: PemangkasanCabangExerciseProps) {
  const levelTerlarang = urutanKursi.indexOf(pembatasan.kursiTerlarang)

  const pohon = useMemo(() => bangunPohonLengkap(pembatasan, urutanKursi), [pembatasan, urutanKursi])
  const titik = useMemo(() => kumpulkanCabangPadaLevel(pohon, levelTerlarang, pembatasan), [pohon, levelTerlarang, pembatasan])

  const [ditandai, setDitandai] = useState<ReadonlySet<string>>(new Set())
  const [hasil, setHasil] = useState<{ jumlahBenar: number; jumlahTotal: number; semuaBenar: boolean } | null>(null)
  const [attempts, setAttempts] = useState(0)

  const toggle = (pathKey: string) => {
    if (hasil?.semuaBenar) return
    setDitandai((prev) => {
      const next = new Set(prev)
      if (next.has(pathKey)) next.delete(pathKey)
      else next.add(pathKey)
      return next
    })
  }

  const sisaDaun = pohon.jumlahDaun - titik.filter((t) => ditandai.has(t.pathKey)).reduce((acc, t) => acc + t.jumlahDaun, 0)
  const target = hitungTotalBerbatasan(pembatasan)

  const periksa = () => {
    const r = periksaPemangkasan(titik, ditandai)
    setHasil(r)
    setAttempts((prev) => prev + 1)
    if (r.semuaBenar) onSelesai?.()
  }

  return (
    <div data-manip-status={hasil?.semuaBenar ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Klik cabang yang berarti "${pembatasan.orangTerlarang} duduk di ${pembatasan.kursiTerlarang}" untuk menandainya terlarang, lalu Periksa.`
          : `Click each branch meaning "${pembatasan.orangTerlarang} sits at ${pembatasan.kursiTerlarang}" to mark it forbidden, then Check.`}
      </p>

      <div className="mb-3 flex flex-wrap gap-1">
        {titik.map((t) => {
          const ditandaiIni = ditandai.has(t.pathKey)
          return (
            <button
              key={t.pathKey}
              type="button"
              data-cabang-path={t.pathKey}
              data-cabang-marked={ditandaiIni ? 'ya' : 'tidak'}
              disabled={hasil?.semuaBenar}
              onClick={() => toggle(t.pathKey)}
              className={
                ditandaiIni
                  ? 'rounded border border-dashed border-red-400 bg-red-50 px-2.5 py-1 text-sm text-red-600 line-through dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
                  : 'rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }
            >
              {t.pathKey}
            </button>
          )
        })}
      </div>

      <div className="mb-3 text-sm text-slate-600 dark:text-slate-400">
        {lang === 'id' ? 'Sisa daun setelah dipotong: ' : 'Leaves remaining after pruning: '}
        <span className="font-mono font-semibold">{sisaDaun}</span>
        {' '}
        {lang === 'id' ? ' -- target hitungan: ' : ' -- computed target: '}
        <span className="font-mono font-semibold">{target}</span>
      </div>

      <button
        type="button"
        onClick={periksa}
        disabled={hasil?.semuaBenar}
        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
      >
        {lang === 'id' ? 'Periksa' : 'Check'}
      </button>

      {hasil && (
        <div
          role={hasil.semuaBenar ? 'status' : 'alert'}
          className={
            hasil.semuaBenar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {hasil.semuaBenar
            ? lang === 'id'
              ? 'Tepat.'
              : 'Correct.'
            : lang === 'id'
              ? `Baru ${hasil.jumlahBenar} dari ${hasil.jumlahTotal} yang benar.`
              : `Only ${hasil.jumlahBenar} of ${hasil.jumlahTotal} correct so far.`}{' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}
    </div>
  )
}
