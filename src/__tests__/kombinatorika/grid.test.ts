import { describe, expect, it } from 'vitest'
import { cacahKeTitik, jalurDariKata, kataDariJalur, langkahSah, semuaJalurGrid, ujiPasanganGrid } from '../../kombinatorika/lib/grid.js'
import { hitungKombinasi } from '../../kombinatorika/lib/kelas-susunan.js'

describe('grid (kom.C30)', () => {
  it('cacah jalur = C(m+n, m) untuk m,n <= 5', () => {
    for (let m = 0; m <= 5; m++) for (let n = 0; n <= 5; n++) expect(semuaJalurGrid(m, n)).toHaveLength(hitungKombinasi(m + n, m))
  })
  it('kata <-> jalur saling balik', () => {
    for (const j of semuaJalurGrid(3, 2)) expect(jalurDariKata(kataDariJalur(j))).toEqual(j)
    expect(kataDariJalur(jalurDariKata('KKAKA'))).toBe('KKAKA')
  })
  it('langkah sah', () => {
    expect(langkahSah([0, 0], [1, 0], 3, 2)).toBe(true)
    expect(langkahSah([0, 0], [1, 1], 3, 2)).toBe(false)
    expect(langkahSah([3, 0], [4, 0], 3, 2)).toBe(false)
    expect(langkahSah([1, 1], [0, 1], 3, 2)).toBe(false)
  })
  it('cacah ke titik = Pascal; 6x6 = 924', () => {
    expect(cacahKeTitik(2, 3)).toBe(10)
    expect(cacahKeTitik(6, 6)).toBe(924)
    expect(cacahKeTitik(4, 3)).toBe(35)
  })
})

describe('ujiPasanganGrid', () => {
  it('kata & posisi lolos tuntas (16 grid)', () => {
    expect(ujiPasanganGrid('kata')).toEqual({ lolos: true, grid: 16 })
    expect(ujiPasanganGrid('posisi')).toEqual({ lolos: true, grid: 16 })
  })
  it('bebas gagal di 1x1 dengan kata yatim', () => {
    const h = ujiPasanganGrid('bebas')
    expect(h.lolos).toBe(false)
    expect(h.contoh).toMatchObject({ m: 1, n: 1, jalur: 2, sasaran: 4 })
    expect(['KK', 'AA']).toContain(h.contoh!.yatim)
  })
})
