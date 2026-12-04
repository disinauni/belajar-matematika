import { describe, expect, it } from 'vitest'
import { lessonC25 } from '../../kombinatorika/content/c25-bintang-sekat.js'
import { lessonC26 } from '../../kombinatorika/content/c26-empat-kasus.js'
import { lessonC27 } from '../../kombinatorika/content/c27-melingkar.js'
import { lessonC28 } from '../../kombinatorika/content/c28-strategi.js'
import { lessonC29 } from '../../kombinatorika/content/c29-tangga.js'
import { lessonC30 } from '../../kombinatorika/content/c30-grid.js'
import { lessonC31 } from '../../kombinatorika/content/c31-ledakan.js'
import { lessonC32 } from '../../kombinatorika/content/c32-ruang-cari.js'
import { lessonC25En } from '../../kombinatorika/content/en/c25-bintang-sekat.js'
import { lessonC26En } from '../../kombinatorika/content/en/c26-empat-kasus.js'
import { lessonC27En } from '../../kombinatorika/content/en/c27-melingkar.js'
import { lessonC28En } from '../../kombinatorika/content/en/c28-strategi.js'
import { lessonC29En } from '../../kombinatorika/content/en/c29-tangga.js'
import { lessonC30En } from '../../kombinatorika/content/en/c30-grid.js'
import { lessonC31En } from '../../kombinatorika/content/en/c31-ledakan.js'
import { lessonC32En } from '../../kombinatorika/content/en/c32-ruang-cari.js'
import type { KolomJalur } from '../../kombinatorika/components/PapanStrategi.js'
import { rumusKasus } from '../../kombinatorika/lib/empat-kasus.js'
import { tampilKata } from '../../kombinatorika/lib/grid.js'
import { formatWaktu, notasiIlmiah } from '../../kombinatorika/lib/ledakan.js'
import { KEGIATAN, KEGIATAN_EN } from '../../kombinatorika/lib/ruang-cari.js'
import { langkahJalur } from '../../kombinatorika/lib/strategi.js'

/*
 * Sama seperti Segmen C: angka yang ditulis di dalam string harus sama di
 * kedua bahasa. Pemisah ribuan (10.000 vs 10,000) dan desimal (3,6 vs 3.6)
 * menghasilkan deret angka yang sama, jadi tidak perlu dinormalkan.
 */
function kumpulkanString(nilai: unknown, jalur: string, keluar: Map<string, string>) {
  if (typeof nilai === 'string') keluar.set(jalur, nilai)
  else if (Array.isArray(nilai)) nilai.forEach((v, i) => kumpulkanString(v, `${jalur}[${i}]`, keluar))
  else if (nilai && typeof nilai === 'object')
    for (const [k, v] of Object.entries(nilai)) kumpulkanString(v, jalur ? `${jalur}.${k}` : k, keluar)
}

const bilangan = (s: string) => (s.match(/\d+/g) ?? []).map(Number).sort((a, b) => a - b)

const PASANGAN = [
  ['C25', lessonC25, lessonC25En],
  ['C26', lessonC26, lessonC26En],
  ['C27', lessonC27, lessonC27En],
  ['C28', lessonC28, lessonC28En],
  ['C29', lessonC29, lessonC29En],
  ['C30', lessonC30, lessonC30En],
  ['C31', lessonC31, lessonC31En],
  ['C32', lessonC32, lessonC32En],
] as const

