import { describe, expect, it } from 'vitest'
import { lessonC17 } from '../../kombinatorika/content/c17-dua-cara.js'
import { lessonC18 } from '../../kombinatorika/content/c18-bijeksi.js'
import { lessonC19 } from '../../kombinatorika/content/c19-cacah-berlebih.js'
import { lessonC20 } from '../../kombinatorika/content/c20-pascal.js'
import { lessonC21 } from '../../kombinatorika/content/c21-dua-bukti.js'
import { lessonC22 } from '../../kombinatorika/content/c22-binomial.js'
import { lessonC23 } from '../../kombinatorika/content/c23-inklusi-eksklusi.js'
import { lessonC24 } from '../../kombinatorika/content/c24-sarang-merpati.js'
import { lessonC17En } from '../../kombinatorika/content/en/c17-dua-cara.js'
import { lessonC18En } from '../../kombinatorika/content/en/c18-bijeksi.js'
import { lessonC19En } from '../../kombinatorika/content/en/c19-cacah-berlebih.js'
import { lessonC20En } from '../../kombinatorika/content/en/c20-pascal.js'
import { lessonC21En } from '../../kombinatorika/content/en/c21-dua-bukti.js'
import { lessonC22En } from '../../kombinatorika/content/en/c22-binomial.js'
import { lessonC23En } from '../../kombinatorika/content/en/c23-inklusi-eksklusi.js'
import { lessonC24En } from '../../kombinatorika/content/en/c24-sarang-merpati.js'

/*
 * Terjemahan<T> sudah memaksa field bilangan/boolean dan panjang tuple
 * sama. Yang lolos dari typecheck: angka yang DITULIS di dalam string
 * (opsi "24", verdict "→ 6 cara", prompt "8 pelari"). Di konten Indonesia
 * angka-angka itu sering dihitung lewat lib; di terjemahan ditulis literal,
 * jadi bisa salah ketik tanpa ketahuan. Tes ini membandingkan kumpulan
 * bilangan di setiap string pada jalur yang sama.
 */

type Daun = readonly [string, string]

function kumpulkanString(nilai: unknown, jalur: string, keluar: Map<string, string>) {
  if (typeof nilai === 'string') keluar.set(jalur, nilai)
  else if (Array.isArray(nilai)) nilai.forEach((v, i) => kumpulkanString(v, `${jalur}[${i}]`, keluar))
  else if (nilai && typeof nilai === 'object')
    for (const [k, v] of Object.entries(nilai)) kumpulkanString(v, jalur ? `${jalur}.${k}` : k, keluar)
}

const bilangan = (s: string) => (s.match(/\d+/g) ?? []).map(Number).sort((a, b) => a - b)

const PASANGAN = [
  ['C17', lessonC17, lessonC17En],
  ['C18', lessonC18, lessonC18En],
  ['C19', lessonC19, lessonC19En],
  ['C20', lessonC20, lessonC20En],
  ['C21', lessonC21, lessonC21En],
  ['C22', lessonC22, lessonC22En],
  ['C23', lessonC23, lessonC23En],
  ['C24', lessonC24, lessonC24En],
] as const

describe('terjemahan Segmen C: angka di dalam teks tidak berubah', () => {
  for (const [nama, id, en] of PASANGAN) {
    it(nama, () => {
      const sId = new Map<string, string>()
      const sEn = new Map<string, string>()
      kumpulkanString(id, '', sId)
      kumpulkanString(en, '', sEn)
      expect([...sEn.keys()].sort()).toEqual([...sId.keys()].sort())
      const beda: Daun[] = []
      for (const [jalur, teksId] of sId) {
        const teksEn = sEn.get(jalur) as string
        if (JSON.stringify(bilangan(teksId)) !== JSON.stringify(bilangan(teksEn))) beda.push([jalur, `${bilangan(teksId)} vs ${bilangan(teksEn)}`])
      }
      expect(beda).toEqual([])
    })
  }
})

/*
 * Pemeriksa SYM dan umpan balik NUM ditulis ulang di terjemahan (pesannya
 * berbahasa Inggris), jadi keputusannya -- benar/salah, status, ada atau
 * tidaknya umpan balik -- harus tetap sama dengan versi Indonesia.
 */
const SYM = [
  ['C21', lessonC21.periksaSym, lessonC21En.periksaSym, ['(n-1)!*k/(k!*(n-k)!) + (n-1)!*(n-k)/(k!*(n-k)!)', 'n!/(k!*(n-k)!)', '(n-1)!/((k-1)!*(n-k)!) + (n-1)!/(k!*(n-1-k)!)', 'n+k', 'n+(', 'x']],
  ['C22', lessonC22.periksaSym, lessonC22En.periksaSym, ['a^4+4*a^3*b+6*a^2*b^2+4*a*b^3+b^4', '(a+b)^4', 'a^4+b^4', 'a^4+4*a^3*b+4*a^2*b^2+4*a*b^3+b^4', 'a+', 'x']],
  ['C23', lessonC23.periksaSym, lessonC23En.periksaSym, ['a+b+c-p-q-r+t', 'a+b+c-p-q-r-t', 'a+b+c-p-q-r', 'a+b+c-2*p-2*q-2*r+3*t', 'a+b+c', 'a+', 'z']],
] as const

describe('terjemahan Segmen C: pemeriksa SYM memutuskan hal yang sama', () => {
  for (const [nama, id, en, masukan] of SYM) {
    it(nama, () => {
      for (const x of masukan) {
        const hId = id(x)
        const hEn = en(x)
        expect([x, hEn.benar, hEn.status]).toEqual([x, hId.benar, hId.status])
        expect(hEn.pesan.length).toBeGreaterThan(0)
      }
    })
  }
})

describe('terjemahan Segmen C: umpan balik NUM muncul di jawaban yang sama', () => {
  const NUM = [
    ['C22', lessonC22.umpanBalikNum, lessonC22En.umpanBalikNum],
    ['C23', lessonC23.umpanBalikNum, lessonC23En.umpanBalikNum],
  ] as const
  for (const [nama, id, en] of NUM) {
    it(nama, () => {
      for (let x = -5; x <= 200; x++) expect([x, en(x) === null]).toEqual([x, id(x) === null])
    })
  }
})
