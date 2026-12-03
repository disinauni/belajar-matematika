import { describe, expect, it } from 'vitest'
import {
  acakKursi,
  bangunPohonLengkap,
  bangunPohonUrutan,
  hitungSimpulTerlarang,
  hitungTotalBerbatasan,
  kumpulkanCabangPadaLevel,
  periksaPemangkasan,
  periksaUrutanKursi,
} from '../../kombinatorika/lib/pembatasan.js'
import type { Pembatasan } from '../../kombinatorika/lib/pembatasan.js'

const P: Pembatasan = {
  orang: ['Ani', 'Budi', 'Cici'],
  kursi: ['Kiri', 'Tengah', 'Kanan'],
  orangTerlarang: 'Ani',
  kursiTerlarang: 'Kanan',
}

describe('hitungTotalBerbatasan', () => {
  it('n=3 -> 4', () => {
    expect(hitungTotalBerbatasan(P)).toBe(4)
  })

  it('n=4 -> 18', () => {
    const p4: Pembatasan = { orang: ['A', 'B', 'C', 'D'], kursi: ['1', '2', '3', '4'], orangTerlarang: 'A', kursiTerlarang: '1' }
    expect(hitungTotalBerbatasan(p4)).toBe(18)
  })
})

describe('bangunPohonUrutan', () => {
  it('Kanan pertama: root 3 anak (2 cabang hidup + 1 cabang terlarang), jumlahDaun=4', () => {
    const pohon = bangunPohonUrutan(P, ['Kanan', 'Kiri', 'Tengah'])
    expect(pohon.anak).toHaveLength(3)
    expect(pohon.jumlahDaun).toBe(4)
    expect(hitungSimpulTerlarang(pohon)).toBe(1)

    const terlarang = pohon.anak.filter((n) => n.terlarang)
    expect(terlarang).toHaveLength(1)
    const satuTerlarang = terlarang[0]
    if (satuTerlarang?.kind !== 'cabang') throw new Error('expected cabang')
    expect(satuTerlarang.labelOpsi).toBe('Ani')
    expect(satuTerlarang.anak).toEqual([])

    const hidup = pohon.anak.filter((n) => !n.terlarang)
    expect(hidup).toHaveLength(2)
    for (const cabang of hidup) {
      if (cabang.kind !== 'cabang') throw new Error('expected cabang')
      expect(cabang.anak).toHaveLength(2) // level Kiri/Tengah, seragam
      for (const anak2 of cabang.anak) {
        if (anak2.kind !== 'cabang') throw new Error('expected cabang')
        expect(anak2.anak).toHaveLength(1) // level terakhir seragam
      }
    }
  })

  it('Kanan terakhir: jumlahDaun=4, 2 simpul terlarang berupa DAUN (bukan cabang)', () => {
    const pohon = bangunPohonUrutan(P, ['Kiri', 'Tengah', 'Kanan'])
    expect(pohon.jumlahDaun).toBe(4)
    expect(hitungSimpulTerlarang(pohon)).toBe(2)

    const cariDaunTerlarang = (nodes: typeof pohon.anak): boolean[] => {
      const hasil: boolean[] = []
      for (const n of nodes) {
        if (n.kind === 'daun' && n.terlarang) hasil.push(true)
        if (n.kind === 'cabang') hasil.push(...cariDaunTerlarang(n.anak))
      }
      return hasil
    }
    expect(cariDaunTerlarang(pohon.anak)).toHaveLength(2)
  })

  it('Kanan di tengah (non-degenerate): 2 simpul terlarang berupa CABANG, minimal satu punya saudara hidup', () => {
    const pohon = bangunPohonUrutan(P, ['Kiri', 'Kanan', 'Tengah'])
    expect(pohon.jumlahDaun).toBe(4)
    expect(hitungSimpulTerlarang(pohon)).toBe(2)

    let adaSaudaraHidup = false
    for (const levelSatu of pohon.anak) {
      if (levelSatu.kind !== 'cabang') continue
      const adaTerlarang = levelSatu.anak.some((n) => n.terlarang)
      const adaHidup = levelSatu.anak.some((n) => !n.terlarang)
      if (adaTerlarang && adaHidup) adaSaudaraHidup = true
      for (const n of levelSatu.anak) {
        if (n.terlarang) expect(n.kind).toBe('cabang')
      }
    }
    expect(adaSaudaraHidup).toBe(true)
  })
})

