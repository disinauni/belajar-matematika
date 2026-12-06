import { useState } from 'react'
import { DaftarBerkelompok } from './DaftarBerkelompok.js'
import { GerbangPembagian } from './GerbangPembagian.js'
import { UjiUkuranKelompokExercise } from './UjiUkuranKelompokExercise.js'
import { ArgumenKelasExercise } from './ArgumenKelasExercise.js'
import type { PotonganArgumen } from './ArgumenKelasExercise.js'
import { CariKelasExercise } from './CariKelasExercise.js'
import { RefleksiBebas } from './RefleksiBebas.js'
import { PeragaKelompokSusunan } from './PeragaKelompokSusunan.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C14. Gerbang: peraga+gerbang pembagian -> DRAG ->
 * STRUK -> MANIP -> BEBAS -> penjelasan (urutan literal korpus, presedan
 * C12). Badge "Lengkap" muncul setelah BEBAS dikirim -- BEBAS sendiri
 * tak dinilai otomatis (sah_dengan_utang, presedan C05), jadi "Lengkap"
 * berarti "semua instrumen dijalani", bukan "alasannya terverifikasi".
 */
export interface KombinasiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly namaPeraga: readonly string[]
  readonly kPeraga: number
  readonly jumlahSusunanPeraga: number
  readonly ukuranKelompokPeraga: number
  readonly dragMinimalPasangan: number
  readonly potonganArgumen: readonly PotonganArgumen[]
  readonly strukSeed?: number
  readonly manipTarget: number
  readonly bebasPrompt: string
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#86): 24 kartu buah meluncur ke 4 lajur berisi 6
   * setelah pelajar menebak. Tanpa prop ini daftar berkelompok lama tetap.
   */
  readonly peraga?: { readonly label: string; readonly pemicu: string; readonly opsiTebakan: readonly number[] }
  /** Prosa "yang barusan terjadi" (#86), tampil setelah peraga dicoba. */
  readonly sesudahPeraga?: readonly string[]
}

const WARNA_BUAH = ['bg-red-500 text-white', 'bg-orange-400 text-white', 'bg-lime-500 text-white', 'bg-yellow-300 text-slate-900']

export function KombinasiExercise({
  id,
  title,
  description,
  namaPeraga,
  kPeraga,
  jumlahSusunanPeraga,
  ukuranKelompokPeraga,
  dragMinimalPasangan,
  potonganArgumen,
  strukSeed = 1,
  manipTarget,
  bebasPrompt,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: KombinasiExerciseProps) {
  const [peragaDicoba, setPeragaDicoba] = useState(false)
  const [urutanPenting, setUrutanPenting] = useState(true)
  const [gerbangTerbuka, setGerbangTerbuka] = useState(false)
  const [dragBenar, setDragBenar] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [manipBenar, setManipBenar] = useState(false)
  const [bebasSelesai, setBebasSelesai] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const label = 'mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400'

  return (
    <div
      className="my-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      data-exercise-id={id}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
        {bebasSelesai && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      <div data-section="peraga">
        {peraga ? (
          <>
            <PeragaKelompokSusunan
              label={peraga.label}
              pemicu={peraga.pemicu}
              nama={namaPeraga}
              r={kPeraga}
              warna={WARNA_BUAH}
              opsiTebakan={peraga.opsiTebakan}
              kolomLepas={4}
              tampilkanUkuran
              onUrutanPentingBerubah={setUrutanPenting}
              onDicoba={() => setPeragaDicoba(true)}
              lang={lang}
            />
            {peragaDicoba && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
          </>
        ) : (
          <>
            <div className={label}>{lang === 'id' ? 'Peraga: Daftar Berkelompok dengan Ukuran' : 'Demo: Grouped List with Sizes'}</div>
            <DaftarBerkelompok nama={namaPeraga} r={kPeraga} tampilkanUkuran onUrutanPentingBerubah={setUrutanPenting} lang={lang} />
          </>
        )}
      </div>

      <div data-section="gerbang" className="mt-4">
        <div className={label}>{lang === 'id' ? 'Sebelum Membagi' : 'Before Dividing'}</div>
        <GerbangPembagian
          aktif={!urutanPenting}
          jumlahSusunan={jumlahSusunanPeraga}
          ukuranKelompok={ukuranKelompokPeraga}
          onSelesai={() => setGerbangTerbuka(true)}
          lang={lang}
        />
      </div>

      {gerbangTerbuka && (
        <div data-section="drag" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Uji Tuntas Ukuran Kelompok' : 'Exhaustive Group-Size Test'}</div>
          <UjiUkuranKelompokExercise minimalPasangan={dragMinimalPasangan} onBenar={() => setDragBenar(true)} lang={lang} />
        </div>
      )}

      {dragBenar && (
        <div data-section="struk" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Susun Argumennya' : 'Build the Argument'}</div>
          <ArgumenKelasExercise potongan={potonganArgumen} seed={strukSeed} onSelesai={() => setStrukSelesai(true)} lang={lang} />
        </div>
      )}

      {strukSelesai && (
        <div data-section="manip" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Cari Pasangan' : 'Find the Pair'}</div>
          <CariKelasExercise target={manipTarget} onBenar={() => setManipBenar(true)} lang={lang} />
        </div>
      )}

      {manipBenar && (
        <div data-section="bebas" className="mt-4">
          <div className={label}>{lang === 'id' ? 'Jelaskan' : 'Explain'}</div>
          <RefleksiBebas prompt={bebasPrompt} ambangKarakter={30} onSelesai={() => setBebasSelesai(true)} lang={lang} />
        </div>
      )}

      {bebasSelesai && explanation && (
        <div data-section="explanation" className="mt-3">
          {!showExplanation ? (
            <button
              type="button"
              onClick={() => setShowExplanation(true)}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id' ? 'Lihat Penjelasan' : 'Show Explanation'}
            </button>
          ) : (
            <div
              role="note"
              className="rounded border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
            >
              {explanation}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
