import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { checkKelengkapanTuntas } from '../lib/check-kelengkapan.js'
import { deteksiLubang } from '../lib/deteksi-lubang.js'
import { kombinasiKey, urutkanDanDedupeKombinasi } from '../lib/kombinasi.js'
import { isBatasTuntasTerlampaui } from '../lib/types.js'
import type { CheckResult, Kategori, Kombinasi } from '../lib/types.js'
import { DaftarTerurutView } from './DaftarTerurutView.js'
import { PohonDiskret } from './PohonDiskret.js'
import { CocokDaunExercise } from './CocokDaunExercise.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PemilihBergambar } from './PemilihBergambar.js'
import { PohonTumbuh } from './PohonTumbuh.js'
import { TebakAngka } from './TebakAngka.js'
import { banyakGaris, tataPohon } from '../lib/tata-pohon.js'
import { SesudahPeraga } from './SesudahPeraga.js'

/**
 * Komponen utama kom.C02 -- "panel kedua berisi daftar C01 yang terisi
 * bersamaan, dua representasi objek yang sama, tersinkron": pohon (tumbuh
 * selangkah demi selangkah) dan daftar (dipakai ulang dari C01, lewat
 * DaftarTerurutView) berbagi SATU state daftarSiswa, jadi keduanya selalu
 * konsisten satu sama lain tanpa sinkronisasi eksplisit.
 *
 * State sengaja TIDAK dibagi dengan DaftarKombinasiExercise.tsx (C01) --
 * lihat keputusan arsitektur di plan: C02 punya tahap lanjutan (COCOK) yang
 * C01 tidak punya, memaksakan hook bersama artifisial.
 */
export interface PohonPemilihanExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly kategori: readonly Kategori[]
  readonly batasTuntas?: number
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#78): pelajar menebak dulu berapa garis cabang pohon
   * lengkapnya, lalu menumbuhkan pohon bergambar (PohonTumbuh) dari
   * lemari yang sama dengan C01. Tebakan ini sengaja soal GARIS, bukan
   * daun: jawabannya (2 + 6 = 8) berbeda dari banyak hasil (6), dan
   * perbedaan itulah miskonsepsi #2 lesson ini. Tanpa prop ini tampilan
   * lama (pohon teks + daftar) tetap dipakai.
   */
  readonly peraga?: {
    readonly label: string
    readonly pemicu: string
    readonly opsiTebakan: readonly number[]
    readonly gambarOpsi: (kategori: number, opsi: number) => ReactNode
    readonly gambarPilihan: (k: Kombinasi) => ReactNode
    readonly gambarSimpul: (awalan: Kombinasi) => ReactNode
  }
  /** Prosa "yang barusan terjadi" (#82), tampil setelah peraga selesai. */
  readonly sesudahPeraga?: readonly string[]
}

const REASON_LABEL: Record<NonNullable<CheckResult['reason']>, { id: string; en: string }> = {
  incomplete: { id: 'Belum lengkap', en: 'Not complete yet' },
  'has-duplicates': { id: 'Ada entri berlebih', en: 'Has extra entries' },
}

