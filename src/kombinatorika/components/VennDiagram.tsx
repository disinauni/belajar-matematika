import { useMemo } from 'react'
import { rincikanHimpunan } from '../lib/himpunan.js'
import type { DuaHimpunan } from '../lib/himpunan.js'

/**
 * Diagram Venn dua lingkaran, SVG tangan sendiri -- BUKAN JSXGraph. Korpus
 * riset sendiri (kombinatorika, §4.5) menyimpulkan cabang ini butuh "peraga
 * objek diskret... HTML, SVG sederhana, dan tata letak", bukan mesin
 * geometri-interaktif penuh. Geometri tetap (r sama di kedua lingkaran,
 * cxB diturunkan dari data) supaya satu-satunya variabel visual antar dua
 * diagram adalah beririsan-atau-tidak, bukan skala.
 *
 * Highlight merah jumlah naif adalah DERIVASI STRUKTURAL dari ukuranIrisan,
 * bukan prop manual -- disiplin sama seperti PrediksiPerkalianExercise (C03)
 * yang struktural tak bisa bocor: di sini, struktural tak bisa salah tampil.
 */
export interface VennDiagramProps {
  readonly dua: DuaHimpunan
  readonly lang?: 'id' | 'en'
}

const R = 60
const CX_A = 110
const CY = 100

export function VennDiagram({ dua, lang = 'id' }: VennDiagramProps) {
  const rincian = useMemo(() => rincikanHimpunan(dua), [dua])
  const beririsan = rincian.ukuranIrisan > 0
  const cxB = CX_A + (beririsan ? 70 : 150)

  return (
    <div data-venn-status={beririsan ? 'beririsan' : 'lepas'}>
      <svg viewBox="0 0 350 220" className="w-full" role="img" aria-label={lang === 'id' ? `Diagram Venn ${dua.labelA} dan ${dua.labelB}` : `Venn diagram of ${dua.labelA} and ${dua.labelB}`}>
        {/* Label B sengaja lebih tinggi dari label A -- saat dua lingkaran
            berdekatan (kasus beririsan), kedua label bisa tumpang tindih
            horizontal kalau sama tinggi; menaruhnya di dua baris memisahkan
            keduanya tanpa perlu menghitung ulang lebar teks. */}
        <text x={CX_A} y={CY - R - 12} textAnchor="middle" className="fill-slate-700 text-[13px] font-medium dark:fill-slate-300">
          {dua.labelA}
        </text>
        <text x={cxB} y={CY - R - 26} textAnchor="middle" className="fill-slate-700 text-[13px] font-medium dark:fill-slate-300">
          {dua.labelB}
        </text>
        <circle cx={CX_A} cy={CY} r={R} className="fill-blue-500/25 stroke-blue-600" strokeWidth={2} />
        <circle cx={cxB} cy={CY} r={R} className="fill-emerald-500/25 stroke-emerald-600" strokeWidth={2} />
        <text x={CX_A - R / 2} y={CY} textAnchor="middle" className="fill-slate-800 text-lg font-semibold dark:fill-slate-100">
          {rincian.hanyaA.length}
        </text>
        <text x={(CX_A + cxB) / 2} y={CY} textAnchor="middle" className="fill-slate-800 text-lg font-semibold dark:fill-slate-100">
          {rincian.keduanya.length}
        </text>
        <text x={cxB + R / 2} y={CY} textAnchor="middle" className="fill-slate-800 text-lg font-semibold dark:fill-slate-100">
          {rincian.hanyaB.length}
        </text>
      </svg>
      <div className="mt-1 flex flex-col gap-0.5 text-sm">
        <span
          data-venn-naif-status={beririsan ? 'salah' : 'benar'}
          className={beririsan ? 'font-semibold text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-400'}
        >
          {rincian.ukuranA} + {rincian.ukuranB} = {rincian.jumlahNaif}
          {beririsan ? (lang === 'id' ? ' (salah, dobel hitung)' : ' (wrong, double-counted)') : ''}
        </span>
        <span className="text-slate-600 dark:text-slate-400">
          |{dua.labelA} &cup; {dua.labelB}| = {rincian.ukuranGabungan}
        </span>
      </div>
    </div>
  )
}
