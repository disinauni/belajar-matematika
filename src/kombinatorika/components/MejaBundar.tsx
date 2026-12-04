import type { Susunan } from '../lib/melingkar.js'

/**
 * Meja bundar SVG kom.C27 (korpus: JSXGraph geometri melingkar; di sini
 * SVG, presedan C23). Kursi ke-0 di atas, dibaca searah jarum jam. Panah
 * melingkar kecil menandai arah baca supaya "arah putaran" kelihatan.
 */
const WARNA = ['fill-rose-500', 'fill-sky-500', 'fill-amber-500', 'fill-emerald-500', 'fill-violet-500', 'fill-slate-500', 'fill-pink-500']

export function MejaBundar({ susunan, nama, ukuran = 150, lang = 'id' }: { susunan: Susunan; nama: readonly string[]; ukuran?: number; lang?: 'id' | 'en' }) {
  const n = susunan.length
  const c = 75
  return (
    <svg viewBox="0 0 150 150" width={ukuran} height={ukuran} role="img" aria-label={lang === 'id' ? 'meja' : 'table'} data-meja={susunan.join(',')}>
      <circle cx={c} cy={c} r="38" className="fill-amber-100 stroke-amber-400 dark:fill-amber-900/30" strokeWidth="1.5" />
      <path d="M 75 52 A 23 23 0 0 1 98 75" className="fill-none stroke-amber-500" strokeWidth="1" markerEnd="url(#panah)" />
      <defs>
        <marker id="panah" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 z" className="fill-amber-500" />
        </marker>
      </defs>
      {susunan.map((o, i) => {
        const t = (2 * Math.PI * i) / n - Math.PI / 2
        const x = c + 56 * Math.cos(t)
        const y = c + 56 * Math.sin(t)
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="13" className={WARNA[o % WARNA.length]} />
            <text x={x} y={y + 4} textAnchor="middle" className="fill-white text-[12px] font-semibold">
              {nama[o]?.[0] ?? o}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
