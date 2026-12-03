import { useMemo, useState } from 'react'
import { generateSemuaSusunan, kelompokkanUrutan, labelSusunan } from '../lib/susunan.js'

const NAMA_KELERENG = { id: ['Merah', 'Biru', 'Hijau'], en: ['Red', 'Blue', 'Green'] } as const

/**
 * Peraga kom.C10 -- melanjutkan LANGSUNG skenario kelereng dari COCOK-pair-C
 * kom.C09 ("2 dari 3 warna kelereng berbeda... Kantong Kiri dan Kantong
 * Kanan"), bukan reskin kebetulan: korpus menyatakan eksplisit C10 adalah
 * "kasus khusus C09". SATU saklar ("urutan penting?"), n=3 kelereng, r=2
 * posisi -> 6 susunan, 3 kelompok saat urutan tak penting. SENGAJA angka
 * 6->3 sama dengan peraga C09 (IdentitasDaftar) -- mekanismenya BEDA
 * (masking-kategori vs kanonisasi-urutan), pengulangan menegaskan "dua
 * keputusan kembar", bukan redundansi.
 *
 * Nama komponen mengenang istilah korpus "peraga daftar berkelompok"
 * (ditandai korpus sebagai komponen berdaya-ungkit tertinggi cabang ini,
 * dipakai C10/C14/C16/C19/C25/C27/dst) -- TAPI perilakunya BELUM
 * digeneralisasi untuk node-node itu (presedan PohonStatis.tsx: nama
 * generik duluan, generalisasi perilaku menyusul saat benar-benar dipakai
 * ulang, bukan dipaksakan di muka).
 *
 * DUA angka (jumlah susunan, jumlah kelompok) SELALU tampil berdampingan,
 * TIDAK PERNAH dibagi/rasio-kan -- korpus eksplisit menahan formula
 * pembagian (k!) untuk C14.
 *
 * Digeneralisasi aditif untuk kom.C14 ("peraga daftar berkelompok C10
 * dengan ukuran tiap kelompok ditulis di sampingnya" -- korpus): prop
 * `nama`, `r`, `tampilkanUkuran`. Default ketiganya mereproduksi C10
 * persis (3 kelereng, r=2, tanpa ukuran/anggota). Dengan tampilkanUkuran,
 * tiap baris menampilkan anggota-anggota susunannya dan ukurannya --
 * supaya siswa bisa melihat sendiri bahwa SEMUA ukuran sama sebelum
 * pembagian apa pun dilakukan. Komponen ini tetap TIDAK membagi; gerbang
 * pembagian milik GerbangPembagian.tsx (kom.C14).
 */
export interface DaftarBerkelompokProps {
  readonly nama?: readonly string[]
  readonly r?: number
  readonly tampilkanUkuran?: boolean
  readonly onUrutanPentingBerubah?: (urutanPenting: boolean) => void
  readonly lang?: 'id' | 'en'
}

export function DaftarBerkelompok({
  nama: namaProp,
  r = 2,
  tampilkanUkuran = false,
  onUrutanPentingBerubah,
  lang = 'id',
}: DaftarBerkelompokProps) {
  const nama = namaProp ?? NAMA_KELERENG[lang]
  const [urutanPenting, setUrutanPenting] = useState(true)

  const semuaSusunan = useMemo(() => generateSemuaSusunan(nama.length, r), [nama.length, r])
  const kelompok = useMemo(
    () => kelompokkanUrutan(semuaSusunan, [...nama], urutanPenting),
    [semuaSusunan, nama, urutanPenting],
  )

  return (
    <div data-jumlah-susunan={semuaSusunan.length} data-jumlah-kelompok={kelompok.length}>
      <label className="mb-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <input
          type="checkbox"
          checked={urutanPenting}
          onChange={(e) => {
            setUrutanPenting(e.target.checked)
            onUrutanPentingBerubah?.(e.target.checked)
          }}
          className="h-4 w-4 rounded border-slate-300"
        />
        {lang === 'id' ? 'Urutan penting?' : 'Does order matter?'}
      </label>

      <div className="space-y-1">
        {kelompok.map((g, i) => (
          <div
            key={i}
            data-baris-urutan
            className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {g.label}
            {tampilkanUkuran && (
              <span
                data-ukuran-kelompok={g.anggota.length}
                className="ml-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-200"
              >
                {lang === 'id' ? `ukuran ${g.anggota.length}` : `size ${g.anggota.length}`}
              </span>
            )}
            {tampilkanUkuran && g.anggota.length > 1 && (
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-400 dark:text-slate-500">
                {g.anggota.map((a, j) => (
                  <span key={j}>{labelSusunan(a, nama)}</span>
                ))}
              </div>
            )}
            {!tampilkanUkuran && g.anggota.length > 1 && (
              <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">
                ({g.anggota.length} {lang === 'id' ? 'susunan asli menyatu' : 'original arrangements merged'})
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-2 flex gap-4 text-xs text-slate-500 dark:text-slate-400">
        <span>{lang === 'id' ? `Jumlah susunan: ${semuaSusunan.length}` : `Total arrangements: ${semuaSusunan.length}`}</span>
        <span>{lang === 'id' ? `Jumlah kelompok: ${kelompok.length}` : `Group count: ${kelompok.length}`}</span>
      </div>
    </div>
  )
}
