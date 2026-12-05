import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { checkKelengkapanTuntas } from '../lib/check-kelengkapan.js'
import { deteksiLubang } from '../lib/deteksi-lubang.js'
import { kombinasiKey, urutkanDanDedupeKombinasi } from '../lib/kombinasi.js'
import { isBatasTuntasTerlampaui } from '../lib/types.js'
import type { CheckResult, Kategori, Kombinasi } from '../lib/types.js'
import { DaftarTerurutView } from './DaftarTerurutView.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { SesudahPeraga } from './SesudahPeraga.js'
import { PemilihBergambar } from './PemilihBergambar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Komponen UI untuk instrumen DRAG (cakupan: tuntas) -- "peraga daftar
 * diskret" di korpus riset (node kom.C01). Strukturnya sengaja mirip
 * NumericUnitExercise.tsx / ExpressionExercise.tsx di dua prototipe sibling
 * (state lokal, attempts counter, hint & penjelasan) supaya konsisten lintas
 * repo, tapi interaksinya beda total: bukan mengetik jawaban, melainkan
 * MENYUSUN daftar lewat pemilihan kategori, dengan feedback lubang hidup
 * selama menyusun (bukan cuma di akhir).
 *
 * Keputusan pedagogis: hasil "Aku Yakin Sudah Lengkap!" HANYA melaporkan
 * jumlah yang hilang/duplikat, TIDAK isi persisnya -- node ini secara
 * eksplisit tentang verifikasi mandiri ("jawaban dan pembenarannya adalah
 * benda yang sama"), membocorkan isi mematikan nilai intinya. Penanda lubang
 * (posisi + jumlah, bukan isi) sudah jadi scaffold kuat selama menyusun.
 */

export interface DaftarKombinasiExerciseProps {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly kategori: readonly Kategori[]
  readonly batasTuntas?: number
  readonly hints?: readonly string[]
  readonly explanation?: string
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#78, pola pilot C09): pelajar menebak dulu ada berapa
   * pasangan, baru lemarinya terbuka. Opsi tampil sebagai gambar, daftar
   * sebagai kartu bergambar. Tanpa prop ini tampilannya sama seperti dulu.
   */
  readonly peraga?: {
    readonly label: string
    readonly pemicu: string
    readonly opsiTebakan: readonly number[]
    readonly gambarOpsi: (kategori: number, opsi: number) => ReactNode
    readonly gambarEntri: (k: Kombinasi) => ReactNode
    readonly gambarPilihan: (k: Kombinasi) => ReactNode
  }
  /** Prosa "yang barusan terjadi" (#80), tampil setelah daftar lengkap. */
  readonly sesudahPeraga?: readonly string[]
}

const REASON_LABEL: Record<NonNullable<CheckResult['reason']>, { id: string; en: string }> = {
  incomplete: { id: 'Belum lengkap', en: 'Not complete yet' },
  'has-duplicates': { id: 'Ada entri berlebih', en: 'Has extra entries' },
}

export function DaftarKombinasiExercise({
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
}: DaftarKombinasiExerciseProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const terkunci = peraga !== undefined && tebakan === null
  const [pilihanAktif, setPilihanAktif] = useState<number[]>(() => kategori.map(() => 0))
  const [daftarSiswa, setDaftarSiswa] = useState<Kombinasi[]>([])
  const [attempts, setAttempts] = useState(0)
  const [hasilPeriksa, setHasilPeriksa] = useState<CheckResult | null>(null)
  const [hintIndex, setHintIndex] = useState(-1)
  const [showExplanation, setShowExplanation] = useState(false)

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
          hasil={
            status === 'correct' && tebakan !== null ? (
              <div
                data-hasil-tebakan={tebakan === terurut.length ? 'tepat' : 'meleset'}
                className={`rounded-lg border px-3 py-2 text-sm ${
                  tebakan === terurut.length
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
                    : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
                }`}
              >
                {tebakan === terurut.length
                  ? lang === 'id'
                    ? `Tebakanmu ${tebakan}, dan daftarmu yang lengkap memang berisi ${terurut.length} pasang. Bedanya, sekarang kamu bisa menunjuk satu per satu.`
                    : `You guessed ${tebakan}, and your complete list does hold ${terurut.length} outfits. The difference: now you can point to each one.`
                  : lang === 'id'
                    ? `Tebakanmu ${tebakan}, tapi daftarmu yang lengkap berisi ${terurut.length} pasang, dan setiap pasangnya ada di depanmu.`
                    : `You guessed ${tebakan}, but your complete list holds ${terurut.length} outfits, and every one of them is right in front of you.`}
              </div>
            ) : undefined
          }
        >
          <div className="space-y-2">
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
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <DaftarTerurutView kategori={kategori} terurut={terurut} lubang={lubang} lang={lang} gambar={peraga.gambarEntri} />
            </div>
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
  
        <div className="mt-3">
          <DaftarTerurutView kategori={kategori} terurut={terurut} lubang={lubang} lang={lang} />
        </div>
        </>
      )}

      {sesudahPeraga && status === 'correct' && <SesudahPeraga paragraf={sesudahPeraga} lang={lang} />}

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

      {status === 'correct' && explanation && (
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
