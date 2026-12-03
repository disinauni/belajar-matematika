import { describe, expect, it } from 'vitest'
import { generateSemuaKombinasi } from '../../kombinatorika/lib/generate-kombinasi.js'
import { isBatasTuntasTerlampaui } from '../../kombinatorika/lib/types.js'
import type { Kategori } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

describe('generateSemuaKombinasi', () => {
  it('[kom.C01] kemeja(2) x celana(3) -> 6 hasil, urutan leksikografis persis', () => {
    const r = generateSemuaKombinasi(KEMEJA_CELANA)
    expect(isBatasTuntasTerlampaui(r)).toBe(false)
    expect(r).toEqual([
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 1],
      [1, 2],
    ])
  })

  it('menggeneralisasi ke N kategori (tambah Sepatu 2 opsi -> 2x3x2=12)', () => {
    const kategori: readonly Kategori[] = [
      ...KEMEJA_CELANA,
      { label: 'Sepatu', options: ['Hitam', 'Putih'] },
    ]
    const r = generateSemuaKombinasi(kategori)
    expect(isBatasTuntasTerlampaui(r)).toBe(false)
    if (!isBatasTuntasTerlampaui(r)) {
      expect(r).toHaveLength(12)
      expect(r[0]).toEqual([0, 0, 0])
      expect(r[11]).toEqual([1, 2, 1])
    }
  })

  it('satu kategori tunggal', () => {
    const r = generateSemuaKombinasi([{ label: 'Warna', options: ['Merah', 'Biru', 'Hijau'] }])
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([[0], [1], [2]])
  })

  it('batas_tuntas terlampaui -> BatasTuntasTerlampaui, BUKAN exception atau array kosong', () => {
    const besar: readonly Kategori[] = [
      { label: 'A', options: Array.from({ length: 20 }, (_, i) => `a${i}`) },
      { label: 'B', options: Array.from({ length: 20 }, (_, i) => `b${i}`) },
    ]
    expect(() => generateSemuaKombinasi(besar, 100)).not.toThrow()
    const r = generateSemuaKombinasi(besar, 100)
    expect(isBatasTuntasTerlampaui(r)).toBe(true)
    if (isBatasTuntasTerlampaui(r)) {
      expect(r.ukuran).toBe(400)
      expect(r.batas).toBe(100)
    }
  })
})
