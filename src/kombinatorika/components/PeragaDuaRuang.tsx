import { useEffect, useMemo, useState } from 'react'
import { JUMLAH, jarakModel, sebaranJumlahMenurut, simulasiDuaDadu } from '../lib/ruang-sampel.js'
import type { HasilSimulasi } from '../lib/ruang-sampel.js'

/**
 * Peraga kom.C33 -- korpus: "dua ruang sampel bersanding untuk percobaan
 * yang sama (36 pasangan vs 11 jumlah), keduanya dengan cacahnya, dan
 * frekuensi dari percobaan yang dijalankan ditumpangkan di atas keduanya
 * -- satu cocok, satu tidak." PRED-DIST sebagai PERAGA: mesin hanya
 * pernah menampilkan agregat ratusan/ribuan lemparan (larangan PRED
 * probe stokastik; tidak ada tombol "lempar sekali").
 */
const UKURAN = [360, 3600, 36000] as const
const LANGKAH = 12
const lokal = (lang: 'id' | 'en') => (lang === 'id' ? 'id-ID' : 'en-US')
const pctLang = (x: number, lang: 'id' | 'en') => `${(100 * x).toLocaleString(lokal(lang), { maximumFractionDigits: 1 })}%`

function GrafikJumlah({ h, t, lang }: { h: HasilSimulasi; t: HasilSimulasi; lang: 'id' | 'en' }) {
  const W = 300
  const H = 150
  const B = 18
  const maks = 0.2
  const lebar = (W - 10) / 11
  const sy = (p: number) => H - B - (p / maks) * (H - B - 6)
  const m36 = sebaranJumlahMenurut('pasangan36')
  const y11 = sy(1 / 11)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm" role="img" aria-label={lang === 'id' ? 'sebaran jumlah' : 'distribution of sums'}>
      {JUMLAH.map((s, i) => {
        const p = (t.jumlah[i] as number) / t.lemparan
        const x = 5 + i * lebar
        return (
          <g key={s} data-batang-jumlah={s} data-frek={((h.jumlah[i] as number) / h.lemparan).toFixed(4)}>
            <rect x={x + 2} y={sy(p)} width={lebar - 4} height={H - B - sy(p)} className="fill-slate-300 dark:fill-slate-600" />
            <circle cx={x + lebar / 2} cy={sy(m36[i] as number)} r="3" className="fill-emerald-600" />
            <text x={x + lebar / 2} y={H - 5} textAnchor="middle" className="fill-slate-500 text-[9px]">{s}</text>
          </g>
        )
      })}
      <line x1={5} x2={W - 5} y1={y11} y2={y11} className="stroke-rose-500" strokeDasharray="4 3" strokeWidth="1.5" />
    </svg>
  )
}