describe('bangunPohonLengkap', () => {
  it('6 daun total, nol terlarang di seluruh pohon', () => {
    const pohon = bangunPohonLengkap(P, ['Kiri', 'Kanan', 'Tengah'])
    expect(pohon.jumlahDaun).toBe(6)
    expect(hitungSimpulTerlarang(pohon)).toBe(0)
  })
})

describe('kumpulkanCabangPadaLevel', () => {
  it('6 titik di level Kanan (level 1, urutan Kiri-Kanan-Tengah), tepat 2 terlarang', () => {
    const pohon = bangunPohonLengkap(P, ['Kiri', 'Kanan', 'Tengah'])
    const titik = kumpulkanCabangPadaLevel(pohon, 1, P)
    expect(titik).toHaveLength(6)
    const terlarang = titik.filter((t) => t.terlarang)
    expect(terlarang).toHaveLength(2)
    for (const t of terlarang) expect(t.labelOpsi).toBe('Ani')
  })
})

describe('periksaPemangkasan', () => {
  const pohon = bangunPohonLengkap(P, ['Kiri', 'Kanan', 'Tengah'])
  const titik = kumpulkanCabangPadaLevel(pohon, 1, P)
  const kunciTerlarang = titik.filter((t) => t.terlarang).map((t) => t.pathKey)

  it('menandai tepat yang benar -> semuaBenar true', () => {
    const hasil = periksaPemangkasan(titik, new Set(kunciTerlarang))
    expect(hasil.semuaBenar).toBe(true)
    expect(hasil.jumlahBenar).toBe(hasil.jumlahTotal)
  })

  it('kurang satu tanda -> jumlahBenar turun', () => {
    const kurang = new Set(kunciTerlarang.slice(0, 1))
    const hasil = periksaPemangkasan(titik, kurang)
    expect(hasil.semuaBenar).toBe(false)
    expect(hasil.jumlahBenar).toBe(titik.length - 1)
  })

  it('menandai cabang SAH sebagai terlarang juga salah (bukan boleh kelebihan hati-hati)', () => {
    const cabangSah = titik.find((t) => !t.terlarang)?.pathKey as string
    const berlebihan = new Set([...kunciTerlarang, cabangSah])
    const hasil = periksaPemangkasan(titik, berlebihan)
    expect(hasil.semuaBenar).toBe(false)
    expect(hasil.jumlahBenar).toBe(titik.length - 1)
  })
})

describe('acakKursi', () => {
  it('seed sama menghasilkan urutan identik (deterministik)', () => {
    expect(acakKursi(P.kursi, 42)).toEqual(acakKursi(P.kursi, 42))
  })

  it('hasil adalah permutasi -- multiset sama dengan input', () => {
    const hasil = acakKursi(P.kursi, 7)
    expect([...hasil].sort()).toEqual([...P.kursi].sort())
  })
})

describe('periksaUrutanKursi', () => {
  it('Kanan pertama, sisanya urutan apapun -> true', () => {
    expect(periksaUrutanKursi(['Kanan', 'Kiri', 'Tengah'], P)).toBe(true)
    expect(periksaUrutanKursi(['Kanan', 'Tengah', 'Kiri'], P)).toBe(true)
  })

  it('Kanan bukan pertama -> false', () => {
    expect(periksaUrutanKursi(['Kiri', 'Tengah', 'Kanan'], P)).toBe(false)
  })

  it('panjang salah (multiset tak valid) -> false, tidak throw', () => {
    expect(periksaUrutanKursi(['Kanan', 'Kanan'], P)).toBe(false)
  })
})
