import { useState } from 'react'
import { kataDariPilihan, periksaPilihanKurung } from '../lib/binomial.js'
import { hitungKombinasi } from '../lib/kelas-susunan.js'
import { Kata } from './PeragaJabaran.js'

/**
 * Instrumen STRUK kom.C22 -- korpus: "menerangkan asal koefisien satu suku
 * tertentu"; ⚠ "penjabaran (a+b)^4 bisa dilakukan sepenuhnya dengan
 * menyalin baris Pascal -- yang membedakan hanya pertanyaan 'dari mana
 * koefisien 6 itu datang'". Dua fase:
 *  1. Tandai kurung mana yang menyumbang b, satu suku demi satu suku,
 *     sampai semua C(n,k) cara ditemukan (duplikat ditolak).
 *  2. Pilih kalimat asal koefisien. "Baris n segitiga Pascal" DITOLAK
 *     dengan pesan khusus: angkanya benar, tapi itu tempat menemukannya,
 *     bukan asalnya.
 */
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (x: number) => (x === 1 ? '' : [...String(x)].map((d) => SUP[Number(d)]).join(''))

export interface OpsiAsal {
  readonly id: string
  readonly teks: string
  readonly benar: boolean
  readonly pesan?: string
}

export interface PilihKurungExerciseProps {
  readonly n: number
  readonly k: number
  readonly opsiAsal: readonly OpsiAsal[]
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function PilihKurungExercise({ n, k, opsiAsal, onSelesai, lang = 'id' }: PilihKurungExerciseProps) {
  const target = hitungKombinasi(n, k)
  const [pilihan, setPilihan] = useState<number[]>([])
  const [ditemukan, setDitemukan] = useState<string[]>([])
  const [pesan, setPesan] = useState<string | null>(null)
  const [asal, setAsal] = useState<OpsiAsal | null>(null)
  const fase1 = ditemukan.length < target
  const selesai = asal?.benar === true

  const tambah = () => {
    const s = periksaPilihanKurung(pilihan, k, ditemukan, n)
    if (s === 'ukuran-salah') {
      setPesan(lang === 'id' ? `Suku a${sup(n - k)}b${sup(k)} mengambil b dari tepat ${k} kurung — kamu menandai ${pilihan.length}.` : `The term a${sup(n - k)}b${sup(k)} takes b from exactly ${k} brackets — you marked ${pilihan.length}.`)
      return
    }
    if (s === 'sudah-ada') {
      setPesan(lang === 'id' ? 'Suku itu sudah ada di daftar — pilih kurung yang berbeda.' : 'That term is already listed — choose different brackets.')
      return
    }
    setDitemukan((d) => [...d, kataDariPilihan(pilihan, n)])
    setPilihan([])
    setPesan(null)
  }

  return (
    <div data-struk-kurung-status={selesai ? 'selesai' : fase1 ? 'fase1' : 'fase2'} data-kurung-ditemukan={ditemukan.length}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Di (a+b)${sup(n)}, koefisien a${sup(n - k)}b${sup(k)} adalah ${target}. Dari mana? Tandai kurung yang menyumbang b untuk satu suku, lalu tambahkan. Temukan SEMUA sukunya.`
          : `In (a+b)${sup(n)}, the coefficient of a${sup(n - k)}b${sup(k)} is ${target}. Where from? Mark the brackets that give b for one term, then add it. Find ALL the terms.`}
      </p>
      {fase1 && (
        <div className="mb-2 flex flex-wrap items-center gap-1">
          {Array.from({ length: n }, (_, i) => {
            const b = pilihan.includes(i)
            return (
              <button
                key={i}
                type="button"
                data-kurung={i}
                onClick={() => {
                  setPesan(null)
                  setPilihan((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))
                }}
                className={b ? 'rounded border border-blue-500 bg-blue-50 px-2 py-1 font-mono text-sm text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'rounded border border-slate-300 px-2 py-1 font-mono text-sm text-slate-600 dark:border-slate-600 dark:text-slate-300'}
              >
                ({b ? <b>b</b> : 'a'})
              </button>
            )
          })}
          <button type="button" onClick={tambah} className="ml-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">
            {lang === 'id' ? 'Tambahkan suku' : 'Add term'}
          </button>
        </div>
      )}
      <div className="mb-2 flex flex-wrap gap-1" data-daftar-kurung>
        {ditemukan.map((w) => (
          <span key={w} className="rounded border border-slate-200 px-1.5 text-sm dark:border-slate-700">
            <Kata kata={w} />
          </span>
        ))}
        <span className="text-xs text-slate-500">
          {ditemukan.length} / {fase1 ? '?' : target}
        </span>
      </div>
      {pesan && (
        <div role="alert" className="mb-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {pesan}
        </div>
      )}
      {!fase1 && (
        <div data-section="asal">
          <p className="mb-1 text-sm text-slate-700 dark:text-slate-300">
            {lang === 'id' ? `Semua ${target} ketemu. Jadi koefisien ${target} itu adalah…` : `All ${target} found. So the coefficient ${target} is…`}
          </p>
          <div className="flex flex-col gap-1">
            {opsiAsal.map((o) => (
              <button
                key={o.id}
                type="button"
                data-asal={o.id}
                disabled={selesai}
                onClick={() => {
                  setAsal(o)
                  if (o.benar) onSelesai?.()
                }}
                className={
                  asal?.id === o.id
                    ? o.benar
                      ? 'rounded border border-emerald-400 bg-emerald-50 px-2.5 py-1.5 text-left text-sm text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
                      : 'rounded border border-red-400 bg-red-50 px-2.5 py-1.5 text-left text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300'
                    : 'rounded border border-slate-300 bg-white px-2.5 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }
              >
                {o.teks}
              </button>
            ))}
          </div>
          {asal && !asal.benar && (
            <div role="alert" data-asal-salah={asal.id} className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
              {asal.pesan ?? (lang === 'id' ? 'Belum — lihat lagi daftar yang baru kamu buat.' : 'Not yet — look again at the list you just made.')}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