export function PeragaDuaRuang({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [h, setH] = useState<HasilSimulasi | null>(null)
  const [seed, setSeed] = useState(1)
  const [ukuran, setUkuran] = useState<number>(3600)
  // Lemparan tumbuh dalam LANGKAH tahap (#98, audit: hasil muncul seketika). Tetap agregat:
  // tahap pertama sudah n/12 lemparan, jadi tidak pernah ada "satu lemparan".
  const [langkah, setLangkah] = useState(LANGKAH)
  const jalankan = (n: number, s: number) => {
    setUkuran(n)
    setSeed(s)
    setH(simulasiDuaDadu(n, s))
    setLangkah(typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? LANGKAH : 1)
  }
  useEffect(() => {
    if (langkah >= LANGKAH) return
    const t = setTimeout(() => setLangkah(langkah + 1), 90)
    return () => clearTimeout(t)
  }, [langkah])
  const tampil = useMemo(() => (h && langkah < LANGKAH ? simulasiDuaDadu(Math.round((h.lemparan * langkah) / LANGKAH), seed) : h), [h, langkah, seed])
  const selesai = langkah >= LANGKAH
  const btn = 'rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'
  const d36 = h ? jarakModel(h, 'pasangan36') : 0
  const d11 = h ? jarakModel(h, 'jumlah11') : 0
  const pct = (x: number) => pctLang(x, lang)
  return (
    <div data-peraga-dua-ruang={h ? h.lemparan : 0} data-seed={seed}>
      <div className="mb-2 flex flex-wrap items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
        {lang === 'id' ? 'Lempar dua dadu sebanyak:' : 'Roll two dice:'}
        {UKURAN.map((n) => (
          <button key={n} type="button" data-lempar={n} className={btn} onClick={() => jalankan(n, seed + 1)}>
            {n.toLocaleString(lokal(lang))} {lang === 'id' ? 'kali' : 'times'}
          </button>
        ))}
        {h && (
          <button type="button" data-ulang-simulasi className={btn} onClick={() => jalankan(ukuran, seed + 1)}>
            {lang === 'id' ? 'jalankan lagi' : 'run again'}
          </button>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded border border-slate-200 p-2 dark:border-slate-700">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{lang === 'id' ? 'Ruang A: 36 pasangan (merah, putih)' : 'Space A: 36 pairs (red, white)'}</div>
          <p className="text-[11px] text-slate-500">{lang === 'id' ? 'Kalau berpeluang sama, tiap sel ≈ 1/36 ≈ 2,8%.' : 'If they are equally likely, each cell ≈ 1/36 ≈ 2.8%.'}</p>
          <table className="mt-1 text-[10px] text-slate-700 dark:text-slate-200">
            <tbody>
              {Array.from({ length: 6 }, (_, a) => (
                <tr key={a}>
                  {Array.from({ length: 6 }, (_, b) => {
                    const f = tampil ? ((tampil.pasangan[a] as number[])[b] as number) / tampil.lemparan : 0
                    return (
                      <td key={b} data-sel-pasangan={`${a + 1},${b + 1}`} className="h-7 w-10 border border-white text-center dark:border-slate-900" style={{ background: h ? `rgba(16,185,129,${Math.min(1, f * 18)})` : undefined }}>
                        <div className="font-mono">({a + 1},{b + 1})</div>
                        {h && <div>{pct(f)}</div>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded border border-slate-200 p-2 dark:border-slate-700">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{lang === 'id' ? 'Ruang B: 11 jumlah (2 sampai 12)' : 'Space B: 11 sums (2 to 12)'}</div>
          <p className="text-[11px] text-slate-500">
            {lang === 'id' ? 'Batang abu = frekuensi teramati. ' : 'Grey bars = observed frequency. '}
            <span className="text-rose-600">{lang === 'id' ? 'Garis putus = kalau 11 jumlah berpeluang sama (1/11). ' : 'Dashed line = if the 11 sums were equally likely (1/11). '}</span>
            <span className="text-emerald-700">{lang === 'id' ? 'Titik = dihitung dari 36 pasangan.' : 'Dots = computed from the 36 pairs.'}</span>
          </p>
          {h && tampil ? <GrafikJumlah h={h} t={tampil} lang={lang} /> : <p className="py-8 text-center text-xs text-slate-400">{lang === 'id' ? 'Belum ada lemparan.' : 'No rolls yet.'}</p>}
        </div>
      </div>
      {h && selesai && (
        <p className="mt-2 text-xs text-slate-700 dark:text-slate-200" data-jarak-36={d36.toFixed(3)} data-jarak-11={d11.toFixed(3)}>
          {lang === 'id'
            ? `Dari ${h.lemparan.toLocaleString('id-ID')} lemparan: selisih total antara yang teramati dan anggapan "36 pasangan berpeluang sama" hanya ${pct(d36)}; dengan anggapan "11 jumlah berpeluang sama", ${pct(d11)}. Jalankan lagi — angkanya berubah sedikit, kesimpulannya tidak.`
            : `From ${h.lemparan.toLocaleString('en-US')} rolls: the total gap between what was observed and the assumption "the 36 pairs are equally likely" is only ${pct(d36)}; under the assumption "the 11 sums are equally likely" it is ${pct(d11)}. Run it again: the numbers shift a little, the conclusion does not.`}
        </p>
      )}
    </div>
  )
}
