import { useState } from 'react'
import { faktorial, pangkas } from '../lib/ruang-cari.js'

/**
 * Instrumen PRED kom.C32 -- korpus: "kalau ukurannya saya naikkan dari
 * 8 ke 10, langkahnya jadi berapa kali lipat?". Tebakan dikunci, lalu
 * mesin menjalankan kedua strategi di n = dari dan n = ke dan
 * menampilkan rasionya. Tidak dinilai benar/salah (PRED); umpan balik
 * menamai pola pikir di balik tebakan yang jauh.
 */
export function PrediksiLipatExercise({ dari, ke, onSelesai, lang = 'id' }: { dari: number; ke: number; onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [tebak, setTebak] = useState('')
  const [kunci, setKunci] = useState<number | null>(null)
  const [hasil, setHasil] = useState<{ semua: number; pangkas: number } | null>(null)
  const kirim = () => {
    const t = Number.parseFloat(tebak.replace(',', '.'))
    if (!Number.isFinite(t) || t <= 0) return
    setKunci(t)
    setHasil({ semua: faktorial(ke) / faktorial(dari), pangkas: pangkas(ke).diperiksa / pangkas(dari).diperiksa })
    onSelesai?.()
  }
  const linear = ke / dari
  return (
    <div data-pred-lipat-status={hasil ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Kalau banyak kegiatan dinaikkan dari ${dari} ke ${ke}, strategi "periksa semua" jadi memeriksa berapa KALI LIPAT lebih banyak? Tebak dulu — jawabanmu dikunci sebelum mesin menjalankannya.`
          : `If the number of tasks goes up from ${dari} to ${ke}, how many TIMES more does the "check everything" strategy have to check? Guess first — your answer is locked before the machine runs.`}
      </p>
      <div className="flex items-center gap-2 text-sm">
        <input
          type="text"
          inputMode="decimal"
          value={tebak}
          disabled={kunci !== null}
          onChange={(e) => setTebak(e.target.value)}
          aria-label={lang === 'id' ? 'tebakan kali lipat' : 'how many times, guessed'}
          className="w-24 rounded border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800"
        />
        <span className="text-slate-600 dark:text-slate-300">× {lang === 'id' ? 'lipat' : 'as many'}</span>
        <button type="button" disabled={kunci !== null || tebak === ''} onClick={kirim} className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
          {lang === 'id' ? 'Kunci & jalankan' : 'Lock & run'}
        </button>
      </div>
      {hasil && kunci !== null && (
        <div className="mt-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200" data-lipat-semua={hasil.semua} data-tebak-lipat={kunci}>
          {lang === 'id' ? (
            <>
              Periksa semua: {dari}! → {ke}! = <b>{hasil.semua}×</b> lipat ({ke} × {ke - 1}). Pangkas: sekitar <b>{Math.round(hasil.pangkas)}×</b>. Tebakanmu {kunci.toLocaleString('id-ID')}×.{' '}
              {kunci <= linear * 1.5
                ? `Tebakan di sekitar ${linear.toLocaleString('id-ID')}× adalah cara pikir LINEAR (${ke}/${dari}) — benar untuk banyak barang, salah untuk banyak susunan: tiap kegiatan baru dikalikan, bukan ditambahkan.`
                : kunci >= hasil.semua / 3 && kunci <= hasil.semua * 3
                  ? 'Ordenya tepat.'
                  : 'Catat ke arah mana tebakanmu meleset.'}
            </>
          ) : (
            <>
              Check everything: {dari}! → {ke}! = <b>{hasil.semua}×</b> as many ({ke} × {ke - 1}). Prune: about <b>{Math.round(hasil.pangkas)}×</b>. Your guess: {kunci.toLocaleString('en-US')}×.{' '}
              {kunci <= linear * 1.5
                ? `A guess around ${linear.toLocaleString('en-US')}× is LINEAR thinking (${ke}/${dari}) — right for a number of items, wrong for a number of arrangements: each new task multiplies, it does not add.`
                : kunci >= hasil.semua / 3 && kunci <= hasil.semua * 3
                  ? 'The order is right.'
                  : 'Note in which direction your guess missed.'}
            </>
          )}
        </div>
      )}
    </div>
  )
}
