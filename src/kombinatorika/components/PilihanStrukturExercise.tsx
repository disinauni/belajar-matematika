import { useMemo, useState } from 'react'
import { bangunPohonBerkasus, bangunPohonBerurutan, periksaStrukPercabangan } from '../lib/percabangan.js'
import type { SituasiPercabangan } from '../lib/percabangan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PohonStatis } from './PohonStatis.js'
import { PohonTumbuh } from './PohonTumbuh.js'
import { TebakAngka } from './TebakAngka.js'
import type { Kombinasi } from '../lib/types.js'

/**
 * Instrumen STRUK kom.C05: menilai STRUKTUR, bukan bilangan. Kedua pohon
 * (berurutan & berkasus) ditampilkan BERSAMAAN dari awal, tidak digerbang
 * -- "yang benar bukan yang angkanya lebih besar" hanya bermakna kalau
 * siswa sudah melihat kedua angka. Pilihan struktural 2-opsi (bukan UI
 * konstruksi pohon dari nol) -- "murah", sama presedan STRUK C03 (susun
 * urutan) / C04 (sortir bin) yang juga bukan drag-and-drop bebas.
 */
export interface PilihanStrukturExerciseProps {
  readonly situasi: SituasiPercabangan
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
  /**
   * Panggung peraga (#78). Audit daya tarik: C05 skor 0, dua pohon teks
   * berdampingan setinggi 832 px dan kontrol pertama 3,6 layar di bawah.
   * Dalam mode ini pelajar menebak banyak pesanan dulu, lalu membuka SATU
   * tafsiran pada satu waktu sebagai pohon yang tumbuh, dan membaca
   * daunnya sebagai pesanan sungguhan sebelum memilih.
   */
  readonly peraga?: { readonly label: string; readonly opsiTebakan: readonly number[] }
}

type Tafsiran = 'berurutan' | 'berkasus'

