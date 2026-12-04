import { FUNGSI, log10Fungsi, superskrip } from '../lib/ledakan.js'
import type { IdFungsi } from '../lib/ledakan.js'

/**
 * Grafik pertumbuhan kom.C31 (korpus: Mafs; di sini SVG, presedan C23).
 * Sumbu y linear atau logaritmik. Di sumbu linear n! menenggelamkan
 * semuanya menjadi nol -- itu sendiri pelajarannya; di sumbu log, 2ⁿ
 * jadi garis lurus dan n! terus melengkung ke atas.
 */
export const WARNA_FUNGSI: Record<IdFungsi, string> = { n: 'stroke-slate-500', n2: 'stroke-emerald-500', '2n': 'stroke-sky-500', nf: 'stroke-rose-500' }
const ISI_FUNGSI: Record<IdFungsi, string> = { n: 'fill-slate-500', n2: 'fill-emerald-600', '2n': 'fill-sky-600', nf: 'fill-rose-600' }
export const LABEL_FUNGSI: Record<IdFungsi, string> = { n: 'n', n2: 'n²', '2n': '2ⁿ', nf: 'n!' }

const W = 320
const H = 200
const L = 36
const B = 22

export function GrafikPertumbuhan({ nMaks, nPilih, log, lang = 'id' }: { nMaks: number; nPilih: number; log: boolean; lang?: 'id' | 'en' }) {
  const yMaksLog = log10Fungsi('nf', nMaks)
  const yMaks = 10 ** yMaksLog
  const sx = (n: number) => L + ((n - 1) / (nMaks - 1)) * (W - L - 8)
  const sy = (l10: number) => {
    const t = log ? l10 / yMaksLog : 10 ** l10 / yMaks
    return H - B - t * (H - B - 8)
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md" role="img" aria-label={lang === 'id' ? 'grafik' : 'chart'} data-grafik-log={String(log)}>
      <line x1={L} y1={H - B} x2={W - 4} y2={H - B} className="stroke-slate-400" />
      <line x1={L} y1={8} x2={L} y2={H - B} className="stroke-slate-400" />
      {log &&
        Array.from({ length: Math.floor(yMaksLog / 3) + 1 }, (_, i) => i * 3).map((k) => (
          <g key={k}>
            <line x1={L} y1={sy(k)} x2={W - 4} y2={sy(k)} className="stroke-slate-200 dark:stroke-slate-700" />
            <text x={L - 3} y={sy(k) + 3} textAnchor="end" className="fill-slate-500 text-[8px]">{superskrip(`10^${k}`)}</text>
          </g>
        ))}
      {!log && (
        <text x={L - 3} y={14} textAnchor="end" className="fill-slate-500 text-[8px]">{`${(yMaks / 10 ** Math.floor(yMaksLog)).toFixed(1)}e${Math.floor(yMaksLog)}`}</text>
      )}
      {[1, 5, 10, 15, 20, 25].filter((x) => x <= nMaks).map((x) => (
        <text key={x} x={sx(x)} y={H - 8} textAnchor="middle" className="fill-slate-500 text-[8px]">{x}</text>
      ))}
      <line x1={sx(nPilih)} y1={8} x2={sx(nPilih)} y2={H - B} className="stroke-amber-400" strokeDasharray="3 2" />
      {FUNGSI.map((f) => (
        <polyline
          key={f}
          data-kurva={f}
          points={Array.from({ length: nMaks }, (_, i) => i + 1).map((n) => `${sx(n)},${sy(log10Fungsi(f, n))}`).join(' ')}
          className={`fill-none ${WARNA_FUNGSI[f]}`}
          strokeWidth="2"
        />
      ))}
      {FUNGSI.map((f, i) => (
        <g key={`leg-${f}`} data-legenda={f}>
          <line x1={L + 8} y1={14 + i * 11} x2={L + 20} y2={14 + i * 11} className={WARNA_FUNGSI[f]} strokeWidth="2" />
          <text x={L + 24} y={17 + i * 11} className={`text-[9px] font-semibold ${ISI_FUNGSI[f]}`}>{LABEL_FUNGSI[f]}</text>
        </g>
      ))}
    </svg>
  )
}
