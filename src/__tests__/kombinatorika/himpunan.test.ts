import { describe, expect, it } from 'vitest'
import { rincikanHimpunan, wilayahAnggota } from '../../kombinatorika/lib/himpunan.js'
import type { DuaHimpunan } from '../../kombinatorika/lib/himpunan.js'

const HIMPUNAN_LEPAS: DuaHimpunan = {
  labelA: 'Genap (1-10)',
  labelB: 'Ganjil (1-10)',
  anggotaA: [2, 4, 6, 8, 10],
  anggotaB: [1, 3, 5, 7, 9],
}

const HIMPUNAN_BERIRISAN: DuaHimpunan = {
  labelA: 'Kelipatan 2 (1-12)',
  labelB: 'Kelipatan 3 (1-12)',
  anggotaA: [2, 4, 6, 8, 10, 12],
  anggotaB: [3, 6, 9, 12],
}

describe('rincikanHimpunan', () => {
  it('pasangan lepas: irisan kosong, jumlah naif = jumlah gabungan', () => {
    const r = rincikanHimpunan(HIMPUNAN_LEPAS)
    expect(r.hanyaA).toEqual([2, 4, 6, 8, 10])
    expect(r.hanyaB).toEqual([1, 3, 5, 7, 9])
    expect(r.keduanya).toEqual([])
    expect(r.ukuranIrisan).toBe(0)
    expect(r.jumlahNaif).toBe(10)
    expect(r.ukuranGabungan).toBe(10)
  })

  it('pasangan beririsan: jumlah naif salah, lebih besar dari gabungan sesungguhnya', () => {
    const r = rincikanHimpunan(HIMPUNAN_BERIRISAN)
    expect(r.hanyaA).toEqual([2, 4, 8, 10])
    expect(r.keduanya).toEqual([6, 12])
    expect(r.hanyaB).toEqual([3, 9])
    expect(r.ukuranA).toBe(6)
    expect(r.ukuranB).toBe(4)
    expect(r.ukuranIrisan).toBe(2)
    expect(r.jumlahNaif).toBe(10)
    expect(r.ukuranGabungan).toBe(8)
  })

  it('salah satu sisi kosong: gabungan = sisi lainnya, tanpa irisan', () => {
    const r = rincikanHimpunan({ labelA: 'A', labelB: 'B', anggotaA: [1, 2, 3], anggotaB: [] })
    expect(r.hanyaA).toEqual([1, 2, 3])
    expect(r.hanyaB).toEqual([])
    expect(r.ukuranIrisan).toBe(0)
    expect(r.ukuranGabungan).toBe(3)
    expect(r.jumlahNaif).toBe(3)
  })

  it('kedua sisi identik penuh: semuanya masuk keduanya', () => {
    const r = rincikanHimpunan({ labelA: 'A', labelB: 'B', anggotaA: [1, 2, 3], anggotaB: [1, 2, 3] })
    expect(r.hanyaA).toEqual([])
    expect(r.hanyaB).toEqual([])
    expect(r.keduanya).toEqual([1, 2, 3])
    expect(r.ukuranIrisan).toBe(3)
    expect(r.ukuranGabungan).toBe(3)
  })

  it('dedupe duplikat dalam satu sisi tidak menggandakan hitungan', () => {
    const r = rincikanHimpunan({ labelA: 'A', labelB: 'B', anggotaA: [2, 2, 4], anggotaB: [] })
    expect(r.ukuranA).toBe(2)
    expect(r.hanyaA).toEqual([2, 4])
  })
})

describe('wilayahAnggota', () => {
  const r = rincikanHimpunan(HIMPUNAN_BERIRISAN)

  it('anggota hanya A', () => {
    expect(wilayahAnggota(r, 2)).toBe('hanya-a')
  })

  it('anggota keduanya', () => {
    expect(wilayahAnggota(r, 6)).toBe('keduanya')
  })

  it('anggota hanya B', () => {
    expect(wilayahAnggota(r, 3)).toBe('hanya-b')
  })

  it('nilai di luar semesta -> undefined', () => {
    expect(wilayahAnggota(r, 999)).toBeUndefined()
  })
})
