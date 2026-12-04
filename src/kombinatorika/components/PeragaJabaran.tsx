import { useState } from 'react'
import { jabarkanPenuh, kumpulkanSuku } from '../lib/binomial.js'
import { KatexExpr } from './KatexExpr.js'

/**
 * Peraga kom.C22 -- korpus: "perkalian (a+b)(a+b)(a+b) dijabarkan
 * seluruhnya tanpa digabung -- 8 suku terlihat -- lalu suku-suku yang sama
 * berkumpul sendiri dan koefisiennya adalah cacah anggotanya. Perpindahan
 * dari 8 suku ke 4 koefisien terjadi di layar." Huruf ke-i sebuah suku
 * diberi warna kurung ke-i, supaya "dari kurung mana b diambil" terbaca.
 */
const WARNA = ['text-rose-600', 'text-sky-600', 'text-amber-600', 'text-emerald-600'] as const

export function Kata({ kata }: { kata: string }) {
  return (
    <span className="font-mono">
      {[...kata].map((h, i) => (
        <span key={i} className={`${WARNA[i % WARNA.length]} ${h === 'b' ? 'font-bold' : ''}`}>
          {h}
        </span>
      ))}
    </span>
  )
}

const monomial = (pa: number, pb: number) =>
  [pa > 0 ? `a${pa > 1 ? `^${pa}` : ''}` : '', pb > 0 ? `b${pb > 1 ? `^${pb}` : ''}` : ''].join('') || '1'

export function PeragaJabaran({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [n, setN] = useState(3)
  const [kumpul, setKumpul] = useState(false)
  const semua = jabarkanPenuh(n)
  const kelompok = kumpulkanSuku(n)
  const stepBtn = 'h-7 w-7 rounded border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200'

  return (
    <div data-peraga-jabaran={kumpul ? 'kumpul' : 'jabar'} data-peraga-n={n}>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <span className="flex items-center gap-1">
          n
          <button type="button" className={stepBtn} disabled={n <= 2} onClick={() => { setN(n - 1); setKumpul(false) }}>−</button>
          <span className="w-4 text-center font-semibold">{n}</span>
          <button type="button" className={stepBtn} disabled={n >= 4} onClick={() => { setN(n + 1); setKumpul(false) }}>+</button>
        </span>
        <span>
          {Array.from({ length: n }, (_, i) => (
            <span key={i} className={WARNA[i]}>(a+b)</span>
          ))}
        </span>
      </div>
      {!kumpul ? (
        <>
          <div className="flex flex-wrap gap-1" data-suku-jabar={semua.length}>
            {semua.map((w, i) => (
              <span key={w} className="rounded border border-slate-200 px-1.5 py-0.5 text-sm dark:border-slate-700">
                {i > 0 && <span className="mr-1 text-slate-400">+</span>}
                <Kata kata={w} />
              </span>
            ))}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id'
              ? `${semua.length} suku: setiap suku memilih a atau b dari SETIAP kurung — huruf ke-i datang dari kurung ke-i.`
              : `${semua.length} terms: each term picks a or b from EVERY bracket — letter i comes from bracket i.`}
          </p>
          <button type="button" onClick={() => setKumpul(true)} className="mt-1 text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            {lang === 'id' ? 'Kumpulkan suku yang sama' : 'Gather like terms'}
          </button>
        </>
      ) : (
        <>
          <div className="space-y-1">
            {kelompok.map((g) => (
              <div key={g.pangkatB} data-kelompok-suku={g.pangkatB} className="flex flex-wrap items-center gap-1 text-sm">
                <span className="w-20 shrink-0 text-right">
                  <span className="font-semibold">{g.kata.length}</span> · <KatexExpr expr={monomial(g.pangkatA, g.pangkatB)} />
                </span>
                <span className="text-slate-400">←</span>
                {g.kata.map((w) => (
                  <span key={w} className="rounded border border-slate-200 px-1 dark:border-slate-700">
                    <Kata kata={w} />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id'
              ? `Koefisien = banyak suku di kelompoknya: ${kelompok.map((g) => g.kata.length).join(', ')}. Bukan diambil dari segitiga — tapi memang sama dengan baris ${n} segitiga, karena keduanya mencacah hal yang sama.`
              : `Coefficient = number of terms in the group: ${kelompok.map((g) => g.kata.length).join(', ')}. Not taken from the triangle — but equal to row ${n}, because both count the same thing.`}
          </p>
          <button type="button" onClick={() => setKumpul(false)} className="mt-1 text-sm text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            {lang === 'id' ? 'Jabarkan lagi' : 'Expand again'}
          </button>
        </>
      )}
    </div>
  )
}
