import { useState } from 'react'
import { AMBANG_COCOK, periksaPrediksiDist, simulasiBinomial } from '../lib/sebaran-binomial.js'
import type { StatusPrediksiDist } from '../lib/sebaran-binomial.js'

/**
 * Instrumen PRED-DIST kom.C36 (dibangun baru; keputusan 2026-12-02) --
 * korpus: "siswa memprediksi bentuk sebarannya, mesin menjalankan
 * ratusan replikasi dan membandingkan agregatnya (bukan satu percobaan)".
 * Siswa mengatur tinggi batang relatif (0..10); yang dinilai BENTUK
 * (jarak variasi total setelah dinormalkan), bukan angka. Mesin hanya
 * pernah menampilkan agregat `replikasi` kali (V10).
 */
const PESAN: Record<Exclude<StatusPrediksiDist, 'cocok'>, string> = {
  kosong: 'Atur dulu tinggi batang prediksimu.',
  datar: 'Prediksimu hampir rata: setiap banyak masuk dianggap sama mungkin. Padahal "3 masuk" bisa terjadi lewat jauh lebih banyak urutan daripada "0 masuk" — berapa banyak? (Buka batangnya di peraga.)',
  'puncak-bergeser': 'Puncak prediksimu ada di tempat yang jauh dari puncak agregat. Banyak masuk mana yang dicapai paling banyak urutan?',
  'bentuk-meleset': 'Puncaknya kira-kira di tempat yang tepat, tapi bentuknya meleset — terlalu runcing atau terlalu lebar. Bandingkan tepi-tepinya.',
}

const PESAN_EN: Record<Exclude<StatusPrediksiDist, 'cocok'>, string> = {
  kosong: 'Set the heights of your predicted bars first.',
  datar: 'Your prediction is almost flat: every number of hits is treated as equally likely. But "3 hits" can happen through far more sequences than "0 hits". How many more? (Open the bars in the model.)',
  'puncak-bergeser': 'The peak of your prediction is far from the peak of the aggregate. Which number of hits is reached by the most sequences?',
  'bentuk-meleset': 'The peak is roughly in the right place, but the shape is off: too sharp or too wide. Compare the edges.',
}

