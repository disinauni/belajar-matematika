import { barisPascal, daftarPasangan, empatNilai, koefisienSatuTambahX, ruasSegiN, titikSegiN } from '../lib/satu-bilangan.js'
import { KatexExpr } from './KatexExpr.js'
import { superskrip } from '../lib/ledakan.js'

/**
 * Peraga kom.C40 -- korpus: "empat panel bersanding yang semuanya berubah
 * saat n digeser: n titik dengan seluruh ruas penghubungnya, daftar
 * seluruh pasangan, baris segitiga Pascal dengan entri kedua tersorot, dan
 * koefisien x² pada (1+x)ⁿ. Satu slider, empat tampilan, satu bilangan."
 * (Korpus: JSXGraph + komponen kustom + KaTeX; di sini SVG buatan tangan.)
 * Terkendali: n dipegang komponen induk supaya MANIP bisa membacanya.
 */
export const N_MIN = 2
export const N_MAKS = 12

export interface PeragaEmpatPanelProps {
  readonly n: number
  readonly setN: (n: number) => void
  readonly lang?: 'id' | 'en'
  /** Banyak panel yang isinya terlihat, urut 1–4 (panggung C40 #100). Bawaan: semua. */
  readonly terbuka?: number
  /** Banyak panel yang bilangannya terlihat. Bawaan: sama dengan `terbuka`. */
  readonly nilaiTampil?: number
  readonly terkunci?: boolean
}

export function PeragaEmpatPanel({ n, setN, lang = 'id', terbuka = 4, nilaiTampil = terbuka, terkunci = false }: PeragaEmpatPanelProps) {
  const e = empatNilai(n)
  const titik = titikSegiN(n, 70)
  const ruas = ruasSegiN(n)
  const baris = barisPascal(n)
  const koef = koefisienSatuTambahX(n)
  const panel = 'rounded border border-slate-200 p-2 dark:border-slate-700'
  const judul = 'mb-1 text-[11px] font-medium text-slate-500'
  const URUT = ['ruas', 'pasangan', 'pascal', 'koefisien']
  const angka = (v: number, nama: string) =>
    URUT.indexOf(nama) < nilaiTampil ? (
      <div className="mt-1 text-center text-sm transition duration-500 starting:opacity-0 motion-reduce:transition-none" data-nilai-panel={nama} data-nilai={v}>
        = <b className="text-amber-700 dark:text-amber-300">{v}</b>
      </div>
    ) : (
      <div className="mt-1 text-center text-sm text-slate-400" data-nilai-tertutup={nama}>
        = ?
      </div>
    )
  /** Panel yang belum dibuka: judul tetap, isinya diganti kotak bertanda tanya. */
  const tutup = (i: number) =>
    i >= terbuka ? (
      <div data-panel-tertutup={URUT[i]} className="flex h-24 items-center justify-center rounded border-2 border-dashed border-slate-200 text-3xl font-bold text-slate-300 dark:border-slate-700 dark:text-slate-600">
        ?
      </div>
    ) : null
  const tex = koef
    .map((c, k) => {
      const badan = k === 0 ? '' : k === 1 ? 'x' : `x^{${k}}`
      const s = `${c === 1 && k > 0 ? '' : c}${badan}`
      return k === 2 ? `\\boxed{${s}}` : s
    })
    .slice(0, Math.min(koef.length, 5))
    .join(' + ')
  return (
    <div data-peraga-empat={n}>
      <label className="mb-2 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
        n = <b data-n-empat>{n}</b>
        <input type="range" min={N_MIN} max={N_MAKS} value={n} data-slider-empat disabled={terkunci} onChange={(ev) => setN(Number(ev.target.value))} className="flex-1" />
        <span className="text-xs text-slate-500">{lang === 'id' ? 'satu penggeser, empat tampilan' : 'one slider, four views'}</span>
      </label>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className={panel}>
          <div className={judul}>{lang === 'id' ? `1 · Ruas penghubung ${n} titik` : `1 · Segments joining ${n} points`}</div>
          {tutup(0) ?? (
            <>
              <svg viewBox="-85 -85 170 170" className="mx-auto h-40 w-40" role="img" aria-label={lang === 'id' ? `${n} titik dan ${e.ruas} ruas` : `${n} points and ${e.ruas} segments`}>
                {ruas.map((r) => (
                  <line key={`${r.a}-${r.b}`} x1={titik[r.a]!.x} y1={titik[r.a]!.y} x2={titik[r.b]!.x} y2={titik[r.b]!.y} className={r.sisi ? 'stroke-slate-500' : 'stroke-blue-400'} strokeWidth={r.sisi ? 1.6 : 0.8} />
                ))}
                {titik.map((t, i) => (
                  <circle key={i} cx={t.x} cy={t.y} r={3.5} className="fill-slate-800 dark:fill-slate-100" />
                ))}
              </svg>
              {n >= 3 && nilaiTampil > 0 && <div className="text-center text-[10px] text-slate-500">{lang === 'id' ? `abu-abu: ${n} sisi · biru: ${e.ruas - n} diagonal` : `grey: ${n} sides · blue: ${e.ruas - n} diagonals`}</div>}
            </>
          )}
          {angka(e.ruas, 'ruas')}
        </div>
        <div className={panel}>
          <div className={judul}>{lang === 'id' ? `2 · Semua pasangan dari {1, …, ${n}}` : `2 · All pairs from {1, …, ${n}}`}</div>
          {tutup(1) ?? (
            <>
              <div className="flex max-h-40 flex-wrap content-start gap-x-1.5 gap-y-0.5 overflow-y-auto font-mono text-[10px] text-slate-600 dark:text-slate-300">
                {daftarPasangan(n).map(([a, b]) => (
                  <span key={`${a}-${b}`}>{`{${a},${b}}`}</span>
                ))}
              </div>
            </>
          )}
          {angka(e.pasangan, 'pasangan')}
        </div>
        <div className={panel}>
          <div className={judul}>{lang === 'id' ? `3 · Baris ${n} segitiga Pascal` : `3 · Row ${n} of Pascal’s triangle`}</div>
          {tutup(2) ?? (
            <>
              <div className="overflow-x-auto py-3">
                <div className="mx-auto flex w-max gap-0.5 font-mono text-[11px]" data-baris-pascal={baris.join(',')}>
                  {baris.map((v, k) => (
                    <span key={k} className={`rounded px-1 ${k === 2 ? 'bg-amber-200 font-bold text-amber-900 dark:bg-amber-700 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{v}</span>
                  ))}
                </div>
              </div>
              <div className="text-center text-[10px] text-slate-500">{lang === 'id' ? 'disorot: C(n, 2), dihitung mulai C(n, 0)' : 'highlighted: C(n, 2), counting from C(n, 0)'}</div>
            </>
          )}
          {angka(e.pascal, 'pascal')}
        </div>
        <div className={panel}>
          <div className={judul}>{lang === 'id' ? `4 · Koefisien x² pada (1 + x)${superskrip(`^${n}`)}` : `4 · The coefficient of x² in (1 + x)${superskrip(`^${n}`)}`}</div>
          {tutup(3) ?? (
            <>
              <div className="overflow-x-auto py-2 text-center text-sm">
                <KatexExpr expr={`(1+x)^{${n}} = ${tex}${koef.length > 5 ? ' + \\cdots' : ''}`} />
              </div>
            </>
          )}
          {angka(e.koefisien, 'koefisien')}
        </div>
      </div>
    </div>
  )
}
