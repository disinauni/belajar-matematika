import { describe, expect, it } from 'vitest'
import { lessonC33 } from '../../kombinatorika/content/c33-berpeluang-sama.js'
import { lessonC34 } from '../../kombinatorika/content/c34-rasio.js'
import { lessonC35 } from '../../kombinatorika/content/c35-objek-sama.js'
import { lessonC36 } from '../../kombinatorika/content/c36-sebaran-binomial.js'
import { lessonC37 } from '../../kombinatorika/content/c37-orde-besaran.js'
import { lessonC38 } from '../../kombinatorika/content/c38-himpunan-bagian.js'
import { lessonC39 } from '../../kombinatorika/content/c39-binomial-luar.js'
import { lessonC40 } from '../../kombinatorika/content/c40-satu-bilangan.js'
import { lessonC33En } from '../../kombinatorika/content/en/c33-berpeluang-sama.js'
import { lessonC34En } from '../../kombinatorika/content/en/c34-rasio.js'
import { lessonC35En } from '../../kombinatorika/content/en/c35-objek-sama.js'
import { lessonC36En } from '../../kombinatorika/content/en/c36-sebaran-binomial.js'
import { lessonC37En } from '../../kombinatorika/content/en/c37-orde-besaran.js'
import { lessonC38En } from '../../kombinatorika/content/en/c38-himpunan-bagian.js'
import { lessonC39En } from '../../kombinatorika/content/en/c39-binomial-luar.js'
import { lessonC40En } from '../../kombinatorika/content/en/c40-satu-bilangan.js'
import { CACAH, PENANDA, teksLabel } from '../../kombinatorika/lib/garis-log.js'
import { labelHasil } from '../../kombinatorika/lib/kunci-identitas.js'
import { SYARAT, teksSyarat } from '../../kombinatorika/lib/peluang-rasio.js'
import type { IdSyarat } from '../../kombinatorika/lib/peluang-rasio.js'
import { ujiKlaimEmpat } from '../../kombinatorika/lib/satu-bilangan.js'
import { tampilUrutan, urutanDenganK } from '../../kombinatorika/lib/sebaran-binomial.js'

/*
 * Pola yang sama dengan Segmen B-D: angka yang ditulis di dalam string
 * harus sama di kedua bahasa. Pemisah ribuan dan desimal (2.598.960 vs
 * 2,598,960; 0,6 vs 0.6) memberi deret angka yang sama.
 */
function kumpulkanString(nilai: unknown, jalur: string, keluar: Map<string, string>) {
  if (typeof nilai === 'string') keluar.set(jalur, nilai)
  else if (Array.isArray(nilai)) nilai.forEach((v, i) => kumpulkanString(v, `${jalur}[${i}]`, keluar))
  else if (nilai && typeof nilai === 'object')
    for (const [k, v] of Object.entries(nilai)) kumpulkanString(v, jalur ? `${jalur}.${k}` : k, keluar)
}

const bilangan = (s: string) => (s.match(/\d+/g) ?? []).map(Number).sort((a, b) => a - b)

const PASANGAN = [
  ['C33', lessonC33, lessonC33En],
  ['C34', lessonC34, lessonC34En],
  ['C35', lessonC35, lessonC35En],
  ['C36', lessonC36, lessonC36En],
  ['C37', lessonC37, lessonC37En],
  ['C38', lessonC38, lessonC38En],
  ['C39', lessonC39, lessonC39En],
  ['C40', lessonC40, lessonC40En],
] as const

describe('terjemahan Segmen E: angka di dalam teks tidak berubah', () => {
  for (const [nama, id, en] of PASANGAN) {
    it(nama, () => {
      const sId = new Map<string, string>()
      const sEn = new Map<string, string>()
      kumpulkanString(id, '', sId)
      kumpulkanString(en, '', sEn)
      expect([...sEn.keys()].sort()).toEqual([...sId.keys()].sort())
      const beda: (readonly [string, string])[] = []
      for (const [jalur, teksId] of sId) {
        const teksEn = sEn.get(jalur) as string
        if (JSON.stringify(bilangan(teksId)) !== JSON.stringify(bilangan(teksEn))) beda.push([jalur, `${bilangan(teksId)} vs ${bilangan(teksEn)}`])
      }
      expect(beda).toEqual([])
    })
  }
})

