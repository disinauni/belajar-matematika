import type { CacahWilayah, Mask } from '../lib/inklusi-eksklusi.js'

/**
 * Venn tiga himpunan untuk kom.C23. Korpus menyebut JSXGraph (Venn
 * presisi); di sini cukup SVG statis -- yang diperagakan adalah cacah
 * per WILAYAH dan berapa kali tiap wilayah sudah dicacah, bukan luas.
 */
const POS: Record<Mask, readonly [number, number]> = {
  1: [78, 78],
  2: [222, 78],
  4: [150, 196],
  3: [150, 62],
  5: [104, 142],
  6: [196, 142],
  7: [150, 112],
}

export interface VennTigaProps {
  readonly nama: readonly [string, string, string]
  readonly wilayah: CacahWilayah
  readonly kali?: Readonly<Record<Mask, number>>
}

const warnaKali = (k: number) => (k === 1 ? 'fill-emerald-600' : k === 0 ? 'fill-red-600' : 'fill-amber-600')

export function VennTiga({ nama, wilayah, kali }: VennTigaProps) {
  return (
    <svg viewBox="0 0 300 248" className="mx-auto w-full max-w-sm" role="img" aria-label="Venn">
      <circle cx="115" cy="95" r="72" className="fill-rose-400/10 stroke-rose-500" strokeWidth="1.5" />
      <circle cx="185" cy="95" r="72" className="fill-sky-400/10 stroke-sky-500" strokeWidth="1.5" />
      <circle cx="150" cy="155" r="72" className="fill-amber-400/10 stroke-amber-500" strokeWidth="1.5" />
      <text x="40" y="22" className="fill-rose-600 text-[11px]">{nama[0]}</text>
      <text x="230" y="22" className="fill-sky-600 text-[11px]">{nama[1]}</text>
      <text x="150" y="244" textAnchor="middle" className="fill-amber-700 text-[11px]">{nama[2]}</text>
      {Object.entries(POS).map(([r, [x, y]]) => {
        const m = Number(r)
        const k = kali?.[m]
        return (
          <g key={r} data-wilayah={r} data-wilayah-kali={k ?? ''}>
            <text x={x} y={y} textAnchor="middle" className="fill-slate-800 text-[14px] font-semibold dark:fill-slate-100">
              {wilayah[m] ?? 0}
            </text>
            {k !== undefined && (
              <text x={x} y={y + 13} textAnchor="middle" className={`text-[10px] font-semibold ${warnaKali(k)}`}>
                ×{k}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
