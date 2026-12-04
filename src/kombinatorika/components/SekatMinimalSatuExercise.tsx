import { useState } from 'react'
import { keDeret, semuaMinimalSatu } from '../lib/bintang-sekat.js'
import type { Deret } from '../lib/bintang-sekat.js'
import { hitungKombinasi } from '../lib/kelas-susunan.js'
import { DeretBintangSekat } from './DeretBintangSekat.js'

/**
 * Instrumen MANIP kom.C25 -- korpus: "susun sekat sehingga tiap orang
 * dapat setidaknya satu (varian berbatas -- dan hanya siswa yang paham
 * pemasangannya yang bisa)". Mulai dari semua sekat menumpuk di depan;
 * setelah berhasil, pemasangannya dibaca untuk menurunkan C(k-1, n-1).
 */
export function SekatMinimalSatuExercise({ anak, k, onBenar, lang = 'id' }: { anak: readonly string[]; k: number; onBenar?: () => void; lang?: 'id' | 'en' }) {
  const n = anak.length
  const [d, setD] = useState<Deret>(() => keDeret([...Array<number>(n - 1).fill(0), k]))
  const [benar, setBenar] = useState(false)
  const ubah = (baru: Deret) => {
    if (benar) return
    setD(baru)
    if (semuaMinimalSatu(baru)) {
      setBenar(true)
      onBenar?.()
    }
  }
  return (
    <div data-manip-sekat-status={benar ? 'benar' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `${k} permen untuk ${n} anak, dan sekarang SETIAP anak harus dapat minimal satu. Geser sekatnya sampai syarat itu terpenuhi.`
          : `${k} sweets for ${n} children, and now EVERY child must get at least one. Move the bars until that holds.`}
      </p>
      <DeretBintangSekat deret={d} {...(benar ? {} : { onChange: ubah })} anak={anak} lang={lang} />
      {benar && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id'
            ? `Lihat di mana sekatnya berdiri: tidak di ujung, dan tidak dua sekat berdampingan — tiap sekat di salah satu dari ${k - 1} celah ANTARA dua bintang, satu sekat per celah. Jadi cacah pembagian yang adil ini adalah memilih ${n - 1} dari ${k - 1} celah: C(${k - 1}, ${n - 1}) = ${hitungKombinasi(k - 1, n - 1)}. Rumus hafalan C(n+k−1, k) tidak bisa memberi ini; pemasangannya bisa.`
            : `Look where the bars stand: not at the ends, and never two side by side — each bar sits in one of the ${k - 1} gaps BETWEEN two stars, one bar per gap. So the number of these fair distributions is the number of ways to choose ${n - 1} of the ${k - 1} gaps: C(${k - 1}, ${n - 1}) = ${hitungKombinasi(k - 1, n - 1)}. The memorised formula C(n+k−1, k) cannot give you this; the pairing can.`}
        </div>
      )}
    </div>
  )
}
