import { useMemo, useState, type ReactNode } from 'react'
import { generateSemuaKombinasi } from '../lib/generate-kombinasi.js'
import { isBatasTuntasTerlampaui } from '../lib/types.js'
import type { Kategori, Kombinasi } from '../lib/types.js'
import type { LangkahStruk } from '../lib/struk-langkah.js'
import { CabangPerLevel } from './CabangPerLevel.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PohonDiskret } from './PohonDiskret.js'
import { PohonTumbuh } from './PohonTumbuh.js'
import { RingkasDaftar } from './RingkasDaftar.js'
import { PrediksiPerkalianExercise } from './PrediksiPerkalianExercise.js'
import { StrukLangkahExercise } from './StrukLangkahExercise.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C03 -- "aturan perkalian: pilihan berturut-turut yang
 * saling bebas". Beda dari C01/C02: kedua daftar di sini SELALU pra-lengkap
 * (auto-generated lewat generateSemuaKombinasi, bukan dibangun manual lewat
 * klik) -- karena C03 bukan tentang membuktikan kelengkapan lagi (itu sudah
 * dibuktikan di C01/C02), melainkan tentang menemukan jalan pintas untuk
 * MENGHITUNGNYA. Karena itu tidak ada checkKelengkapanTuntas/deteksiLubang
 * di sini sama sekali.
 */
export interface AturanPerkalianExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly kategoriAwal: readonly Kategori[]
  readonly kategoriTambahan: readonly Kategori[]
  readonly predPrompt: string
  readonly strukScenario: string
  readonly strukLangkah: readonly LangkahStruk[]
  readonly strukSeed?: number
  readonly batasTuntas?: number
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#78): pohon bergambar 2 x 3 yang sudah kamu kenal,
   * prediksi angka sebagai tebakan, lalu setelah benar cabang kemeja baru
   * tumbuh di pohon yang SAMA dengan daunnya sendiri. Tanpa prop ini
   * tampilan lama (recap statis, lalu pohon teks terpisah) tetap dipakai.
   */
  readonly peraga?: {
    readonly label: string
    readonly gambarSimpul: (awalan: Kombinasi) => ReactNode
  }
  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

function daftarLengkap(kategori: readonly Kategori[], batasTuntas: number | undefined): readonly Kombinasi[] {
  const r = generateSemuaKombinasi(kategori, batasTuntas)
  return isBatasTuntasTerlampaui(r) ? [] : r
}