export function PilihanStrukturExercise({ situasi, onBenar, lang = 'id', peraga }: PilihanStrukturExerciseProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dilihat, setDilihat] = useState<Tafsiran | null>(null)
  const pohonBerurutan = useMemo(() => bangunPohonBerurutan(situasi), [situasi])
  const pohonBerkasus = useMemo(() => bangunPohonBerkasus(situasi), [situasi])

  const [pilihan, setPilihan] = useState<'berurutan' | 'berkasus' | null>(null)
  const [benar, setBenar] = useState(false)
  const [attempts, setAttempts] = useState(0)

  const periksa = () => {
    if (pilihan === null) return
    setAttempts((prev) => prev + 1)
    if (periksaStrukPercabangan(pilihan, situasi)) {
      setBenar(true)
      onBenar?.()
    }
  }

  const [opsiA, opsiB] = situasi.opsiPerKasus
  const daunBerurutan: Kombinasi[] = opsiA.flatMap((_, a) => opsiB.map((__, b) => [a, b]))
  const daunBerkasus: Kombinasi[] = situasi.opsiPerKasus.flatMap((opsi, k) => opsi.map((_, i) => [k, i]))
  const labelPesanan = (t: Tafsiran, a: Kombinasi, daun: boolean): string => {
    const [x = 0, y = 0] = a
    if (t === 'berurutan') return daun ? `${opsiA[x]} + ${opsiB[y]}` : (opsiA[x] ?? '')
    return daun ? (situasi.opsiPerKasus[x]?.[y] ?? '') : (situasi.labelKasus[x] ?? '')
  }

  const pilihBlok = (
    <>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(['berurutan', 'berkasus'] as const).map((opsi) => (
          <button
            key={opsi}
            type="button"
            data-pilihan-struk={opsi}
            disabled={benar}
            onClick={() => setPilihan(opsi)}
            className={
              opsi === pilihan
                ? 'rounded border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white'
                : 'rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }
          >
            {opsi === 'berurutan' ? (lang === 'id' ? 'Berurutan' : 'Sequential') : lang === 'id' ? 'Berkasus' : 'Case-based'}
          </button>
        ))}
        {!benar && (
          <button
            type="button"
            onClick={periksa}
            disabled={pilihan === null}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            {lang === 'id' ? 'Periksa' : 'Check'}
          </button>
        )}
      </div>

      {attempts > 0 && (
        <div
          role={benar ? 'status' : 'alert'}
          className={
            benar
              ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
              : 'mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'
          }
        >
          {benar
            ? lang === 'id'
              ? 'Tepat.'
              : 'Correct.'
            : lang === 'id'
              ? 'Belum tepat, coba lagi.'
              : 'Not quite, try again.'}{' '}
          {`(${attempts} ${lang === 'id' ? 'percobaan' : attempts === 1 ? 'attempt' : 'attempts'})`}
        </div>
      )}
    </>
  )

  return (
    <div data-struk-status={benar ? 'benar' : 'belum'}>
{!peraga && (
      <div className="grid gap-3 sm:grid-cols-2">
        <PohonStatis
          pohon={pohonBerurutan}
          judul={lang === 'id' ? 'Tafsiran Berurutan (kali)' : 'Sequential Reading (multiply)'}
          testId="berurutan"
          lang={lang}
        />
        <PohonStatis
          pohon={pohonBerkasus}
          judul={lang === 'id' ? 'Tafsiran Berkasus (tambah)' : 'Case-based Reading (add)'}
          testId="berkasus"
          lang={lang}
        />
      </div>
)}

      {peraga ? (
        <PanggungPeraga
          label={peraga.label}
          pemicu={situasi.teks}
          tebakan={<TebakAngka opsi={peraga.opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
          kontrol={
            tebakan !== null && (
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {lang === 'id' ? 'Tafsiran mana yang cocok dengan kafe ini?' : 'Which reading fits this café?'}
                </p>
                {pilihBlok}
              </div>
            )
          }
          hasil={benar && tebakan !== null ? <HasilPesanan tebakan={tebakan} situasi={situasi} lang={lang} /> : undefined}
        >
          <div role="group" aria-label={lang === 'id' ? 'Tafsiran' : 'Reading'} className="flex flex-wrap gap-2">
            {(['berurutan', 'berkasus'] as const).map((t) => (
              <button
                key={t}
                type="button"
                data-tafsiran={t}
                aria-pressed={dilihat === t}
                disabled={tebakan === null}
                onClick={() => setDilihat(t)}
                className={`rounded-full border-2 px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  dilihat === t
                    ? 'border-indigo-500 bg-indigo-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {t === 'berurutan' ? (lang === 'id' ? 'Tafsiran berurutan (kali)' : 'Sequential reading (multiply)') : lang === 'id' ? 'Tafsiran berkasus (tambah)' : 'Case-based reading (add)'}
              </button>
            ))}
          </div>
          <div className="mt-3">
            {dilihat === null ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {tebakan === null
                  ? lang === 'id'
                    ? 'Tebak dulu, lalu buka tafsiran satu per satu dan baca daunnya: apakah itu pesanan yang bisa sungguh terjadi?'
                    : 'Guess first, then open the readings one at a time and read their leaves: is that an order that could really happen?'
                  : lang === 'id'
                    ? 'Buka salah satu tafsiran di atas.'
                    : 'Open one of the readings above.'}
              </p>
            ) : (
              <PohonTumbuh
                key={dilihat}
                kategori={[]}
                daftarSiswa={dilihat === 'berurutan' ? daunBerurutan : daunBerkasus}
                labelSimpul={(a, daun) => labelPesanan(dilihat, a, daun)}
                tinggiBaris={32}
                xLevel={[4, 26, 54]}
                hitungGaris={false}
                lang={lang}
              />
            )}
          </div>
        </PanggungPeraga>
      ) : (
        pilihBlok
      )}
    </div>
  )
}

/** Pesannya mengandaikan tafsiran berkasus yang benar, seperti situasi kafe C05. */
function HasilPesanan({ tebakan, situasi, lang }: { tebakan: number; situasi: SituasiPercabangan; lang: 'id' | 'en' }) {
  const [opsiA, opsiB] = situasi.opsiPerKasus
  const nA = opsiA.length
  const nB = opsiB.length
  const benar = situasi.benar === 'berkasus' ? nA + nB : nA * nB
  const tepat = tebakan === benar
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
        {tepat ? (lang === 'id' ? `Tepat: ${benar} pesanan.` : `Spot on: ${benar} orders.`) : lang === 'id' ? `Tebakanmu ${tebakan}, ternyata ${benar} pesanan.` : `You guessed ${tebakan}; it is ${benar} orders.`}
      </p>
      <p className="mt-1">
        {lang === 'id'
          ? `Pohon berurutan punya ${nA * nB} daun, tapi setiap daunnya seperti "${opsiA[0]} + ${opsiB[0]}": satu pesanan dari dua paket sekaligus, padahal pelanggan hanya memilih satu paket. Angka yang lebih besar tidak membuatnya benar.`
          : `The sequential tree has ${nA * nB} leaves, but every leaf looks like "${opsiA[0]} + ${opsiB[0]}": one order from two packages at once, while a customer picks only one package. The bigger number does not make it right.`}
      </p>
    </div>
  )
}
