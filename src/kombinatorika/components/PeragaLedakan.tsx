import { useState } from 'react'
import { FUNGSI, log10Fungsi, notasiIlmiah, superskrip, waktuMikrodetik } from '../lib/ledakan.js'
import { GrafikPertumbuhan, LABEL_FUNGSI } from './GrafikPertumbuhan.js'

/**
 * Peraga kom.C31 -- korpus: "grafik pertumbuhan n, n², 2ⁿ, n! pada sumbu
 * yang bisa diubah jadi logaritmik, disertai penerjemah 'kalau satu
 * susunan butuh 1 mikrodetik, seluruhnya butuh ___'".
 */
const N_MAKS = 25

export interface PeragaLedakanProps {
  readonly lang?: 'id' | 'en'
  /** Penggeser n terkunci (panggung C31 #96: sebelum menebak). */
  readonly terkunci?: boolean
  readonly onUbahN?: (n: number) => void
}

export function PeragaLedakan({ lang = 'id', terkunci = false, onUbahN }: PeragaLedakanProps) {
  const [n, setN] = useState(10)
  const [log, setLog] = useState(false)
  return (
    <div data-peraga-ledakan={n}>
      <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        <label className="flex items-center gap-1">
          n = <b data-n-ledakan={n}>{n}</b>
          <input type="range" min={1} max={N_MAKS} value={n} data-slider-n disabled={terkunci} onChange={(e) => { setN(Number(e.target.value)); onUbahN?.(Number(e.target.value)) }} />
        </label>
        <label className="flex items-center gap-1">
          <input type="checkbox" data-sumbu-log checked={log} onChange={(e) => setLog(e.target.checked)} />
          {lang === 'id' ? 'sumbu y logaritmik (tiap garis = ×1000)' : 'logarithmic y-axis (each line = ×1000)'}
        </label>
      </div>
      <div className="flex justify-center">
        <GrafikPertumbuhan nMaks={N_MAKS} nPilih={n} log={log} lang={lang} />
      </div>
      <table className="mt-2 w-full text-xs text-slate-700 dark:text-slate-200">
        <thead>
          <tr className="text-slate-500">
            <th className="text-left font-normal"></th>
            <th className="text-left font-normal">{lang === 'id' ? 'banyaknya' : 'count'}</th>
            <th className="text-left font-normal">{lang === 'id' ? 'kalau satu butuh 1 mikrodetik' : 'if one takes 1 microsecond'}</th>
          </tr>
        </thead>
        <tbody>
          {FUNGSI.map((f) => (
            <tr key={f} data-baris-fungsi={f}>
              <td className="font-mono font-semibold">{LABEL_FUNGSI[f]}</td>
              <td className="font-mono">{log10Fungsi(f, n) < 6 ? Math.round(10 ** log10Fungsi(f, n)).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US') : superskrip(notasiIlmiah(log10Fungsi(f, n), lang))}</td>
              <td data-waktu={waktuMikrodetik(f, n)}>{waktuMikrodetik(f, n, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
