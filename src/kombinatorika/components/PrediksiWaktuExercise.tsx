import { useState } from 'react'
import { DETIK_TAHUN, UMUR_ALAM_SEMESTA_TAHUN, nilaiFungsi, waktuMikrodetik } from '../lib/ledakan.js'

/**
 * Instrumen PRED kom.C31 -- korpus: "menurutmu 15! itu jam, tahun, atau
 * lebih dari umur alam semesta? lalu dihitung". Tiap butir: tebakan
 * dikunci, lalu jawaban dihitung dan ditampilkan. PRED tidak dinilai
 * benar/salah; gerbang lulus setelah semua butir terungkap.
 */
type Ember = 'detik' | 'jam' | 'hari' | 'tahun' | 'semesta'
const EMBER: readonly { id: Ember; teks: string; en: string }[] = [
  { id: 'detik', teks: 'detik atau menit', en: 'seconds or minutes' },
  { id: 'jam', teks: 'beberapa jam', en: 'a few hours' },
  { id: 'hari', teks: 'hari atau minggu', en: 'days or weeks' },
  { id: 'tahun', teks: 'bertahun-tahun sampai jutaan tahun', en: 'years, up to millions of years' },
  { id: 'semesta', teks: 'lebih lama dari umur alam semesta', en: 'longer than the age of the universe' },
]

export function emberWaktu(detik: number): Ember {
  if (detik < 3600) return 'detik'
  if (detik < 86400) return 'jam'
  if (detik < DETIK_TAHUN) return 'hari'
  return detik / DETIK_TAHUN < UMUR_ALAM_SEMESTA_TAHUN ? 'tahun' : 'semesta'
}

export function PrediksiWaktuExercise({ butir, onSelesai, lang = 'id' }: { butir: readonly number[]; onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [tebak, setTebak] = useState<Readonly<Record<number, Ember>>>({})
  const semua = butir.every((n) => tebak[n])
  return (
    <div data-pred-waktu-status={semua ? 'selesai' : 'berjalan'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Komputer memeriksa SATU susunan dalam 1 mikrodetik (sejuta per detik). Sebelum menghitung, tebak: berapa lama ia memeriksa SEMUA susunan?' : 'A computer checks ONE arrangement in 1 microsecond (a million per second). Before calculating, guess: how long does it take to check ALL the arrangements?'}
      </p>
      <div className="space-y-2">
        {butir.map((n, i) => {
          if (i > 0 && !tebak[butir[i - 1] as number]) return null
          const t = tebak[n]
          const asli = emberWaktu(nilaiFungsi('nf', n) * 1e-6)
          return (
            <div key={n} data-butir-pred={n} data-tebak={t ?? ''} className="rounded border border-slate-200 p-2 dark:border-slate-700">
              <div className="mb-1 text-sm font-medium text-slate-800 dark:text-slate-100">{lang === 'id' ? `${n} benda: ${n}! susunan` : `${n} objects: ${n}! arrangements`}</div>
              <div className="flex flex-wrap gap-1">
                {EMBER.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    data-pilih-ember={`${n}-${e.id}`}
                    disabled={!!t}
                    onClick={() => {
                      const baru = { ...tebak, [n]: e.id }
                      setTebak(baru)
                      if (butir.every((x) => baru[x])) onSelesai?.()
                    }}
                    className={t === e.id ? 'rounded border border-blue-500 bg-blue-50 px-2 py-0.5 text-xs text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : e.id === asli && t ? 'rounded border border-emerald-500 px-2 py-0.5 text-xs text-emerald-700 dark:text-emerald-300' : 'rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-600 disabled:opacity-50 dark:border-slate-600 dark:text-slate-300'}
                  >
                    {lang === 'id' ? e.teks : e.en}
                  </button>
                ))}
              </div>
              {t && (
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200" data-ember-asli={asli}>
                  {lang === 'id' ? 'Dihitung: ' : 'Computed: '}
                  <b>{waktuMikrodetik('nf', n, lang)}</b>. {t === asli ? (lang === 'id' ? 'Tebakanmu tepat.' : 'Your guess was right.') : lang === 'id' ? 'Tebakanmu meleset — catat ke arah mana.' : 'Your guess missed — note in which direction.'}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {semua && (
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
          {lang === 'id' ? 'Lima benda lebih banyak mengubah dua minggu menjadi lebih lama dari sejarah pertanian manusia.' : 'Five more objects turn two weeks into longer than the history of human agriculture.'}
        </p>
      )}
    </div>
  )
}
