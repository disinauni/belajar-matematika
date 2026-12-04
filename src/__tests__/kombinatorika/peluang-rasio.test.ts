import { describe, expect, it } from 'vitest'
import { cacah, cacahHimpunan, fpb, labelTupel, pecahanSama, periksaRasio, semesta } from '../../kombinatorika/lib/peluang-rasio.js'

describe('peluang-rasio (kom.C34)', () => {
  it('semesta 10 / 20', () => {
    expect(semesta(false)).toHaveLength(10)
    expect(semesta(true)).toHaveLength(20)
    expect(labelTupel([0, 3], false)).toBe('{Ana, Dodi}')
    expect(labelTupel([3, 0], true)).toBe('(Dodi, Ana)')
  })
  it('cacah syarat; rasio sama di kedua cara cacah', () => {
    expect(cacah(false, 'dua-putri')).toBe(3)
    expect(cacah(true, 'dua-putri')).toBe(6)
    expect(cacah(false, 'ada-putra')).toBe(7)
    expect(cacah(false, 'ada-ana')).toBe(4)
    for (const s of ['dua-putri', 'ada-putra', 'ada-ana'] as const) expect(pecahanSama(cacah(false, s), 10, cacah(true, s), 20)).toBe(true)
  })
  it('periksaRasio', () => {
    expect(periksaRasio('tak-syarat', 'tak-semua')).toBe('benar')
    expect(periksaRasio('urut-syarat', 'urut-semua')).toBe('benar')
    expect(periksaRasio('urut-syarat', 'tak-semua')).toBe('tak-sepadan')
    expect(periksaRasio('tak-syarat', 'urut-semua')).toBe('tak-sepadan')
    expect(periksaRasio('tak-semua', 'tak-syarat')).toBe('terbalik')
    expect(periksaRasio('tak-syarat', 'urut-syarat')).toBe('bukan-semesta')
    expect(cacahHimpunan('urut-syarat', 'dua-putri')).toBe(6)
  })
  it('pecahan', () => {
    expect(pecahanSama(8, 70, 4, 35)).toBe(true)
    expect(pecahanSama(4, 35, 1, 9)).toBe(false)
    expect(fpb(8, 70)).toBe(2)
  })
})