describe('terjemahan Segmen D: angka di dalam teks tidak berubah', () => {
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

describe('terjemahan Segmen D: data yang dibaca mesin tidak ikut diterjemahkan', () => {
  it('C26: id langkah dan opsi STRUK sama, kunci sama', () => {
    const ids = (l: typeof lessonC26.langkahStruk | typeof lessonC26En.langkahStruk) => l.map((x) => [x.langkah, x.opsi.map((o) => o.id)])
    expect(ids(lessonC26En.langkahStruk)).toEqual(ids(lessonC26.langkahStruk))
    expect(lessonC26En.kunciStruk).toEqual(lessonC26.kunciStruk)
  })
  it('C30: kata MANIP tetap kata K/A yang disimpan', () => expect(lessonC30En.kataManip).toBe(lessonC30.kataManip))
  it('C28: langkah papan dan prediksi punya nilai dan tanda yang sama', () => {
    const nilai = (j: readonly KolomJalur[]) => j.map((k) => k.langkah.map((l) => [l.nilai, l.tanda]))
    expect(nilai(lessonC28En.papan)).toEqual(nilai(lessonC28.papan))
    expect(nilai(lessonC28En.predJalur)).toEqual(nilai(lessonC28.predJalur))
  })
})

/* Pemeriksa SYM dan umpan balik NUM/PRED ditulis ulang -- keputusannya harus sama. */
const SYM = [
  ['C25', lessonC25.periksaSym, lessonC25En.periksaSym, ['(n+k-1)!/(k!*(n-1)!)', '(n+k-1)!/(n!*(k-1)!)', '(n+k)!/(k!*n!)', 'n!/(k!*(n-k)!)', 'n^k', 'n+k', 'n+(', 'x']],
  ['C29', lessonC29.periksaSym, lessonC29En.periksaSym, ['a+b', 'a*b', 'a+b+1', '2*a', 'a+n-2', 'a+(', 'z']],
] as const

describe('terjemahan Segmen D: pemeriksa SYM memutuskan hal yang sama', () => {
  for (const [nama, id, en, masukan] of SYM) {
    it(nama, () => {
      const status = new Set<string>()
      for (const x of masukan) {
        const hId = id(x)
        const hEn = en(x)
        status.add(hId.status ?? '')
        expect([x, hEn.benar, hEn.status]).toEqual([x, hId.benar, hId.status])
        expect(hEn.pesan.length).toBeGreaterThan(0)
      }
      expect(status.size).toBeGreaterThanOrEqual(4)
    })
  }
})

describe('terjemahan Segmen D: umpan balik muncul di jawaban yang sama', () => {
  const UMPAN = [
    ['C26 NUM', lessonC26.umpanBalikNum, lessonC26En.umpanBalikNum, [216, 28]],
    ['C27 NUM', lessonC27.umpanBalikNum, lessonC27En.umpanBalikNum, [720, 60]],
    ['C29 PRED', lessonC29.umpanBalikPred, lessonC29En.umpanBalikPred, [8, 10, 11]],
    ['C29 NUM', lessonC29.umpanBalikNum, lessonC29En.umpanBalikNum, [55, 144]],
    ['C30 NUM', lessonC30.umpanBalikNum, lessonC30En.umpanBalikNum, [4096, 36, 49, 479001600]],
    ['C32 NUM', lessonC32.umpanBalikNum, lessonC32En.umpanBalikNum, [113400, 1024, 100, 40320]],
  ] as const
  for (const [nama, id, en, khusus] of UMPAN) {
    it(nama, () => {
      for (const x of [...khusus, ...Array.from({ length: 206 }, (_, i) => i - 5)]) expect([x, en(x) === null]).toEqual([x, id(x) === null])
    })
  }
})

describe('lib dwibahasa Segmen D', () => {
  it('formatWaktu: bilangan sama, satuan Inggris', () => {
    expect(formatWaktu(3.6288, 'en')).toBe('3.6 seconds')
    expect(formatWaktu(1.307e6, 'en')).toBe('15.1 days')
    expect(formatWaktu(2.43e12, 'en')).toBe('77 thousand years')
    expect(formatWaktu(1.55e19, 'en')).toMatch(/^\d+(\.\d)? × the age of the universe$/)
    for (const d of [5e-6, 0.02, 7, 600, 7200, 1e5, 1e9, 1e14, 1e18])
      expect(bilangan(formatWaktu(d, 'en'))).toEqual(bilangan(formatWaktu(d)))
  })
  it('notasiIlmiah memakai titik desimal di Inggris', () => expect(notasiIlmiah(18.386, 'en')).toBe('2.43 × 10^18'))
  it('langkahJalur: teks Inggris, nilai sama', () => {
    for (const j of ['per-kasus', 'komplemen', 'inklusi-eksklusi'] as const)
      for (const m of j === 'inklusi-eksklusi' ? [1] : [1, 2, 3]) {
        const en = langkahJalur(j, m, 4, 'en')
        expect(en.map((l) => [l.nilai, l.tanda])).toEqual(langkahJalur(j, m, 4).map((l) => [l.nilai, l.tanda]))
        for (const l of en) expect(l.teks).not.toMatch(/tepat|kurangi|semua|angka/)
      }
  })
  it('rumusKasus: label Inggris, nilai sama', () => {
    for (const o of [false, true]) for (const b of [false, true]) for (const kosong of [false, true]) {
      const en = rumusKasus(4, 3, o, b, kosong, 'en')
      expect(en.nilai).toBe(rumusKasus(4, 3, o, b, kosong).nilai)
      expect(en.rumus).not.toMatch(/bilangan|rumus|dicacah|inklusi/)
    }
  })
  it('tampilKata: K/A -> R/U hanya di Inggris', () => {
    expect(tampilKata('KAKKAAK', 'en')).toBe('RURRUUR')
    expect(tampilKata('KAKKAAK')).toBe('KAKKAAK')
  })
  it('KEGIATAN_EN sejajar dengan KEGIATAN', () => expect(KEGIATAN_EN.length).toBe(KEGIATAN.length))
})
