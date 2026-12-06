import { useEffect, useState } from 'react'
import { CACAH, PENANDA, apit, banyakAngka, teksLabel } from '../lib/garis-log.js'
import { notasiIlmiah, superskrip } from '../lib/ledakan.js'

/**
 * Peraga kom.C37 -- korpus: "garis bilangan LOGARITMIK dengan penanda
 * benda-benda yang ukurannya diketahui (jumlah detik dalam setahun, atom
 * dalam sebutir garam) dan cacah yang siswa hitung diletakkan di atasnya."
 * (Korpus: Mafs + komponen kustom; di sini SVG, presedan C23.)
 */
const W = 340
const H = 100
const L = 12
const R = 12
const MAKS = 82
const sx = (l: number) => L + (l / MAKS) * (W - L - R)
const Y = 52

export interface GarisLogBerpenandaProps {
  readonly lang?: 'id' | 'en'
  /** Titik cacah, pilihan cacah, dan kalimat letaknya disembunyikan (panggung C37 #100: sebelum diletakkan). */
  readonly terkunci?: boolean
}

export function GarisLogBerpenanda({ lang = 'id', terkunci = false }: GarisLogBerpenandaProps) {
  const [pilih, setPilih] = useState<string>('f20')
  const c = CACAH.find((x) => x.id === pilih) ?? CACAH[0]!
  // Titik meluncur dari 10⁰ ke tempatnya (#100), dan dari tempat lama saat cacah diganti.
  const [x, setX] = useState(sx(0))
  useEffect(() => {
    if (terkunci) return setX(sx(0))
    const r = requestAnimationFrame(() => setX(sx(c.log10)))
    return () => cancelAnimationFrame(r)
  }, [terkunci, c.log10])
  const { bawah, atas } = apit(c.log10)
  const t = (x: { teks: string; en: string }) => teksLabel(x, lang)
  return (
    <div data-garis-log={pilih}>
      <div className="mb-2 flex flex-wrap gap-1 text-xs" hidden={terkunci}>
        <span className="text-slate-500">{lang === 'id' ? 'Letakkan cacah:' : 'Place a count:'}</span>
        {CACAH.map((x) => (
          <button key={x.id} type="button" data-pilih-cacah={x.id} onClick={() => setPilih(x.id)} className={`rounded border px-2 py-0.5 ${pilih === x.id ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300'}`}>
            {t(x)}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={lang === 'id' ? 'garis bilangan logaritmik' : 'logarithmic number line'}>
        <line x1={sx(0)} x2={sx(MAKS)} y1={Y} y2={Y} className="stroke-slate-500" strokeWidth="1.5" />
        {Array.from({ length: 9 }, (_, i) => i * 10).map((k) => (
          <g key={k}>
            <line x1={sx(k)} x2={sx(k)} y1={Y - 4} y2={Y + 4} className="stroke-slate-500" />
            <text x={sx(k)} y={Y + 14} textAnchor="middle" className="fill-slate-500 text-[8px]">{superskrip(`10^${k}`)}</text>
          </g>
        ))}
        {PENANDA.map((p, i) => (
          <g key={p.id} data-penanda={p.id}>
            <line x1={sx(p.log10)} x2={sx(p.log10)} y1={Y - 4} y2={Y - 10 - (i % 3) * 11} className="stroke-amber-500" />
            <circle cx={sx(p.log10)} cy={Y} r="2.5" className="fill-amber-500" />
            <text x={sx(p.log10)} y={Y - 13 - (i % 3) * 11} textAnchor="middle" className="fill-amber-700 text-[9px] font-semibold dark:fill-amber-300">{i + 1}</text>
          </g>
        ))}
        {!terkunci && (
        <g data-titik-cacah={c.id} className="transition-transform duration-1000 ease-out motion-reduce:transition-none" style={{ transform: `translateX(${x}px)` }}>
          <line x1={0} x2={0} y1={Y + 6} y2={Y + 26} className="stroke-blue-600" strokeWidth="1.5" />
          <circle cx={0} cy={Y} r="4" className="fill-blue-600" />
          <text x={0} y={Y + 36} textAnchor={c.log10 > 65 ? 'end' : c.log10 < 8 ? 'start' : 'middle'} className="fill-blue-700 text-[8px] font-semibold dark:fill-blue-300">{t(c)}</text>
        </g>
        )}
      </svg>
      <ol className="mb-2 grid gap-x-3 text-[11px] text-amber-800 sm:grid-cols-2 dark:text-amber-200">
        {PENANDA.map((p, i) => (
          <li key={p.id}>
            <b>{i + 1}</b>. {t(p)} ≈ {superskrip(`10^${Math.floor(p.log10 + 1e-12)}`)}
          </li>
        ))}
      </ol>
      <p hidden={terkunci} className="text-xs text-slate-700 dark:text-slate-200" data-apit={`${bawah?.id ?? ''}|${atas?.id ?? ''}`}>
        {lang === 'id'
          ? `${c.teks} ≈ ${superskrip(notasiIlmiah(c.log10))} — bilangan dengan ${banyakAngka(c.log10)} angka. Ia terletak ${bawah ? `di atas "${bawah.teks}"` : ''}${bawah && atas ? ' dan ' : ''}${atas ? `di bawah "${atas.teks}"` : ''}. Jarak antar dua garis tegak berarti dikali 10¹⁰ — sepuluh angka nol.`
          : `${t(c)} ≈ ${superskrip(notasiIlmiah(c.log10, 'en'))}, a number with ${banyakAngka(c.log10)} digits. It lies ${bawah ? `above "${t(bawah)}"` : ''}${bawah && atas ? ' and ' : ''}${atas ? `below "${t(atas)}"` : ''}. The gap between two vertical lines means multiplying by 10¹⁰, ten zeros.`}
      </p>
    </div>
  )
}