export function PrediksiSebaranExercise({ n, p, replikasi, onSelesai, lang = 'id' }: { n: number; p: number; replikasi: number; onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [tinggi, setTinggi] = useState<number[]>(() => new Array<number>(n + 1).fill(0))
  const [seed, setSeed] = useState(100)
  const [agregat, setAgregat] = useState<readonly number[] | null>(null)
  const [hasil, setHasil] = useState<{ status: StatusPrediksiDist; jarak: number } | null>(null)
  const cocok = hasil?.status === 'cocok'
  const ubah = (i: number, d: number) => {
    if (cocok) return
    setTinggi((t) => t.map((x, j) => (j === i ? Math.max(0, Math.min(10, x + d)) : x)))
    setHasil(null)
    setAgregat(null)
  }
  const jalankan = () => {
    const s = seed + 1
    setSeed(s)
    const ag = simulasiBinomial(n, p, replikasi, s)
    setAgregat(ag)
    const h = periksaPrediksiDist(tinggi, ag)
    setHasil(h)
    if (h.status === 'cocok') onSelesai?.()
  }
  const W = 300
  const H = 130
  const B = 16
  const lebar = (W - 10) / (n + 1)
  const sumT = tinggi.reduce((a, b) => a + b, 0) || 1
  const relAg = agregat ? agregat.map((x) => x / replikasi) : null
  const maks = Math.max(0.05, ...tinggi.map((x) => x / sumT), ...(relAg ?? [0]))
  const sy = (v: number) => H - B - (v / maks) * (H - B - 6)
  return (
    <div data-pred-dist-status={cocok ? 'cocok' : 'belum'} data-pred-dist-hasil={hasil?.status ?? ''} data-pred-dist-jarak={hasil ? hasil.jarak.toFixed(3) : ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Seorang pemain melempar ${n} tembakan, peluang masuk tiap tembakan ${p.toLocaleString('id-ID')}. Kalau ia mengulang ${n} tembakan itu ${replikasi} kali, seperti apa BENTUK sebaran banyak masuknya? Atur tinggi batang (yang dinilai bentuk, bukan angka), lalu jalankan.`
          : `A player takes ${n} shots, and each shot goes in with probability ${p.toLocaleString('en-US')}. If they repeat those ${n} shots ${replikasi} times, what SHAPE will the distribution of the number of hits have? Set the bar heights (the shape is what is judged, not the numbers), then run.`}
      </p>
      <div className="flex justify-center">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm" role="img" aria-label={lang === 'id' ? 'prediksi' : 'prediction'}>
          {tinggi.map((t, i) => {
            const x = 5 + i * lebar
            const ag = relAg?.[i]
            return (
              <g key={i}>
                {ag !== undefined && <rect x={x + 2} y={sy(ag)} width={lebar - 4} height={H - B - sy(ag)} className="fill-slate-300 dark:fill-slate-600" data-batang-agregat={i} />}
                <rect x={x + 6} y={sy(t / sumT)} width={lebar - 12} height={H - B - sy(t / sumT)} className="fill-blue-500/30 stroke-blue-600" strokeWidth="1.5" data-batang-prediksi={i} />
                <text x={x + lebar / 2} y={H - 4} textAnchor="middle" className="fill-slate-600 text-[9px] dark:fill-slate-300">{i}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="mx-auto grid max-w-sm gap-0.5" style={{ gridTemplateColumns: `repeat(${n + 1}, minmax(0, 1fr))` }}>
        {tinggi.map((t, i) => (
          <div key={i} className="flex flex-col items-center">
            <button type="button" aria-label={lang === 'id' ? `naikkan ${i}` : `raise ${i}`} data-naik={i} disabled={cocok} onClick={() => ubah(i, 1)} className="w-7 rounded border border-slate-300 text-xs leading-5 dark:border-slate-600">+</button>
            <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300" data-tinggi={i}>{t}</span>
            <button type="button" aria-label={lang === 'id' ? `turunkan ${i}` : `lower ${i}`} data-turun={i} disabled={cocok} onClick={() => ubah(i, -1)} className="w-7 rounded border border-slate-300 text-xs leading-5 dark:border-slate-600">−</button>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-center">
        <button type="button" data-jalankan-replikasi disabled={cocok} onClick={jalankan} className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
          {lang === 'id' ? `Jalankan ${replikasi} replikasi` : `Run ${replikasi} replications`}
        </button>
      </div>
      {agregat && (
        <p className="mt-1 text-center text-[11px] text-slate-500">
          {lang === 'id' ? `Abu-abu: agregat ${replikasi} replikasi. Biru bergaris: prediksimu. Mesin tidak menampilkan satu replikasi pun sendirian.` : `Grey: the aggregate of ${replikasi} replications. Blue outline: your prediction. The machine never shows a single replication on its own.`}
        </p>
      )}
      {hasil && (
        <div role={cocok ? 'status' : 'alert'} className={`mt-2 rounded border px-3 py-2 text-sm ${cocok ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' : 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300'}`}>
          {cocok
            ? lang === 'id'
              ? `Bentuknya cocok (selisih total ${(100 * hasil.jarak).toFixed(0)}%, ambang ${100 * AMBANG_COCOK}%). Jalankan ulang tidak akan memberi batang yang persis sama — tiap ${replikasi} replikasi bervariasi sedikit — tapi bentuknya bertahan. Bentuk itulah objek yang diprediksi.`
              : `The shape matches (total gap ${(100 * hasil.jarak).toFixed(0)}%, threshold ${100 * AMBANG_COCOK}%). Running it again will not give exactly the same bars, since every ${replikasi} replications vary a little, but the shape holds. That shape is the object being predicted.`
            : `${(lang === 'id' ? PESAN : PESAN_EN)[hasil.status as Exclude<StatusPrediksiDist, 'cocok'>]} (${lang === 'id' ? 'selisih total' : 'total gap'} ${(100 * hasil.jarak).toFixed(0)}%)`}
        </div>
      )}
    </div>
  )
}
