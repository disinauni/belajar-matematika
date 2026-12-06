import { useState } from 'react'
import { SUKU, WILAYAH, gabungan, kaliDicacahWilayah, nilaiSuku, tandaSuku } from '../lib/inklusi-eksklusi.js'
import type { CacahWilayah, Mask } from '../lib/inklusi-eksklusi.js'
import { VennTiga } from './VennTiga.js'

/**
 * Peraga kom.C23 -- korpus: "Venn tiga himpunan dengan cacah tiap wilayah
 * tertulis dan PENGHITUNG berapa kali tiap wilayah sudah dicacah oleh
 * suku-suku yang sudah dimasukkan siswa -- sehingga terlihat kapan sebuah
 * wilayah tercacah 2 kali dan kapan kembali 1". Suku dinyalakan/dimatikan
 * bebas, dalam urutan apa pun.
 */
export const labelSuku = (t: Mask, nama: readonly string[]) =>
  `${tandaSuku(t) > 0 ? '+' : '−'}|${[0, 1, 2].filter((i) => t & (1 << i)).map((i) => nama[i]?.[0] ?? '?').join('∩')}|`

export interface PeragaVennProps {
  readonly nama: readonly [string, string, string]
  readonly wilayah: CacahWilayah
  readonly lang?: 'id' | 'en'
  /** Suku yang sudah menyala sejak awal (panggung #92: ketiga suku tunggal). */
  readonly awal?: readonly Mask[]
  /** Suku yang belum menyala terkunci (panggung #92: sebelum menebak). */
  readonly terkunci?: boolean
  /** Dipanggil saat setiap wilayah tercacah tepat sekali. */
  readonly onSemuaSekali?: () => void
}

const semuaTepatSekali = (aktif: readonly Mask[]) => WILAYAH.every((r) => kaliDicacahWilayah(r, aktif) === 1)

export function PeragaVenn({ nama, wilayah, lang = 'id', awal = [], terkunci = false, onSemuaSekali }: PeragaVennProps) {
  const [aktif, setAktif] = useState<readonly Mask[]>(awal)
  const ubahSuku = (t: Mask) => {
    const baru = aktif.includes(t) ? aktif.filter((x) => x !== t) : [...aktif, t]
    setAktif(baru)
    if (semuaTepatSekali(baru)) onSemuaSekali?.()
  }
  const kali = Object.fromEntries(WILAYAH.map((r) => [r, kaliDicacahWilayah(r, aktif)])) as Record<Mask, number>
  const total = aktif.reduce((a, t) => a + tandaSuku(t) * nilaiSuku(t, wilayah), 0)
  const semuaSekali = WILAYAH.every((r) => kali[r] === 1)

  return (
    <div data-peraga-venn-aktif={aktif.length}>
      <VennTiga nama={nama} wilayah={wilayah} kali={kali} />
      <div className="mt-1 flex flex-wrap justify-center gap-1">
        {SUKU.map((t) => {
          const on = aktif.includes(t)
          return (
            <button
              key={t}
              type="button"
              data-suku={t}
              disabled={terkunci}
              onClick={() => ubahSuku(t)}
              className={on ? 'rounded border border-blue-500 bg-blue-50 px-2 py-0.5 disabled:opacity-70 font-mono text-xs text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'rounded border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-600 disabled:opacity-40 dark:border-slate-600 dark:text-slate-300'}
            >
              {labelSuku(t, nama)} = {nilaiSuku(t, wilayah)}
            </button>
          )
        })}
      </div>
      <p className="mt-1 text-center text-xs text-slate-600 dark:text-slate-300" data-peraga-venn-total={total}>
        {lang === 'id'
          ? `Jumlah suku yang menyala: ${total}. ${terkunci ? '' : `Gabungan sebenarnya (jumlah semua wilayah): ${gabungan(wilayah)}. `}${semuaSekali ? 'Setiap wilayah tercacah tepat sekali.' : 'Angka ×n di tiap wilayah: berapa kali wilayah itu sudah tercacah.'}`
          : `Sum of lit terms: ${total}. ${terkunci ? '' : `Actual union (sum of all regions): ${gabungan(wilayah)}. `}${semuaSekali ? 'Every region counted exactly once.' : 'The ×n in each region: how many times it has been counted.'}`}
      </p>
    </div>
  )
}