export function AturanPerkalianExercise({
  id,
  title,
  description,
  kategoriAwal,
  kategoriTambahan,
  predPrompt,
  strukScenario,
  strukLangkah,
  strukSeed = 1,
  batasTuntas,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: AturanPerkalianExerciseProps) {
  const [predBenar, setPredBenar] = useState(false)
  const [strukSelesai, setStrukSelesai] = useState(false)
  const [hintIndex, setHintIndex] = useState(-1)
  const [showExplanation, setShowExplanation] = useState(false)

  const daftarAwal = useMemo(() => daftarLengkap(kategoriAwal, batasTuntas), [kategoriAwal, batasTuntas])
  const daftarTambahan = useMemo(() => daftarLengkap(kategoriTambahan, batasTuntas), [kategoriTambahan, batasTuntas])

  const showNextHint = () => {
    if (hints && hintIndex < hints.length - 1) setHintIndex((prev) => prev + 1)
  }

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
        {strukSelesai && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

{!peraga && (
      <div data-section="recap" className="space-y-2">
        <div className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Recap: sudah kamu buktikan di C01/C02' : 'Recap: already proven in C01/C02'}
        </div>
        <CabangPerLevel kategori={kategoriAwal} lang={lang} />
        <div className="grid gap-3 sm:grid-cols-2">
          <PohonDiskret kategori={kategoriAwal} daftarSiswa={daftarAwal} lang={lang} />
          <RingkasDaftar kategori={kategoriAwal} terurut={daftarAwal} lang={lang} />
        </div>
      </div>
)}

      {hints && hints.length > 0 && !predBenar && (
        <div className="mt-3">
          {hintIndex >= 0 && (
            <div className="mb-2 space-y-2">
              {hints.slice(0, hintIndex + 1).map((hint, i) => (
                <div
                  key={i}
                  className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200"
                >
                  <strong>{lang === 'id' ? 'Petunjuk' : 'Hint'} {i + 1}:</strong> {hint}
                </div>
              ))}
            </div>
          )}
          {hintIndex < hints.length - 1 && (
            <button
              type="button"
              onClick={showNextHint}
              className="text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {lang === 'id'
                ? `Tampilkan Petunjuk (${hintIndex + 2}/${hints.length})`
                : `Show Hint (${hintIndex + 2}/${hints.length})`}
            </button>
          )}
        </div>
      )}

      {peraga ? (
        <div data-section="pred" className="mt-4">
          <PanggungPeraga
            label={peraga.label}
            pemicu={predPrompt}
            tebakan={<PrediksiPerkalianExercise kategoriBaru={kategoriTambahan} onBenar={() => setPredBenar(true)} lang={lang} />}
            kontrol={
              <div data-section={predBenar ? 'reveal' : 'recap'} className="space-y-2">
                <CabangPerLevel kategori={predBenar ? kategoriTambahan : kategoriAwal} lang={lang} />
                <RingkasDaftar
                  key={predBenar ? 'tambahan' : 'awal'}
                  kategori={predBenar ? kategoriTambahan : kategoriAwal}
                  terurut={predBenar ? daftarTambahan : daftarAwal}
                  lang={lang}
                />
              </div>
            }
            hasil={
              predBenar ? (
                <p
                  data-hasil-tebakan="tepat"
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200"
                >
                  {lang === 'id'
                    ? `Kemeja baru menumbuhkan satu cabang baru, dan cabang itu membawa ${kategoriTambahan[1]?.options.length ?? 0} daun, sama seperti kemeja lain: ${daftarAwal.length} + ${daftarTambahan.length - daftarAwal.length} = ${daftarTambahan.length}, atau langsung ${kategoriTambahan.map((k) => k.options.length).join(' × ')} = ${daftarTambahan.length}.`
                    : `The new shirt grows one new branch, and that branch carries ${kategoriTambahan[1]?.options.length ?? 0} leaves, just like the other shirts: ${daftarAwal.length} + ${daftarTambahan.length - daftarAwal.length} = ${daftarTambahan.length}, or straight away ${kategoriTambahan.map((k) => k.options.length).join(' × ')} = ${daftarTambahan.length}.`}
                </p>
              ) : undefined
            }
          >
            <PohonTumbuh
              kategori={predBenar ? kategoriTambahan : kategoriAwal}
              daftarSiswa={predBenar ? daftarTambahan : daftarAwal}
              gambarSimpul={peraga.gambarSimpul}
              lang={lang}
            />
          </PanggungPeraga>
          {predBenar && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}
        </div>
      ) : (
        <>
      <div data-section="pred" className="mt-4">
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Prediksi' : 'Predict'}
        </div>
        <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{predPrompt}</p>
        <PrediksiPerkalianExercise kategoriBaru={kategoriTambahan} onBenar={() => setPredBenar(true)} lang={lang} />
      </div>

      {predBenar && !peraga && (
        <div data-section="reveal" className="mt-4 space-y-2">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Terbukti' : 'Revealed'}
          </div>
          <CabangPerLevel kategori={kategoriTambahan} lang={lang} />
          <div className="grid gap-3 sm:grid-cols-2">
            <PohonDiskret kategori={kategoriTambahan} daftarSiswa={daftarTambahan} lang={lang} />
            <RingkasDaftar kategori={kategoriTambahan} terurut={daftarTambahan} lang={lang} />
          </div>
        </div>
      )}
        </>
      )}

      {predBenar && (
        <div data-section="struk" className="mt-4">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Susun Langkah' : 'Arrange Steps'}
          </div>
          <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{strukScenario}</p>
          <StrukLangkahExercise
            langkah={strukLangkah}
            seed={strukSeed}
            onSelesai={() => setStrukSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {strukSelesai && explanation && (
        <div className="mt-3">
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
