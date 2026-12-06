import { useEffect, useMemo, useState } from 'react'
import { hitungDenganPengembalian, hitungTanpaPengembalian, type Pengambilan } from '../lib/pengambilan.js'
import { kombinasiKey } from '../lib/kombinasi.js'
import type { Kombinasi } from '../lib/types.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PohonTumbuh } from './PohonTumbuh.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C06 (#78). Audit daya tarik: daftar 16 daun yang beda
 * "dikembalikan" dan "tidak"-nya tidak terasa (skor 1 dari 6). Di sini
 * pelajar MENGAMBIL bola sendiri dari kotak. Tanpa pengembalian, bola
 * yang sudah diambil hilang dari kotak dan tidak bisa diklik lagi; dengan
 * pengembalian, bola kembali dan bisa terambil dua kali. Setiap urutan
 * yang didapat menumbuhkan satu daun di pohon, jadi pohon itu catatan
 * dari tangan pelajar sendiri, bukan gambar jadi. "Isi sisanya" melengkapi
 * pohon untuk dibandingkan dengan tebakan.
 *
 * Hanya untuk dua kali pengambilan (k = 2), seperti peraga C06.
 */
export interface PeragaAmbilBolaProps {
  readonly pengambilan: Pengambilan
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  /** Dipanggil saat semua urutan tanpa pengembalian sudah didapat (#82). */
  readonly onLengkap?: () => void
}

type Mode = 'tanpa' | 'dengan'

function semuaUrutan(n: number, mode: Mode): Kombinasi[] {
  const hasil: Kombinasi[] = []
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (mode === 'dengan' || a !== b) hasil.push([a, b])
  return hasil
}

export function PeragaAmbilBola({ pengambilan, label, pemicu, opsiTebakan, lang = 'id', onLengkap }: PeragaAmbilBolaProps) {
  const n = pengambilan.n
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [mode, setMode] = useState<Mode>('tanpa')
  const [ambil, setAmbil] = useState<number[]>([])
  const [dapat, setDapat] = useState<Record<Mode, Kombinasi[]>>({ tanpa: [], dengan: [] })
  const total = { tanpa: hitungTanpaPengembalian({ n, k: 2 }), dengan: hitungDenganPengembalian({ n, k: 2 }) }
  const terkunci = tebakan === null
  const penuh = ambil.length === 2

  // Setelah dua bola terambil, catat urutannya sebagai daun lalu kosongkan tangan.
  useEffect(() => {
    if (!penuh) return
    const t = setTimeout(() => setAmbil([]), 900)
    return () => clearTimeout(t)
  }, [penuh])

  const klikBola = (b: number) => {
    if (terkunci || penuh) return
    if (mode === 'tanpa' && ambil.includes(b)) return
    const baru = [...ambil, b]
    setAmbil(baru)
    if (baru.length === 2)
      setDapat((d) => (d[mode].some((k) => kombinasiKey(k) === kombinasiKey(baru)) ? d : { ...d, [mode]: [...d[mode], baru] }))
  }

  const gantiMode = (kembali: boolean) => {
    setMode(kembali ? 'dengan' : 'tanpa')
    setAmbil([])
  }

  const isiSisanya = () => setDapat((d) => ({ ...d, [mode]: semuaUrutan(n, mode) }))
  const daun = dapat[mode]
  const lengkapTanpa = dapat.tanpa.length === total.tanpa
  useEffect(() => {
    if (lengkapTanpa && tebakan !== null) onLengkap?.()
  }, [lengkapTanpa, tebakan, onLengkap])
  const bola = useMemo(() => Array.from({ length: n }, (_, i) => i), [n])

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar nyala={mode === 'dengan'} onUbah={gantiMode} nonaktif={terkunci} label={lang === 'id' ? 'Kembalikan bola ke kotak' : 'Put the ball back in the box'} />
      <button
        type="button"
        data-isi-sisanya
        onClick={isiSisanya}
        disabled={terkunci || daun.length === total[mode]}
        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        {lang === 'id' ? 'Isi sisanya' : 'Fill in the rest'}
      </button>
      {terkunci && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru bolanya bisa diambil.' : 'Guess first, then you can draw the balls.'}
        </p>
      )}
    </div>
  )

  const hasil =
    tebakan !== null && lengkapTanpa ? (
      <div
        data-hasil-tebakan={tebakan === total.tanpa ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tebakan === total.tanpa
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tebakan === total.tanpa
            ? lang === 'id'
              ? `Tepat: ${total.tanpa} urutan.`
              : `Spot on: ${total.tanpa} orders.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${total.tanpa} urutan.`
              : `You guessed ${tebakan}; it is ${total.tanpa} orders.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Pengambilan pertama punya ${n} bola untuk dipilih, tapi bola itu tidak kembali, jadi pengambilan kedua hanya punya ${n - 1}: ${n} × ${n - 1} = ${total.tanpa}. Balik saklarnya: kalau bola dikembalikan, urutan seperti 1 → 1 jadi mungkin, dan jumlahnya ${n} × ${n} = ${total.dengan}.`
            : `The first draw has ${n} balls to choose from, but that ball does not come back, so the second draw has only ${n - 1}: ${n} × ${n - 1} = ${total.tanpa}. Flip the switch: if the ball goes back, orders like 1 → 1 become possible, and there are ${n} × ${n} = ${total.dengan}.`}
        </p>
      </div>
    ) : undefined

  return (
    <div data-kembalikan={mode === 'dengan' ? 'ya' : 'tidak'} data-urutan-didapat={daun.length}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Kotak' : 'Box'}</div>
            <div className="flex gap-2 rounded-b-xl border-2 border-t-0 border-slate-400 px-2 pb-2 pt-3 dark:border-slate-500">
              {bola.map((b) => {
                const keluar = mode === 'tanpa' && ambil.includes(b)
                return (
                  <button
                    key={b}
                    type="button"
                    data-bola={b + 1}
                    aria-label={lang === 'id' ? `Ambil bola ${b + 1}` : `Draw ball ${b + 1}`}
                    disabled={terkunci || keluar || penuh}
                    onClick={() => klikBola(b)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-base font-bold text-white shadow transition duration-500 hover:bg-sky-600 disabled:cursor-not-allowed motion-reduce:transition-none ${
                      keluar ? 'scale-50 opacity-0' : terkunci ? 'opacity-50' : ''
                    }`}
                  >
                    {b + 1}
                  </button>
                )
              })}
            </div>
          </div>
          <div aria-hidden="true" className="hidden pb-3 text-xl text-slate-400 sm:block">
            →
          </div>
          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{lang === 'id' ? 'Tanganmu' : 'Your hand'}</div>
            <div className="flex gap-2">
              {[0, 1].map((i) => (
                <div key={i} className="flex h-14 w-14 flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600">
                  {ambil[i] !== undefined ? (
                    <span
                      data-di-tangan={ambil[i] + 1}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-base font-bold text-white shadow transition duration-500 starting:-translate-x-6 starting:opacity-0 motion-reduce:transition-none"
                    >
                      {ambil[i] + 1}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400">{lang === 'id' ? `ke-${i + 1}` : `#${i + 1}`}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {mode === 'tanpa'
            ? lang === 'id'
              ? 'Bola yang diambil keluar dari kotak dan tidak kembali.'
              : 'A drawn ball leaves the box and does not come back.'
            : lang === 'id'
              ? 'Bola yang diambil dicatat, lalu dikembalikan ke kotak.'
              : 'A drawn ball is recorded, then put back in the box.'}
        </p>
        <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <PohonTumbuh
            key={mode}
            kategori={[]}
            daftarSiswa={daun}
            labelSimpul={(a, ujung) => (ujung ? `${(a[0] ?? 0) + 1} → ${(a[1] ?? 0) + 1}` : lang === 'id' ? `Bola ${(a[0] ?? 0) + 1}` : `Ball ${(a[0] ?? 0) + 1}`)}
            tinggiBaris={28}
            xLevel={[4, 30, 62]}
            hitungGaris={false}
            teksKosong={lang === 'id' ? 'Setiap dua bola yang kamu ambil menumbuhkan satu daun di sini.' : 'Every two balls you draw grow one leaf here.'}
            lang={lang}
          />
        </div>
      </PanggungPeraga>
    </div>
  )
}
