/**
 * Bulatan inisial orang untuk kartu panggung Unit 3 (#90). Warna tetap per
 * indeks orang, jadi orang yang sama mudah dikenali di kartu mana pun.
 * `tanda` menambahkan penanda kecil di pojok (mis. ★ untuk ketua, 1 untuk
 * "perempuan yang dipilih pertama").
 */
const WARNA = [
  'bg-rose-500 text-white',
  'bg-sky-500 text-white',
  'bg-emerald-500 text-white',
  'bg-amber-400 text-slate-900',
  'bg-violet-500 text-white',
  'bg-teal-500 text-white',
  'bg-lime-500 text-slate-900',
]

export function BulatanOrang({ nama, indeks, kecil = false, tanda }: { readonly nama: string; readonly indeks: number; readonly kecil?: boolean; readonly tanda?: string }) {
  return (
    <span
      title={nama}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-bold ${kecil ? 'h-3.5 w-3.5 text-[0.55rem]' : 'h-5 w-5 text-[0.7rem]'} ${WARNA[indeks % WARNA.length]}`}
    >
      {nama[0]}
      {tanda && (
        <span className="absolute -right-1.5 -top-1.5 rounded-full bg-white px-0.5 text-[0.55rem] leading-none text-amber-600 shadow ring-1 ring-amber-300 dark:bg-slate-900 dark:text-amber-300">
          {tanda}
        </span>
      )}
    </span>
  )
}
