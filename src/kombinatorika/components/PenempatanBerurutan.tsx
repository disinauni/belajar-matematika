import { useMemo, useState } from 'react'
import { KatexExpr } from './KatexExpr.js'

const NAMA_DEFAULT = ['Ana', 'Budi', 'Cinta', 'Dedi'] as const

/**
 * Peraga kom.C11 -- "deretan kursi kosong yang terisi satu per satu,
 * dengan cacah pilihan tersisa ditulis di atas tiap kursi dan hasil
 * kalinya tumbuh di bawah" (verbatim korpus).
 *
 * Digeneralisasi aditif untuk kom.C13 ("peraga penempatan C11 dengan
 * hanya r kursi, dan sisanya (n-r) ditampilkan abu-abu di luar barisan" --
 * korpus): prop `nama` (n benda), `r` (cacah kursi), dan
 * `tampilkanBentukFaktorial`. Default ketiganya mereproduksi perilaku C11
 * persis (4 nama, r=n, tanpa pecahan) -- C11 tak menyentuh prop baru apa
 * pun. Generalisasi ini sudah dijanjikan komentar versi C11 sendiri.
 *
 * Klik chip nama TERSEDIA mengisi kursi KOSONG BERIKUTNYA (sekuensial,
 * BUKAN penempatan bebas) -- sesuai literal "terisi satu per satu".
 * Ungated, murni eksploratif, nol penilaian.
 */
export interface PenempatanBerurutanProps {
  readonly nama?: readonly string[]
  readonly r?: number
  readonly tampilkanBentukFaktorial?: boolean
  readonly lang?: 'id' | 'en'
}

/** "5 \times 4 \times 3" ; [] -> "" */
function kaliTex(faktor: readonly number[]): string {
  return faktor.join(' \\times ')
}

export function PenempatanBerurutan({
  nama = NAMA_DEFAULT,
  r: rProp,
  tampilkanBentukFaktorial = false,
  lang = 'id',
}: PenempatanBerurutanProps) {
  const n = nama.length
  const r = Math.max(0, Math.min(rProp ?? n, n))
  const [terisi, setTerisi] = useState<readonly string[]>([])

  const tersedia = nama.filter((x) => !terisi.includes(x))
  const penuh = terisi.length >= r

  const cacahTersisaSaatDiisi = useMemo(() => terisi.map((_, i) => n - i), [terisi, n])

  const isi = (x: string) => {
    if (penuh) return
    setTerisi((prev) => [...prev, x])
  }

  const reset = () => setTerisi([])

  const ekspresiProduk = useMemo(() => {
    if (terisi.length === 0) return ''
    const faktor = kaliTex(cacahTersisaSaatDiisi)
    const produk = cacahTersisaSaatDiisi.reduce((acc, v) => acc * v, 1)
    if (tampilkanBentukFaktorial && penuh) {
      // Pembilang = barisan penuh (r faktor hitam + n-r faktor abu-abu yang
      // "seandainya" sisa benda ikut disusun); penyebut = bagian abu-abu itu
      // sendiri. Dua bagian dari gambar yang sama, bukan rumus terpisah.
      const sisa = n - r
      const abu = Array.from({ length: sisa }, (_, i) => sisa - i)
      const abuTex = sisa > 0 ? `\\textcolor{gray}{${kaliTex(abu)}}` : `\\textcolor{gray}{1}`
      const pembilang = sisa > 0 ? `${faktor} \\times ${abuTex}` : faktor
      return `${faktor} = \\dfrac{${pembilang}}{${abuTex}} = \\dfrac{${n}!}{${sisa}!} = ${produk}`
    }
    if (terisi.length === 1) return faktor
    return `${faktor} = ${produk}`
  }, [terisi, cacahTersisaSaatDiisi, tampilkanBentukFaktorial, penuh, n, r])

  const adaLuarBarisan = tampilkanBentukFaktorial && penuh

  return (
    <div data-kursi-terisi={terisi.length} data-kursi-total={r}>
      {!penuh && tersedia.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1">
          {tersedia.map((x) => (
            <button
              key={x}
              type="button"
              data-chip-nama={x}
              onClick={() => isi(x)}
              className="rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {x}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-end gap-2">
        {Array.from({ length: r }, (_, i) => (
          <div key={i} className="flex flex-col items-center gap-1" data-kursi-index={i}>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {i < terisi.length ? `${n - i} ${lang === 'id' ? 'pilihan' : 'choices'}` : '—'}
            </span>
            <div
              data-kursi-isi={terisi[i] ?? ''}
              className={
                i < terisi.length
                  ? 'flex h-12 w-16 items-center justify-center rounded border border-emerald-300 bg-emerald-50 text-sm font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
                  : 'flex h-12 w-16 items-center justify-center rounded border border-dashed border-slate-300 text-sm text-slate-400 dark:border-slate-600'
              }
            >
              {terisi[i] ?? (lang === 'id' ? 'kosong' : 'empty')}
            </div>
          </div>
        ))}

        {adaLuarBarisan && (
          <div
            data-luar-barisan={tersedia.length}
            className="ml-2 flex flex-col gap-1 border-l border-dashed border-slate-300 pl-3 dark:border-slate-600"
          >
            <span className="text-xs text-slate-400">
              {lang === 'id' ? `di luar barisan (${tersedia.length})` : `outside the row (${tersedia.length})`}
            </span>
            <div className="flex gap-1">
              {tersedia.length === 0 ? (
                <span className="text-sm italic text-slate-400">{lang === 'id' ? 'tidak ada' : 'none'}</span>
              ) : (
                tersedia.map((x) => (
                  <span
                    key={x}
                    data-nama-luar={x}
                    className="flex h-12 items-center rounded border border-slate-200 bg-slate-100 px-2 text-sm text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500"
                  >
                    {x}
                  </span>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 rounded border border-slate-200 p-3 text-center dark:border-slate-700">
        {ekspresiProduk ? (
          <KatexExpr display expr={ekspresiProduk} />
        ) : (
          <span className="text-sm text-slate-400">{lang === 'id' ? 'Isi kursi untuk mulai' : 'Fill a seat to begin'}</span>
        )}
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-2 text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        {lang === 'id' ? 'Reset' : 'Reset'}
      </button>
    </div>
  )
}
