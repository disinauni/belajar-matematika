import { describe, expect, it } from 'vitest'
import { jarakSebaran, peluangBinomial, periksaPrediksiDist, periksaSymSebaran, praprosesC, sebaranBinomial, simulasiBinomial, urutanDenganK } from '../../kombinatorika/lib/sebaran-binomial.js'

describe('sebaran-binomial (kom.C36)', () => {
  it('peluang & sebaran; p = 1/2 memberi baris Pascal', () => {
    expect(peluangBinomial(6, 3, 0.5)).toBeCloseTo(20 / 64)
    expect(sebaranBinomial(6, 0.5).map((x) => Math.round(x * 64))).toEqual([1, 6, 15, 20, 15, 6, 1])
    expect(sebaranBinomial(7, 0.3).reduce((a, b) => a + b)).toBeCloseTo(1)
  })
  it('urutan dengan k masuk = C(n,k)', () => {
    expect(urutanDenganK(4, 2)).toHaveLength(6)
    expect(urutanDenganK(4, 2)[0]).toBe('MMGG')
    expect(urutanDenganK(10, 5)).toHaveLength(252)
  })
  it('simulasi agregat deterministik dan dekat teori', () => {
    const f = simulasiBinomial(6, 0.5, 500, 3)
    expect(f.reduce((a, b) => a + b)).toBe(500)
    expect(simulasiBinomial(6, 0.5, 500, 3)).toEqual(f)
    expect(jarakSebaran(f, sebaranBinomial(6, 0.5))).toBeLessThan(0.08)
  })
  it('PRED-DIST', () => {
    const ag = simulasiBinomial(6, 0.5, 500, 3)
    expect(periksaPrediksiDist([1, 6, 15, 20, 15, 6, 1], ag).status).toBe('cocok')
    expect(periksaPrediksiDist([1, 3, 6, 8, 6, 3, 1], ag).status).toBe('cocok')
    expect(periksaPrediksiDist([5, 5, 5, 5, 5, 5, 5], ag).status).toBe('datar')
    expect(periksaPrediksiDist([0, 0, 0, 0, 0, 0, 0], ag).status).toBe('kosong')
    expect(periksaPrediksiDist([10, 8, 4, 1, 0, 0, 0], ag).status).toBe('puncak-bergeser')
    expect(periksaPrediksiDist([0, 0, 1, 10, 1, 0, 0], ag).status).toBe('bentuk-meleset')
  })
  it('SYM', () => {
    expect(praprosesC('C(n,k)')).toBe('((n)!/((k)!((n)-(k))!))')
    expect(periksaSymSebaran('C(n,k) p^k (1-p)^(n-k)').status).toBe('benar')
    expect(periksaSymSebaran('n!/(k!(n-k)!) * p^k * (1-p)^(n-k)').status).toBe('benar')
    expect(periksaSymSebaran('p^k (1-p)^(n-k)').status).toBe('tanpa-koefisien')
    expect(periksaSymSebaran('C(n,k) p^(n-k) (1-p)^k').status).toBe('pangkat-tertukar')
    expect(periksaSymSebaran('n!/(k!(n-k)!) * p^k * (1-p)^(n-k) * k/k').status).toBe('tepi-tak-bermakna')
    expect(periksaSymSebaran('C(n,k) p^k').status).toBe('tidak-setara')
    expect(periksaSymSebaran('C(n,k) q^k').status).toBe('peubah-asing')
  })
})
