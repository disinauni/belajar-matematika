import { describe, expect, it } from 'vitest'
import { aturan, faktorial, pangkas, periksaSemua, sahJadwal } from '../../kombinatorika/lib/ruang-cari.js'

describe('ruang-cari (kom.C32)', () => {
  it('aturan berpasangan', () => {
    expect(aturan(5)).toEqual([[0, 1], [2, 3]])
    expect(sahJadwal([1, 0, 2, 3], 4)).toBe(false)
    expect(sahJadwal([2, 0, 3, 1], 4)).toBe(true)
  })
  it('periksaSemua memeriksa n! dan sah = n!/2^(n div 2)', () => {
    for (let n = 2; n <= 8; n++) {
      const h = periksaSemua(n)
      expect(h.diperiksa).toBe(faktorial(n))
      expect(h.sah).toBe(faktorial(n) / 2 ** Math.floor(n / 2))
    }
  })
  it('pangkas menemukan jadwal sah yang SAMA banyaknya, dengan lebih sedikit pemeriksaan untuk n >= 5', () => {
    for (let n = 2; n <= 9; n++) expect(pangkas(n).sah).toBe(faktorial(n) / 2 ** Math.floor(n / 2))
    expect(pangkas(8)).toEqual({ diperiksa: 8448, sah: 2520 })
    for (let n = 5; n <= 9; n++) expect(pangkas(n).diperiksa).toBeLessThan(faktorial(n))
  })
})
