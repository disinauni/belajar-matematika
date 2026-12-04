import { useState } from 'react'
import { daftarCara, kunciPanitia, panitiaSah, rinciPerObjek } from '../lib/cacah-berlebih.js'
import type { CaraPanitia, HasilRincian, SoalPanitia } from '../lib/cacah-berlebih.js'
import { labelHimpunan } from '../lib/simetri.js'

/**
 * Peraga + DRAG (cakupan: tuntas) kom.C19 -- korpus: "daftar berkelompok
 * C10 dengan PENYOROT DUPLIKAT: sistem menampilkan objek mana yang
 * terhitung dua kali dan berapa kali -- bukan sekadar 'salah'" dan
 * "selisihnya dipecah menurut objek, bukan dilaporkan sebagai satu angka".
 *
 * Siswa memilih sebuah cara; mesin membangkitkan seluruh daftar cara itu
 * dan mengelompokkannya per panitia. Selesai setelah satu cara berlebih
 * dan satu cara yang tepat sama-sama dijalankan.
 */
export interface OpsiCaraPanitia {
  readonly id: CaraPanitia
  readonly teks: string
}

export interface DaftarGandaExerciseProps {
  readonly soal: SoalPanitia
  readonly nama: readonly string[]
  readonly cara: readonly OpsiCaraPanitia[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function DaftarGandaExercise({ soal, nama, cara, onSelesai, lang = 'id' }: DaftarGandaExerciseProps) {
  const [aktif, setAktif] = useState<CaraPanitia | null>(null)
  const [dijalankan, setDijalankan] = useState<Partial<Record<CaraPanitia, HasilRincian>>>({})
  const [selesai, setSelesai] = useState(false)

  const jalankan = (id: CaraPanitia) => {
    const r = rinciPerObjek(daftarCara(id, soal), panitiaSah(soal))
    const baru = { ...dijalankan, [id]: r }
    setDijalankan(baru)
    setAktif(id)
    const hasil = Object.values(baru)
    if (!selesai && hasil.some((h) => h.berlebih > 0) && hasil.some((h) => h.berlebih === 0 && h.terlewat === 0)) {
      setSelesai(true)
      onSelesai?.()
    }
  }

  const r = aktif ? dijalankan[aktif] : undefined

  return (
    <div data-drag-ganda-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? 'Pilih sebuah cara. Mesin menuliskan SEMUA baris yang dihasilkan cara itu, lalu mengelompokkannya per panitia — supaya terlihat panitia mana yang muncul lebih dari sekali. Jalankan cara yang berlebih dan satu cara yang tepat.'
          : 'Pick a method. The machine writes out EVERY row that method produces, then groups them by committee — so you can see which committees appear more than once. Run the overcounting method and one correct method.'}
      </p>
      <div className="mb-2 flex flex-col gap-1">
        {cara.map((c) => (
          <button
            key={c.id}
            type="button"
            data-jalankan-cara={c.id}
            onClick={() => jalankan(c.id)}
            className={
              aktif === c.id
                ? 'rounded border border-blue-400 bg-blue-50 px-2.5 py-1.5 text-left text-sm text-blue-800 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
                : 'rounded border border-slate-300 bg-white px-2.5 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }
          >
            {c.teks}
          </button>
        ))}
      </div>
      {r && (
        <div data-rincian-cara={aktif} data-rincian-berlebih={r.berlebih}>
          <div className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            {lang === 'id'
              ? `${r.cacahCara} baris untuk ${r.cacahBenar} panitia yang sah.`
              : `${r.cacahCara} rows for ${r.cacahBenar} valid committees.`}
          </div>
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {r.objek.map((o) => (
              <div
                key={kunciPanitia(o.panitia)}
                data-objek={kunciPanitia(o.panitia)}
                data-objek-kali={o.kali}
                className={
                  o.kali > 1
                    ? 'flex items-center justify-between rounded border border-amber-400 bg-amber-50 px-2 py-0.5 text-xs text-amber-900 dark:border-amber-600 dark:bg-amber-900/20 dark:text-amber-200'
                    : o.kali === 0
                      ? 'flex items-center justify-between rounded border border-red-400 bg-red-50 px-2 py-0.5 text-xs text-red-700 dark:bg-red-900/20 dark:text-red-300'
                      : 'flex items-center justify-between rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-200'
                }
              >
                <span>{labelHimpunan(o.panitia, nama)}</span>
                <span className="font-semibold">{o.kali}×</span>
              </div>
            ))}
          </div>
          <div
            data-ringkasan-ganda
            className={r.berlebih > 0 ? 'mt-2 text-sm text-amber-800 dark:text-amber-200' : 'mt-2 text-sm text-emerald-700 dark:text-emerald-300'}
          >
            {r.berlebih > 0
              ? lang === 'id'
                ? `${r.objek.filter((o) => o.kali > 1).length} panitia terhitung lebih dari sekali — kelebihan ${r.berlebih} baris. Bilangan ${r.cacahCara} tidak kelihatan aneh sama sekali; satu-satunya tanda ada di daftar ini.`
                : `${r.objek.filter((o) => o.kali > 1).length} committees counted more than once — ${r.berlebih} extra rows. The number ${r.cacahCara} does not look strange at all; the only sign is in this list.`
              : lang === 'id'
                ? 'Setiap panitia muncul tepat sekali: tidak ada yang terlewat, tidak ada yang ganda.'
                : 'Every committee appears exactly once: nothing missed, nothing doubled.'}
          </div>
        </div>
      )}
    </div>
  )
}
