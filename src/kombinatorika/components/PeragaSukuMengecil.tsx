import { useState } from 'react'
import { sukuJabaran, texSuku } from '../lib/selisih-binomial.js'
import { KatexExpr } from './KatexExpr.js'
import { superskrip } from '../lib/ledakan.js'

/**
 * Peraga kom.C39 -- korpus: "penjabaran (x+h)ⁿ dengan suku-suku
 * dikelompokkan menurut pangkat h, dan slider h yang mengecil
 * memperlihatkan suku mana yang runtuh lebih cepat." (Korpus: Mafs +
 * KaTeX; di sini batang berskala log + KaTeX, presedan C23.)
 */
const WARNA = ['bg-slate-400', 'bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-violet-500']
const lokal = (lang: 'id' | 'en') => (lang === 'id' ? 'id-ID' : 'en-US')
const fmtLang = (v: number, lang: 'id' | 'en') => {
  if (Math.abs(v) >= 0.001) return v.toLocaleString(lokal(lang), { maximumFractionDigits: 4 })
  const [m, e] = v.toExponential(2).split('e')
  return `${Number(m).toLocaleString(lokal(lang))} × ${superskrip(`10^${Number(e)}`)}`
}

export interface PeragaSukuMengecilProps {
  readonly lang?: 'id' | 'en'
  /** Semua penggeser terkunci (panggung C39 #100: sebelum menebak). */
  readonly terkunci?: boolean
  /** Perbandingan dengan n·xⁿ⁻¹ disembunyikan, supaya jawaban panggung tidak bocor. */
  readonly sembunyikanBanding?: boolean
  /** Hanya penggeser n dan x yang terkunci (panggung C39: pertanyaannya untuk n = 3, x = 2). */
  readonly kunciNX?: boolean
  readonly onUbahT?: (t: number) => void
}

export function PeragaSukuMengecil({ lang = 'id', terkunci = false, sembunyikanBanding = false, kunciNX = false, onUbahT }: PeragaSukuMengecilProps) {
  const [n, setN] = useState(3)
  const [x, setX] = useState(2)
  const [t, setT] = useState(0)
  const h = 10 ** -t
  const fmt = (v: number) => fmtLang(v, lang)
  const suku = sukuJabaran(n, x, h)
  const hasilBagi = suku.slice(1).reduce((a, s) => a + s.nilai, 0) / h
  const turunan = n * x ** (n - 1)
  const logMin = -12
  const lebar = (v: number) => Math.max(0, Math.min(100, ((Math.log10(Math.abs(v)) - logMin) / (Math.log10(suku[0]!.nilai) - logMin)) * 100))
  return (
    <div data-peraga-suku={`${n}-${x}-${t}`}>
      <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        <label className="flex items-center gap-1">
          n = <b>{n}</b>
          <input type="range" min={2} max={5} value={n} data-slider-n-suku disabled={terkunci || kunciNX} onChange={(e) => setN(Number(e.target.value))} />
        </label>
        <label className="flex items-center gap-1">
          x = <b>{x}</b>
          <input type="range" min={1} max={3} step={0.5} value={x} data-slider-x disabled={terkunci || kunciNX} onChange={(e) => setX(Number(e.target.value))} />
        </label>
        <label className="flex items-center gap-1">
          h = <b data-h={h}>{fmt(h)}</b>
          <input type="range" min={0} max={3} step={1} value={t} data-slider-h disabled={terkunci} onChange={(e) => { setT(Number(e.target.value)); onUbahT?.(Number(e.target.value)) }} />
          <span className="text-slate-400">{lang === 'id' ? '(tiap langkah: h ÷ 10)' : '(each step: h ÷ 10)'}</span>
        </label>
      </div>
      <div className="mb-2 overflow-x-auto text-sm">
        <KatexExpr expr={`(x+h)^{${n}} = ${suku.map((s) => `\\textcolor{${['gray', 'blue', 'green', 'orange', 'red', 'purple'][s.k]}}{${texSuku(n, s.k)}}`).join(' + ')}`} display />
      </div>
      <div className="space-y-1">
        {suku.map((s) => (
          <div key={s.k} className="flex items-center gap-2 text-xs" data-suku-k={s.k} data-nilai-suku={s.nilai}>
            <span className="w-24 shrink-0 text-right font-mono text-slate-600 dark:text-slate-300">{lang === 'id' ? `pangkat h: ${s.k}` : `power of h: ${s.k}`}</span>
            <div className="h-3 flex-1 rounded bg-slate-100 dark:bg-slate-800">
              <div className={`h-3 rounded ${WARNA[s.k]}`} style={{ width: `${lebar(s.nilai)}%` }} />
            </div>
            <span className="w-24 shrink-0 font-mono text-slate-700 dark:text-slate-200">{fmt(s.nilai)}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[11px] text-slate-500">{lang === 'id' ? 'Panjang batang berskala logaritmik: batang yang memendek dengan jarak yang sama berarti dibagi dengan bilangan yang sama. Kecilkan h dan lihat: batang h¹ memendek satu jarak, h² dua jarak, h³ tiga jarak.' : 'The bar lengths are on a logarithmic scale: bars that shrink by the same distance have been divided by the same number. Make h smaller and watch: the h¹ bar shrinks by one step, h² by two steps, h³ by three.'}</p>
      <p className="mt-2 text-sm text-slate-800 dark:text-slate-100" data-hasil-bagi={hasilBagi}>
        <KatexExpr expr={`\\frac{(x+h)^{${n}} - x^{${n}}}{h} = ${lang === 'id' ? hasilBagi.toLocaleString('id-ID', { maximumFractionDigits: 4 }).replace(',', '{,}') : hasilBagi.toLocaleString('en-US', { maximumFractionDigits: 4, useGrouping: false })}`} />
        <span hidden={sembunyikanBanding} className="ml-2 text-xs text-slate-500">
          {lang === 'id' ? `bandingkan ${n}·x${superskrip(`^${n - 1}`)} = ${fmt(turunan)}; selisihnya ${fmt(hasilBagi - turunan)} — dan itu bukan nol untuk h berapa pun yang bukan nol.` : `compare ${n}·x${superskrip(`^${n - 1}`)} = ${fmt(turunan)}; the difference is ${fmt(hasilBagi - turunan)}, and it is not zero for any h that is not zero.`}
        </span>
      </p>
    </div>
  )
}
