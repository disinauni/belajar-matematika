import { dariDeret, geserSekat } from '../lib/bintang-sekat.js'
import type { Deret } from '../lib/bintang-sekat.js'

/**
 * Peraga pemasangan kom.C25 -- korpus: "deret bintang dan sekat yang bisa
 * diseret siswa, dengan panel kedua menampilkan pembagian yang diwakilinya
 * berubah hidup; setiap konfigurasi simbol tepat satu pembagian, dan itu
 * terlihat karena kedua panel selalu berpasangan". Penyeretan diwujudkan
 * sebagai tombol geser per sekat (‹ ›) -- sekat hanya bertukar dengan
 * bintang, jadi deret selalu sah.
 */
export interface DeretBintangSekatProps {
  readonly deret: Deret
  readonly onChange?: (d: Deret) => void
  readonly anak: readonly string[]
  readonly lang?: 'id' | 'en'
}

const WARNA = ['text-rose-600', 'text-sky-600', 'text-amber-600', 'text-emerald-600', 'text-violet-600', 'text-slate-600']

export function DeretBintangSekat({ deret, onChange, anak, lang = 'id' }: DeretBintangSekatProps) {
  const p = dariDeret(deret)
  let grup = 0
  let sekatKe = -1
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" data-deret={deret.join('')} data-pembagian={p.join(',')}>
      <div>
        <div className="mb-1 text-xs text-slate-500">{lang === 'id' ? 'Deret simbol' : 'Symbol row'}</div>
        <div className="flex flex-wrap items-end gap-1">
          {deret.map((s, i) => {
            if (s === '|') {
              grup++
              sekatKe++
              const j = sekatKe
              return (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-2xl font-bold leading-none text-slate-800 dark:text-slate-100">|</span>
                  {onChange && (
                    <span className="mt-0.5 flex gap-px">
                      <button type="button" data-geser-sekat={`${j}-kiri`} onClick={() => onChange(geserSekat(deret, j, -1))} className="rounded border border-slate-300 px-1 text-xs leading-none dark:border-slate-600">‹</button>
                      <button type="button" data-geser-sekat={`${j}-kanan`} onClick={() => onChange(geserSekat(deret, j, 1))} className="rounded border border-slate-300 px-1 text-xs leading-none dark:border-slate-600">›</button>
                    </span>
                  )}
                </div>
              )
            }
            return (
              <span key={i} className={`text-2xl leading-none ${WARNA[grup % WARNA.length]}`}>
                ★
              </span>
            )
          })}
        </div>
      </div>
      <div>
        <div className="mb-1 text-xs text-slate-500">{lang === 'id' ? 'Pembagian yang diwakilinya' : 'The distribution it stands for'}</div>
        <ul className="space-y-0.5 text-sm">
          {p.map((v, i) => (
            <li key={i} data-anak={i} data-dapat={v} className={WARNA[i % WARNA.length]}>
              <span className="inline-block w-16 text-slate-700 dark:text-slate-200">{anak[i] ?? `#${i + 1}`}</span>
              {v === 0 ? <span className="text-slate-400">{lang === 'id' ? '(tidak dapat)' : '(none)'}</span> : '●'.repeat(v)} <span className="text-xs text-slate-500">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
