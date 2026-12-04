import { useMemo, useState } from 'react'
import { daftarCara, kunciPanitia, panitiaSah, periksaKelipatan, rinciPerObjek } from '../lib/cacah-berlebih.js'
import type { CaraPanitia, SoalPanitia } from '../lib/cacah-berlebih.js'
import { labelHimpunan } from '../lib/simetri.js'

/**
 * Instrumen STRUK kom.C19 -- korpus: "objek mana yang saya hitung lebih
 * dari sekali, dan berapa kali?". Siswa melihat penyelesaian berlebih
 * (bilangannya wajar) lalu menandai, untuk SETIAP panitia yang sah, berapa
 * kali penyelesaian itu menghitungnya. Gerbang pertama (node ⚠, presedan
 * C07/C11/C13): kalkulator tidak menolong, yang menolong hanya membayangkan
 * jalan penyelesaian itu untuk satu panitia tertentu.
 */
export interface KelipatanExerciseProps {
  readonly soal: SoalPanitia
  readonly cara: CaraPanitia
  readonly nama: readonly string[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

const PILIHAN = [1, 2, 3] as const

export function KelipatanExercise({ soal, cara, nama, onSelesai, lang = 'id' }: KelipatanExerciseProps) {
  const rincian = useMemo(() => rinciPerObjek(daftarCara(cara, soal), panitiaSah(soal)), [cara, soal])
  const [isian, setIsian] = useState<Record<string, number>>({})
  const [salah, setSalah] = useState<readonly string[] | null>(null)
  const [attempts, setAttempts] = useState(0)
  const selesai = salah !== null && salah.length === 0

  return (
    <div data-struk-kelipatan-status={selesai ? 'selesai' : 'berjalan'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? 'Untuk setiap panitia yang sah, berapa kali penyelesaian di atas menghitungnya? Bayangkan jalannya untuk panitia itu: perempuan mana yang bisa terpilih "duluan"?'
          : 'For each valid committee, how many times does the solution above count it? Trace it for that committee: which woman could have been picked "first"?'}
      </p>
      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {rincian.objek.map((o) => {
          const kunci = kunciPanitia(o.panitia)
          const nilai = isian[kunci] ?? 1
          const tandaSalah = salah?.includes(kunci)
          return (
            <div
              key={kunci}
              data-baris-kelipatan={kunci}
              className={`flex items-center justify-between gap-2 rounded border px-2 py-1 text-xs ${tandaSalah ? 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-900/20' : 'border-slate-200 dark:border-slate-700'}`}
            >
              <span className="text-slate-700 dark:text-slate-200">{labelHimpunan(o.panitia, nama)}</span>
              <span className="flex gap-1">
                {PILIHAN.map((x) => (
                  <button
                    key={x}
                    type="button"
                    data-kali={`${kunci}-${x}`}
                    disabled={selesai}
                    onClick={() => {
                      setSalah(null)
                      setIsian((s) => ({ ...s, [kunci]: x }))
                    }}
                    className={
                      nilai === x
                        ? 'rounded border border-blue-400 bg-blue-50 px-1.5 text-blue-800 dark:border-blue-600 dark:bg-blue-900/30 dark:text-blue-200'
                        : 'rounded border border-slate-300 bg-white px-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }
                  >
                    {x}×
                  </button>
                ))}
              </span>
            </div>
          )
        })}
      </div>
      {!selesai && (
        <button
          type="button"
          onClick={() => {
            setAttempts((a) => a + 1)
            const s = periksaKelipatan(isian, rincian)
            setSalah(s)
            if (s.length === 0) onSelesai?.()
          }}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          {lang === 'id' ? 'Periksa' : 'Check'}
        </button>
      )}
      {salah && salah.length > 0 && (
        <div role="alert" data-kelipatan-salah={salah.length} className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {lang === 'id'
            ? `${salah.length} panitia ditandai merah belum tepat. Untuk panitia itu, coba jalankan penyelesaiannya: perempuan "pertama" bisa siapa saja? (${attempts} percobaan)`
            : `${salah.length} committees marked red are not right yet. For each, run the solution: who could the "first" woman be? (${attempts} attempts)`}
        </div>
      )}
      {selesai && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id'
            ? `Tepat. ${rincian.objek.filter((o) => o.kali > 1).length} panitia — persis yang berisi dua perempuan — terhitung dua kali, sekali untuk tiap perempuan yang bisa jadi "duluan". Itu ${rincian.berlebih} kelebihan: ${rincian.cacahCara} − ${rincian.berlebih} = ${rincian.cacahBenar}.`
            : `Right. ${rincian.objek.filter((o) => o.kali > 1).length} committees — exactly those with two women — are counted twice, once for each woman who could be "first". That is ${rincian.berlebih} extra: ${rincian.cacahCara} − ${rincian.berlebih} = ${rincian.cacahBenar}.`}
        </div>
      )}
    </div>
  )
}
