import { describe, expect, it } from 'vitest'
import {
  bangunPohonDenganPengembalian,
  bangunPohonTanpaPengembalian,
  hitungDenganPengembalian,
  hitungTanpaPengembalian,
  ujiKesetaraanTuntas,
} from '../../kombinatorika/lib/pengambilan.js'

describe('hitungDenganPengembalian', () => {
  it('n=4,k=2 -> 16', () => {
    expect(hitungDenganPengembalian({ n: 4, k: 2 })).toBe(16)
  })
  it('n=5,k=3 -> 125', () => {
    expect(hitungDenganPengembalian({ n: 5, k: 3 })).toBe(125)
  })
  it('n=10,k=3 -> 1000', () => {
    expect(hitungDenganPengembalian({ n: 10, k: 3 })).toBe(1000)
  })
})

describe('hitungTanpaPengembalian', () => {
  it('n=4,k=2 -> 12', () => {
    expect(hitungTanpaPengembalian({ n: 4, k: 2 })).toBe(12)
  })
  it('n=5,k=3 -> 60', () => {
    expect(hitungTanpaPengembalian({ n: 5, k: 3 })).toBe(60)
  })
  it('n=10,k=3 -> 720', () => {
    expect(hitungTanpaPengembalian({ n: 10, k: 3 })).toBe(720)
  })
  it('k>n -> 0, tidak crash', () => {
    expect(hitungTanpaPengembalian({ n: 3, k: 5 })).toBe(0)
  })
})

describe('bangunPohonDenganPengembalian', () => {
  it('n=4,k=2: akar 4 cabang, tiap cabang 4 anak, jumlahDaun=16', () => {
    const pohon = bangunPohonDenganPengembalian({ n: 4, k: 2 })
    expect(pohon.anak).toHaveLength(4)
    expect(pohon.jumlahDaun).toBe(16)
    for (const cabang of pohon.anak) {
      if (cabang.kind !== 'cabang') throw new Error('expected cabang')
      expect(cabang.anak).toHaveLength(4)
    }
  })

  it('n=2,k=2: PUNYA daun berupa pengulangan (Bola 1, Bola 1) -- membuktikan beda dari builder tanpa-pengembalian', () => {
    const pohon = bangunPohonDenganPengembalian({ n: 2, k: 2 })
    const semuaLabel = pohon.anak.flatMap((c) => (c.kind === 'cabang' ? c.anak.map((d) => (d.kind === 'daun' ? d.label : '')) : []))
    expect(semuaLabel).toContain('Bola 1, Bola 1')
  })
})

describe('bangunPohonTanpaPengembalian', () => {
  it('n=4,k=2: akar 4 cabang, tiap cabang 3 anak (bukan 4), jumlahDaun=12', () => {
    const pohon = bangunPohonTanpaPengembalian({ n: 4, k: 2 })
    expect(pohon.anak).toHaveLength(4)
    expect(pohon.jumlahDaun).toBe(12)
    for (const cabang of pohon.anak) {
      if (cabang.kind !== 'cabang') throw new Error('expected cabang')
      expect(cabang.anak).toHaveLength(3)
    }
  })

  it('k>n: anak kosong, jumlahDaun=0, tidak crash', () => {
    const pohon = bangunPohonTanpaPengembalian({ n: 3, k: 5 })
    expect(pohon.anak).toEqual([])
    expect(pohon.jumlahDaun).toBe(0)
  })

  it('tidak ada daun yang menyebut bola sama dua kali dalam satu label', () => {
    const pohon = bangunPohonTanpaPengembalian({ n: 4, k: 2 })
    const semuaLabel = pohon.anak.flatMap((c) => (c.kind === 'cabang' ? c.anak.map((d) => (d.kind === 'daun' ? d.label : '')) : []))
    for (const label of semuaLabel) {
      const [a, b] = label.split(', ')
      expect(a).not.toBe(b)
    }
  })
})

describe('ujiKesetaraanTuntas', () => {
  it('k=2, batasN=8 -> semuaBerbeda true, tidak ada contoh sama', () => {
    const hasil = ujiKesetaraanTuntas(2, 8)
    expect(hasil.semuaBerbeda).toBe(true)
    expect(hasil.diuji).toBe(8)
    expect(hasil.contohSama).toBeUndefined()
  })

  it('k=1 -> semuaBerbeda false (kasus degenerate, guard "tidak di-hardcode true")', () => {
    const hasil = ujiKesetaraanTuntas(1, 8)
    expect(hasil.semuaBerbeda).toBe(false)
    expect(hasil.contohSama).toBe(1)
  })

  it('k=2, batasN=1: tetap semuaBerbeda true (edge batasN kecil)', () => {
    const hasil = ujiKesetaraanTuntas(2, 1)
    expect(hasil.semuaBerbeda).toBe(true)
    expect(hasil.diuji).toBe(1)
  })
})
