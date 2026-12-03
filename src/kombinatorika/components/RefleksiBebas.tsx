import { useState } from 'react'

/**
 * Instrumen BEBAS kom.C05: textarea TANPA penilaian benar/salah otomatis
 * atas isi -- mengikuti persis status_validasi:sah_dengan_utang korpus
 * riset sendiri (pola dipakai 9/40 node, bukan kekurangan unik di sini).
 * Pertanyaan "mengapa berurutan/berkasus" cuma bisa diverifikasi manusia.
 * ambangKarakter murni ANTI-KOSONG, BUKAN ambang grading -- dan notis
 * "tidak dinilai otomatis" ditampilkan eksplisit ke siswa supaya
 * kejujuran ini terlihat, bukan cuma di komentar kode/README.
 */
export interface RefleksiBebasProps {
  readonly prompt: string
  readonly onSelesai?: () => void
  readonly ambangKarakter?: number
  readonly lang?: 'id' | 'en'
}

export function RefleksiBebas({ prompt, onSelesai, ambangKarakter = 15, lang = 'id' }: RefleksiBebasProps) {
  const [teks, setTeks] = useState('')
  const [selesai, setSelesai] = useState(false)

  const cukupPanjang = teks.trim().length >= ambangKarakter

  const submit = () => {
    if (!cukupPanjang) return
    setSelesai(true)
    onSelesai?.()
  }

  return (
    <div data-bebas-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">{prompt}</p>
      <textarea
        data-bebas-input
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        disabled={selesai}
        rows={3}
        className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm text-slate-800 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
      />
      {!selesai && (
        <button
          type="button"
          onClick={submit}
          disabled={!cukupPanjang}
          className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {lang === 'id' ? 'Kirim' : 'Submit'}
        </button>
      )}
      {selesai && (
        <div
          role="status"
          className="mt-3 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400"
        >
          {lang === 'id' ? 'Tersimpan — tidak dinilai otomatis.' : 'Saved — not automatically graded.'}
        </div>
      )}
    </div>
  )
}
