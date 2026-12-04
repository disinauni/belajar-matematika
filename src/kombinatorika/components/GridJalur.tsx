import { cacahKeTitik } from '../lib/grid.js'
import type { JalurTitik, Titik } from '../lib/grid.js'

/**
 * Grid SVG kom.C30 (korpus: JSXGraph grid; di sini SVG, presedan C23).
 * Titik (x, y) dengan y ke ATAS seperti bidang koordinat (mat.N23).
 * Titik yang bisa disambung berikutnya diberi cincin; klik memanggil
 * onKlik. tampilCacah menulis C(x+y, x) di tiap titik -- Pascal dari
 * geometri.
 */
const S = 48
const P = 24

export interface GridJalurProps {
  readonly m: number
  readonly n: number
  readonly jalur: JalurTitik
  readonly onKlik?: (t: Titik) => void
  readonly tampilCacah?: boolean
}

export function GridJalur({ m, n, jalur, onKlik, tampilCacah = false }: GridJalurProps) {
  const sx = (x: number) => P + x * S
  const sy = (y: number) => P + (n - y) * S
  const ujung = jalur[jalur.length - 1] as Titik
  const berikut = (x: number, y: number) => (x === ujung[0] + 1 && y === ujung[1] && x <= m) || (x === ujung[0] && y === ujung[1] + 1 && y <= n)
  const titik: Titik[] = []
  for (let y = 0; y <= n; y++) for (let x = 0; x <= m; x++) titik.push([x, y])
  return (
    <svg viewBox={`0 0 ${2 * P + m * S} ${2 * P + n * S}`} className="w-full max-w-xs" role="img" aria-label="grid">
      {Array.from({ length: m + 1 }, (_, x) => (
        <line key={`v${x}`} x1={sx(x)} y1={sy(0)} x2={sx(x)} y2={sy(n)} className="stroke-slate-200 dark:stroke-slate-700" />
      ))}
      {Array.from({ length: n + 1 }, (_, y) => (
        <line key={`h${y}`} x1={sx(0)} y1={sy(y)} x2={sx(m)} y2={sy(y)} className="stroke-slate-200 dark:stroke-slate-700" />
      ))}
      <polyline points={jalur.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} className="fill-none stroke-blue-600" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {titik.map(([x, y]) => {
        const bisa = !!onKlik && berikut(x, y)
        const diJalur = jalur.some((t) => t[0] === x && t[1] === y)
        return (
          <g key={`${x},${y}`} data-titik={`${x},${y}`} data-bisa={String(bisa)} onClick={() => bisa && onKlik?.([x, y])} className={bisa ? 'cursor-pointer' : ''}>
            <circle cx={sx(x)} cy={sy(y)} r={bisa ? 9 : 5} className={diJalur ? 'fill-blue-600' : bisa ? 'fill-white stroke-blue-500' : 'fill-slate-300 dark:fill-slate-600'} strokeWidth="2" />
            {tampilCacah && (
              <text x={sx(x) + 7} y={sy(y) - 7} className="fill-amber-700 text-[11px] font-semibold dark:fill-amber-300" data-cacah-titik={cacahKeTitik(x, y)}>
                {cacahKeTitik(x, y)}
              </text>
            )}
          </g>
        )
      })}
      <text x={sx(0) - 4} y={sy(0) + 16} textAnchor="end" className="fill-slate-500 text-[10px]">(0,0)</text>
      {!tampilCacah && <text x={sx(m) + 4} y={sy(n) - 8} className="fill-slate-500 text-[10px]">({m},{n})</text>}
    </svg>
  )
}