describe('terjemahan Segmen E: data yang dibaca mesin tidak ikut diterjemahkan', () => {
  it('C34: kejadian STRUK dan target pecahan sama', () => {
    expect(lessonC34En.syaratStruk).toBe(lessonC34.syaratStruk)
    expect(lessonC34En.numTarget).toEqual(lessonC34.numTarget)
  })
  it('C37: log10 butir estimasi sama', () => expect(lessonC37En.butirEst.map((b) => b.log10)).toEqual(lessonC37.butirEst.map((b) => b.log10)))
  it('C38 dan C39: id potongan argumen sama dan berurutan sama', () => {
    expect(lessonC38En.potongan.map((p) => p.id)).toEqual(lessonC38.potongan.map((p) => p.id))
    expect(lessonC39En.potongan.map((p) => p.id)).toEqual(lessonC39.potongan.map((p) => p.id))
  })
  it('C40: id dan bilangan tripel sama', () => expect(lessonC40En.tripel.map((t) => [t.id, t.verbal])).toEqual(lessonC40.tripel.map((t) => [t.id, t.verbal])))
})

/* Umpan balik NUM ditulis ulang -- harus muncul di jawaban yang sama. */
describe('terjemahan Segmen E: umpan balik muncul di jawaban yang sama', () => {
  it('C34 NUM (pembilang, penyebut)', () => {
    for (const q of [7, 35, 210, ...Array.from({ length: 41 }, (_, i) => i)])
      for (let p = 0; p <= 40; p++) expect([p, q, lessonC34En.umpanBalikNum(p, q) === null]).toEqual([p, q, lessonC34.umpanBalikNum(p, q) === null])
  })
  const UMPAN = [
    ['C37 NUM', lessonC37.umpanBalikNum, lessonC37En.umpanBalikNum, [311875200, 2598960, 26, 1e9]],
    ['C38 NUM', lessonC38.umpanBalikNum, lessonC38En.umpanBalikNum, [1024, 252, 511, 513, 512]],
    ['C39 NUM', lessonC39.umpanBalikNum, lessonC39En.umpanBalikNum, [21, 7, 3, 4, 35]],
    ['C40 NUM', lessonC40.umpanBalikNum, lessonC40En.umpanBalikNum, [190, 340, 17, 210, 170]],
  ] as const
  for (const [nama, id, en, khusus] of UMPAN) {
    it(nama, () => {
      for (const x of [...khusus, ...Array.from({ length: 206 }, (_, i) => i - 5)]) expect([x, en(x) === null]).toEqual([x, id(x) === null])
    })
  }
})

describe('lib dwibahasa Segmen E', () => {
  it('teksSyarat: Inggris untuk setiap kejadian, Indonesia tetap bawaan', () => {
    for (const id of Object.keys(SYARAT) as IdSyarat[]) {
      expect(teksSyarat(id)).toBe(SYARAT[id].teks)
      expect(teksSyarat(id, 'en')).not.toMatch(/putri|putra|terpilih|keduanya/)
    }
  })
  it('labelHasil: girl/boy di Inggris, banyak hasil sama', () => {
    for (const berurut of [false, true]) {
      const k = { berurut, menurutNama: false }
      expect(labelHasil(k, 'en').length).toBe(labelHasil(k).length)
      expect(labelHasil(k, 'en').join()).not.toMatch(/putr/)
    }
  })
  it('tampilUrutan: M/G -> H/M hanya di Inggris, banyak hit sama', () => {
    expect(tampilUrutan('MMGG', 'en')).toBe('HHMM')
    expect(tampilUrutan('MMGG')).toBe('MMGG')
    for (const u of urutanDenganK(6, 3)) expect([...tampilUrutan(u, 'en')].filter((c) => c === 'H').length).toBe(3)
  })
  it('teksLabel: setiap penanda dan cacah punya label Inggris', () => {
    for (const x of [...PENANDA, ...CACAH]) {
      expect(teksLabel(x)).toBe(x.teks)
      expect(teksLabel(x, 'en').length).toBeGreaterThan(0)
      expect(bilangan(teksLabel(x, 'en'))).toEqual(bilangan(x.teks))
    }
  })
  it('ujiKlaimEmpat: rincian mengikuti bahasa, keputusan sama', () => {
    expect(ujiKlaimEmpat('setengah-kuadrat').gagal?.rincian).toBe('pasangan 0, n²/2 = 0,5')
    expect(ujiKlaimEmpat('setengah-kuadrat', undefined, 'en').gagal?.rincian).toBe('pairs 0, n²/2 = 0.5')
    for (const k of ['empat-sama', 'diagonal-c-n-2', 'setengah-kuadrat'] as const) {
      const a = ujiKlaimEmpat(k)
      const b = ujiKlaimEmpat(k, undefined, 'en')
      expect([b.lolos, b.diuji, b.gagal?.n]).toEqual([a.lolos, a.diuji, a.gagal?.n])
    }
  })
})
