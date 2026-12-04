import { describe, expect, it } from 'vitest'
import { jarakModel, periksaRuangSampel, sebaranJumlahMenurut, simulasiDuaDadu } from '../../kombinatorika/lib/ruang-sampel.js'

describe('ruang-sampel (kom.C33)', () => {
  it('sebaran menurut tiap ruang', () => {
    const p = sebaranJumlahMenurut('pasangan36')
    expect(p[5]).toBeCloseTo(6 / 36)
    expect(p[0]).toBeCloseTo(1 / 36)
    expect(sebaranJumlahMenurut('jumlah11')[5]).toBeCloseTo(1 / 11)
    expect(sebaranJumlahMenurut('takberurut21')[5]).toBeCloseTo(3 / 21)
    for (const r of ['pasangan36', 'jumlah11', 'takberurut21'] as const) expect(sebaranJumlahMenurut(r).reduce((a, b) => a + b)).toBeCloseTo(1)
  })
  it('simulasi deterministik & agregat', () => {
    const h = simulasiDuaDadu(3600, 7)
    expect(h.jumlah.reduce((a, b) => a + b)).toBe(3600)
    expect(h.pasangan.flat().reduce((a, b) => a + b)).toBe(3600)
    expect(simulasiDuaDadu(3600, 7)).toEqual(h)
  })
  it('36 pasangan cocok, 11 jumlah dan 21 tak berurut tidak (beberapa seed)', () => {
    for (const seed of [1, 2, 3, 42]) {
      const h = simulasiDuaDadu(3600, seed)
      expect(jarakModel(h, 'pasangan36')).toBeLessThan(0.05)
      expect(jarakModel(h, 'jumlah11')).toBeGreaterThan(0.15)
      expect(jarakModel(h, 'takberurut21')).toBeGreaterThan(0.04)
    }
  })
  it('STRUK', () => {
    expect(periksaRuangSampel('pasangan36', 'adil-bebas')).toBe('benar')
    expect(periksaRuangSampel('pasangan36', 'satu-hasil')).toBe('alasan-salah')
    expect(periksaRuangSampel('jumlah11', 'adil-bebas')).toBe('ruang-tak-sama')
    expect(periksaRuangSampel('takberurut21', 'tampak-sama')).toBe('ruang-tampak')
  })
})