export function PohonPemilihanExercise({
  id,
  title,
  description,
  kategori,
  batasTuntas,
  hints,
  explanation,
  lang = 'id',
  peraga,
  sesudahPeraga,
}: PohonPemilihanExerciseProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const terkunci = peraga !== undefined && tebakan === null
  const [pilihanAktif, setPilihanAktif] = useState<number[]>(() => kategori.map(() => 0))
  const [daftarSiswa, setDaftarSiswa] = useState<Kombinasi[]>([])
  const [attempts, setAttempts] = useState(0)
  const [hasilPeriksa, setHasilPeriksa] = useState<CheckResult | null>(null)
  const [hintIndex, setHintIndex] = useState(-1)
  const [showExplanation, setShowExplanation] = useState(false)
  const [cocokSelesai, setCocokSelesai] = useState(false)

  const terurut = useMemo(() => urutkanDanDedupeKombinasi(daftarSiswa), [daftarSiswa])

  const lubang = useMemo(() => {
    const r = deteksiLubang(kategori, terurut, batasTuntas)
    return isBatasTuntasTerlampaui(r) ? [] : r
  }, [kategori, terurut, batasTuntas])

  const status: 'idle' | 'correct' | 'incorrect' =
    hasilPeriksa === null ? 'idle' : hasilPeriksa.correct ? 'correct' : 'incorrect'

  const tambahKeDaftar = useCallback(() => {
    const key = kombinasiKey(pilihanAktif)
    setDaftarSiswa((prev) => (prev.some((k) => kombinasiKey(k) === key) ? prev : [...prev, pilihanAktif]))
  }, [pilihanAktif])

  const handleCheck = useCallback(() => {
    const r = checkKelengkapanTuntas(kategori, daftarSiswa, batasTuntas)
    if (!isBatasTuntasTerlampaui(r)) {
      setHasilPeriksa(r)
      setAttempts((prev) => prev + 1)
    }
  }, [kategori, daftarSiswa, batasTuntas])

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
        {status === 'correct' && (
          <span
            role="status"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
          >
            {lang === 'id' ? 'Lengkap' : 'Complete'}
          </span>
        )}
      </div>

      {peraga ? (
        <PanggungPeraga
          label={peraga.label}
          pemicu={peraga.pemicu}
          tebakan={<TebakAngka opsi={peraga.opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
          hasil={status === 'correct' && tebakan !== null ? <HasilTebakanGaris tebakan={tebakan} daftar={daftarSiswa} banyakLevel={kategori.length} lang={lang} /> : undefined}
        >
          <PemilihBergambar
            kategori={kategori}
            pilihan={pilihanAktif}
            onPilih={setPilihanAktif}
            onTambah={tambahKeDaftar}
            terkunci={terkunci}
            gambarOpsi={peraga.gambarOpsi}
            gambarPilihan={peraga.gambarPilihan}
            lang={lang}
          />
          <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
            <PohonTumbuh kategori={kategori} daftarSiswa={daftarSiswa} gambarSimpul={peraga.gambarSimpul} lang={lang} />
          </div>
          <div className="mt-3">
            <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {lang === 'id' ? 'Daftar' : 'List'}
            </div>
            <DaftarTerurutView kategori={kategori} terurut={terurut} lubang={lubang} lang={lang} />
          </div>
        </PanggungPeraga>
      ) : (
        <>
      <div className="flex flex-wrap gap-4">
        {kategori.map((kat, ki) => (
          <div key={kat.label}>
            <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {kat.label}
            </div>
            <div role="group" aria-label={kat.label} className="flex flex-wrap gap-1">
              {kat.options.map((opt, oi) => {
                const aktif = pilihanAktif[ki] === oi
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={aktif}
                    onClick={() =>
                      setPilihanAktif((prev) => {
                        const next = [...prev]
                        next[ki] = oi
                        return next
                      })
                    }
                    className={
                      aktif
                        ? 'rounded border border-blue-600 bg-blue-600 px-2.5 py-1 text-sm font-medium text-white'
                        : 'rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <button
          type="button"
          onClick={tambahKeDaftar}
          className="inline-flex items-center justify-center rounded-lg bg-slate-700 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-500"
        >
          {lang === 'id' ? 'Tambah ke Daftar' : 'Add to List'}
        </button>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Pohon' : 'Tree'}
          </div>
          <PohonDiskret kategori={kategori} daftarSiswa={daftarSiswa} lang={lang} />
        </div>
        <div>
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Daftar' : 'List'}
          </div>
          <DaftarTerurutView kategori={kategori} terurut={terurut} lubang={lubang} lang={lang} />
        </div>
      </div>
        </>
      )}

      {status === 'correct' && sesudahPeraga && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}

      <div className="mt-3">
        <button
          type="button"
          onClick={handleCheck}
          disabled={terkunci}
          className="inline-flex disabled:cursor-not-allowed disabled:opacity-50 items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          {lang === 'id' ? 'Aku Yakin Sudah Lengkap!' : "I'm Sure It's Complete!"}
        </button>
      </div>

      {hints && hints.length > 0 && status !== 'correct' && (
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

      {hasilPeriksa !== null && (
        <div
          role={hasilPeriksa.correct ? 'status' : 'alert'}
          className={
            hasilPeriksa.correct
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {hasilPeriksa.correct ? (
            <>{lang === 'id' ? 'Benar, daftarmu lengkap.' : 'Correct, your list is complete.'}</>
          ) : (
            <>
              <strong>{hasilPeriksa.reason ? REASON_LABEL[hasilPeriksa.reason][lang] : ''}.</strong>{' '}
              {lang === 'id'
                ? `${hasilPeriksa.missingCount} hilang, ${hasilPeriksa.duplicateCount} berlebih (dari ${hasilPeriksa.totalExpected} total).`
                : `${hasilPeriksa.missingCount} missing, ${hasilPeriksa.duplicateCount} extra (of ${hasilPeriksa.totalExpected} total).`}
            </>
          )}
          {' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}

      {status === 'correct' && (
        <div className="mt-3">
          <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Cocokkan' : 'Match'}
          </div>
          <CocokDaunExercise
            kategori={kategori}
            daftarSiswa={daftarSiswa}
            onSelesai={() => setCocokSelesai(true)}
            lang={lang}
          />
        </div>
      )}

      {status === 'correct' && cocokSelesai && explanation && (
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

function HasilTebakanGaris({ tebakan, daftar, banyakLevel, lang }: { tebakan: number; daftar: readonly Kombinasi[]; banyakLevel: number; lang: 'id' | 'en' }) {
  const simpul = tataPohon(daftar, banyakLevel)
  const garis = banyakGaris(simpul)
  const daun = simpul.filter((s) => s.daun).length
  const cabangAtas = simpul.filter((s) => s.level === 1).length
  const tepat = tebakan === garis
  return (
    <div
      data-hasil-tebakan={tepat ? 'tepat' : 'meleset'}
      className={`rounded-lg border px-3 py-2 text-sm ${
        tepat
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
          : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
      }`}
    >
      <p className="font-semibold">
        {tepat
          ? lang === 'id'
            ? `Tepat: ${garis} garis.`
            : `Spot on: ${garis} lines.`
          : lang === 'id'
            ? `Tebakanmu ${tebakan}, ternyata ${garis} garis.`
            : `You guessed ${tebakan}; it is ${garis} lines.`}
      </p>
      <p className="mt-1">
        {lang === 'id'
          ? `${cabangAtas} garis untuk memilih kemeja, ditambah ${daun} garis untuk memilih celana. Tapi hasilnya tetap ${daun} pasang: yang dihitung adalah daun di ujung, bukan garis di sepanjang jalan.`
          : `${cabangAtas} lines for choosing a shirt, plus ${daun} lines for choosing trousers. Yet there are still ${daun} outfits: what counts is the leaves at the ends, not the lines along the way.`}
      </p>
    </div>
  )
}
