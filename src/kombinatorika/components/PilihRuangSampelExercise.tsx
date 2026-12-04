import { useState } from 'react'
import { periksaRuangSampel } from '../lib/ruang-sampel.js'
import type { Alasan, Ruang, StatusRuang } from '../lib/ruang-sampel.js'

/**
 * Instrumen STRUK kom.C33 -- korpus: "menyatakan ruang sampel yang
 * dipilih BESERTA alasan keberpeluang-samaannya". Dua pilihan yang
 * diperiksa sebagai satu pernyataan; ruang yang benar dengan alasan yang
 * salah tidak diterima.
 */
const RUANG: readonly { id: Ruang; teks: string; en: string }[] = [
  { id: 'jumlah11', teks: '11 jumlah: 2, 3, …, 12', en: '11 sums: 2, 3, …, 12' },
  { id: 'takberurut21', teks: '21 pasangan tak berurut, mis. {1, 2} sama dengan {2, 1}', en: '21 unordered pairs, e.g. {1, 2} is the same as {2, 1}' },
  { id: 'pasangan36', teks: '36 pasangan berurut (dadu pertama, dadu kedua)', en: '36 ordered pairs (first die, second die)' },
]
const ALASAN: readonly { id: Alasan; teks: string; en: string }[] = [
  { id: 'satu-hasil', teks: 'setiap anggotanya adalah satu hasil yang benar-benar bisa terjadi', en: 'each of its members is an outcome that can really happen' },
  { id: 'tampak-sama', teks: 'kedua dadu kembar, jadi urutan keduanya tak bisa dibedakan', en: 'the two dice are twins, so their order cannot be told apart' },
  { id: 'adil-bebas', teks: 'tiap dadu adil, dan kedua dadu tidak saling memengaruhi', en: 'each die is fair, and the two dice do not affect each other' },
]
const PESAN: Record<Exclude<StatusRuang, 'benar'>, string> = {
  'ruang-tak-sama': 'Sebelas jumlah memang semua hasil yang mungkin — tapi lihat peraga: jumlah 7 muncul jauh lebih sering dari jumlah 2. Menjadi hasil yang sah tidak sama dengan berpeluang sama.',
  'ruang-tampak': 'Dadu tidak tahu bahwa ia tampak sama dengan temannya. Kalau satu dicat merah, peluangnya tidak berubah — jadi {1, 2} sebenarnya dua kejadian: (1, 2) dan (2, 1). Ini keputusan C09: identitas ditentukan oleh benda, bukan oleh mata kita.',
  'alasan-salah': 'Ruangnya tepat, tapi alasannya juga berlaku untuk 11 jumlah — dan 11 jumlah TIDAK berpeluang sama. Alasan yang benar harus menjelaskan dari mana kesamaannya datang.',
}

const PESAN_EN: Record<Exclude<StatusRuang, 'benar'>, string> = {
  'ruang-tak-sama': 'The eleven sums are indeed all the possible outcomes, but look at the model: a sum of 7 turns up far more often than a sum of 2. Being a valid outcome is not the same as being equally likely.',
  'ruang-tampak': 'A die does not know that it looks like its partner. If one were painted red, the chances would not change, so {1, 2} is really two outcomes: (1, 2) and (2, 1). This is the C09 decision: identity is decided by the objects, not by our eyes.',
  'alasan-salah': 'The space is right, but that reason holds for the 11 sums as well, and the 11 sums are NOT equally likely. The right reason has to explain where the equal chances come from.',
}

export function PilihRuangSampelExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [ruang, setRuang] = useState<Ruang | null>(null)
  const [alasan, setAlasan] = useState<Alasan | null>(null)
  const [status, setStatus] = useState<StatusRuang | null>(null)
  const benar = status === 'benar'
  const pil = (aktif: boolean) =>
    `block w-full rounded border px-2 py-1 text-left text-sm ${aktif ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'}`
  return (
    <div data-struk-ruang-status={benar ? 'selesai' : 'belum'} data-struk-ruang-hasil={status ?? ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Dua dadu putih yang identik dilempar. Lengkapi pernyataan: "Ruang sampel yang berpeluang sama untuk percobaan ini adalah ___, karena ___."' : 'Two identical white dice are rolled. Complete the statement: "The equally likely sample space for this experiment is ___, because ___."'}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">{lang === 'id' ? 'Ruang sampel' : 'Sample space'}</div>
          {RUANG.map((r) => (
            <button key={r.id} type="button" data-pilih-ruang={r.id} disabled={benar} className={pil(ruang === r.id)} onClick={() => { setRuang(r.id); setStatus(null) }}>
              {lang === 'id' ? r.teks : r.en}
            </button>
          ))}
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">{lang === 'id' ? 'Alasan berpeluang sama' : 'Why it is equally likely'}</div>
          {ALASAN.map((a) => (
            <button key={a.id} type="button" data-pilih-alasan={a.id} disabled={benar} className={pil(alasan === a.id)} onClick={() => { setAlasan(a.id); setStatus(null) }}>
              {lang === 'id' ? a.teks : a.en}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={benar || !ruang || !alasan}
        onClick={() => {
          if (!ruang || !alasan) return
          const s = periksaRuangSampel(ruang, alasan)
          setStatus(s)
          if (s === 'benar') onSelesai?.()
        }}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {lang === 'id' ? 'Periksa' : 'Check'}
      </button>
      {status && status !== 'benar' && (
        <div role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {(lang === 'id' ? PESAN : PESAN_EN)[status]}
        </div>
      )}
      {benar && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Tepat. Keberpeluang-samaan tidak diberikan soal: ia diturunkan dari sifat dadu, lalu dipakai untuk memilih ruang yang tepat.' : 'Right. Equal chances are not handed to you by the problem: they are derived from how the dice behave, and then used to choose the right space.'}
        </div>
      )}
    </div>
  )
}
