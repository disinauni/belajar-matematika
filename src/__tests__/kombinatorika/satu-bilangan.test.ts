import { describe, expect, it } from 'vitest'
import { barisPascal, daftarPasangan, diagonalSegiN, empatNilai, koefisienSatuTambahX, ruasSegiN, ujiKlaimEmpat } from '../../kombinatorika/lib/satu-bilangan.js'

describe('satu-bilangan (kom.C40)', () => {
  it('empat jalan', () => {
    expect(empatNilai(10)).toEqual({ ruas: 45, pasangan: 45, pascal: 45, koefisien: 45 })
    expect(empatNilai(0)).toEqual({ ruas: 0, pasangan: 0, pascal: 0, koefisien: 0 })
    expect(empatNilai(1).ruas).toBe(0)
    expect(daftarPasangan(3)).toEqual([[1, 2], [1, 3], [2, 3]])
    expect(barisPascal(4)).toEqual([1, 4, 6, 4, 1])
    expect(koefisienSatuTambahX(4)).toEqual([1, 4, 6, 4, 1])
  })
  it('sisi dan diagonal', () => {
    expect(ruasSegiN(6).filter((r) => r.sisi)).toHaveLength(6)
    expect(diagonalSegiN(6)).toBe(9)
    expect(diagonalSegiN(12)).toBe(54)
    expect(diagonalSegiN(20)).toBe(170)
    expect(diagonalSegiN(3)).toBe(0)
  })
  it('DRAG tuntas', () => {
    expect(ujiKlaimEmpat('empat-sama')).toEqual({ lolos: true, diuji: 21 })
    expect(ujiKlaimEmpat('diagonal-c-n-2').gagal?.n).toBe(3)
    expect(ujiKlaimEmpat('setengah-kuadrat').gagal?.n).toBe(1)
  })
})
