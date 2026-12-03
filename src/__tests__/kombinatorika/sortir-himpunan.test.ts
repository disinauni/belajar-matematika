import { describe, expect, it } from 'vitest'
import { rincikanHimpunan, wilayahAnggota } from '../../kombinatorika/lib/himpunan.js'
import { acakChipHimpunan, periksaSortirHimpunan } from '../../kombinatorika/lib/sortir-himpunan.js'
import type { PenempatanSortir } from '../../kombinatorika/lib/sortir-himpunan.js'
import type { WilayahHimpunan } from '../../kombinatorika/lib/himpunan.js'

const HIMPUNAN_BERIRISAN = {
  labelA: 'Kelipatan 2 (1-12)',
  labelB: 'Kelipatan 3 (1-12)',
  anggotaA: [2, 4, 6, 8, 10, 12],
  anggotaB: [3, 6, 9, 12],
}

const RINCIAN = rincikanHimpunan(HIMPUNAN_BERIRISAN)

describe('acakChipHimpunan', () => {
  it('seed sama menghasilkan urutan identik (deterministik)', () => {
    expect(acakChipHimpunan(RINCIAN, 42)).toEqual(acakChipHimpunan(RINCIAN, 42))
  })

  it('seed berbeda cenderung menghasilkan urutan berbeda', () => {
    expect(acakChipHimpunan(RINCIAN, 1)).not.toEqual(acakChipHimpunan(RINCIAN, 2))
  })

  it('hasil adalah permutasi -- multiset sama dengan rincian.gabungan', () => {
    const hasil = acakChipHimpunan(RINCIAN, 7)
    expect([...hasil].sort((a, b) => a - b)).toEqual([...RINCIAN.gabungan].sort((a, b) => a - b))
  })

  it('rincian dengan 1 anggota tidak berubah', () => {
    const satu = rincikanHimpunan({ labelA: 'A', labelB: 'B', anggotaA: [5], anggotaB: [] })
    expect(acakChipHimpunan(satu, 1)).toEqual([5])
  })

  it('rincian kosong tidak berubah', () => {
    const kosong = rincikanHimpunan({ labelA: 'A', labelB: 'B', anggotaA: [], anggotaB: [] })
    expect(acakChipHimpunan(kosong, 1)).toEqual([])
  })
})

function penempatanBenar(): Map<number, WilayahHimpunan> {
  const m = new Map<number, WilayahHimpunan>()
  for (const nilai of RINCIAN.gabungan) {
    const w = wilayahAnggota(RINCIAN, nilai)
    if (w) m.set(nilai, w)
  }
  return m
}

const rotasi: Record<WilayahHimpunan, WilayahHimpunan> = {
  'hanya-a': 'keduanya',
  keduanya: 'hanya-b',
  'hanya-b': 'hanya-a',
}

describe('periksaSortirHimpunan', () => {
  it('semua benar -> semuaBenar true', () => {
    const penempatan: PenempatanSortir = penempatanBenar()
    const hasil = periksaSortirHimpunan(penempatan, RINCIAN)
    expect(hasil.semuaBenar).toBe(true)
    expect(hasil.jumlahBenar).toBe(hasil.jumlahTotal)
    expect(hasil.jumlahTotal).toBe(8)
  })

  it('semua salah (rotasi bin) -> jumlahBenar 0', () => {
    const penempatan = new Map<number, WilayahHimpunan>()
    for (const nilai of RINCIAN.gabungan) {
      const benar = wilayahAnggota(RINCIAN, nilai)
      if (benar) penempatan.set(nilai, rotasi[benar])
    }
    const hasil = periksaSortirHimpunan(penempatan, RINCIAN)
    expect(hasil.semuaBenar).toBe(false)
    expect(hasil.jumlahBenar).toBe(0)
  })

  it('sebagian benar (1 salah dari 8)', () => {
    const penempatan = penempatanBenar()
    const pertama = RINCIAN.gabungan[0] as number
    const benarPertama = wilayahAnggota(RINCIAN, pertama) as WilayahHimpunan
    penempatan.set(pertama, rotasi[benarPertama])
    const hasil = periksaSortirHimpunan(penempatan, RINCIAN)
    expect(hasil.semuaBenar).toBe(false)
    expect(hasil.jumlahBenar).toBe(7)
  })

  it('peta tak lengkap (satu anggota belum ditempatkan) -> semuaBenar false', () => {
    const penempatan = penempatanBenar()
    const terakhir = RINCIAN.gabungan[RINCIAN.gabungan.length - 1] as number
    penempatan.delete(terakhir)
    const hasil = periksaSortirHimpunan(penempatan, RINCIAN)
    expect(hasil.semuaBenar).toBe(false)
  })
})
