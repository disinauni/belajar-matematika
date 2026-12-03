import { describe, expect, it } from 'vitest'
import {
  buatSoalCocokIdentitas,
  hitungBarisEfektif,
  kelompokkanIdentitas,
  kunciEfektif,
  labelEfektif,
  semuaPasanganCocokIdentitas,
} from '../../kombinatorika/lib/identitas.js'
import { generateSemuaKombinasi } from '../../kombinatorika/lib/generate-kombinasi.js'
import type { Kategori, Kombinasi } from '../../kombinatorika/lib/types.js'
import type { PasanganIdentitas } from '../../kombinatorika/lib/identitas.js'

const kategoriC01: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

const kategoriManip: readonly Kategori[] = [
  { label: 'Warna Kotak', options: ['Merah', 'Biru'] },
  { label: 'Motif Pita', options: ['Polkadot', 'Garis', 'Bunga', 'Polos', 'Bintang'] },
  { label: 'Jenis Label', options: ['Bulat', 'Persegi'] },
]

describe('hitungBarisEfektif', () => {
  it('kategori C01 semua bernama = 6', () => {
    expect(hitungBarisEfektif(kategoriC01, [true, true])).toBe(6)
  })

  it('kategori C01 kemeja tak bernama = 3', () => {
    expect(hitungBarisEfektif(kategoriC01, [false, true])).toBe(3)
  })

  it('produk kosong (kategori=[]) = 1', () => {
    expect(hitungBarisEfektif([], [])).toBe(1)
  })

  it('bernama pendek dari kategori -- default true untuk sisanya', () => {
    expect(hitungBarisEfektif(kategoriC01, [])).toBe(6)
    expect(hitungBarisEfektif(kategoriC01, [false])).toBe(3)
  })

  describe('tabel 8-baris dataset MANIP (2x5x2=20 baseline)', () => {
    const kasus: ReadonlyArray<readonly [string, readonly boolean[], number]> = [
      ['semua bernama', [true, true, true], 20],
      ['Warna Kotak off saja', [false, true, true], 10],
      ['Motif Pita off saja', [true, false, true], 4],
      ['Jenis Label off saja', [true, true, false], 10],
      ['Warna Kotak + Motif Pita off', [false, false, true], 2],
      ['Warna Kotak + Jenis Label off', [false, true, false], 5],
      ['Motif Pita + Jenis Label off', [true, false, false], 2],
      ['semua off', [false, false, false], 1],
    ]
    for (const [nama, bernama, expected] of kasus) {
      it(`${nama} -> ${expected}`, () => {
        expect(hitungBarisEfektif(kategoriManip, bernama)).toBe(expected)
      })
    }
  })
})

describe('kunciEfektif', () => {
  it('kombinasi sama + bernama sama -> kunci sama', () => {
    const k: Kombinasi = [0, 1]
    expect(kunciEfektif(k, [true, true])).toBe(kunciEfektif([0, 1], [true, true]))
  })

  it('kategori tak bernama -> kunci sama meski indeks beda', () => {
    expect(kunciEfektif([0, 1], [false, true])).toBe(kunciEfektif([1, 1], [false, true]))
  })

  it('kategori bernama -> indeks beda menghasilkan kunci beda', () => {
    expect(kunciEfektif([0, 1], [true, true])).not.toBe(kunciEfektif([1, 1], [true, true]))
  })
})

describe('labelEfektif', () => {
  it('semua bernama -> label opsi asli', () => {
    expect(labelEfektif([0, 0], kategoriC01, [true, true])).toBe('Merah + Hitam')
  })

  it('kemeja tak bernama -> placeholder label kategori', () => {
    expect(labelEfektif([0, 0], kategoriC01, [false, true])).toBe('Kemeja + Hitam')
    expect(labelEfektif([1, 0], kategoriC01, [false, true])).toBe('Kemeja + Hitam')
  })

  it('indeks di luar jangkauan -> "?" defensif', () => {
    expect(labelEfektif([99, 0], kategoriC01, [true, true])).toBe('? + Hitam')
  })

  it('kategori lebih pendek dari kombinasi -> "?" defensif', () => {
    expect(labelEfektif([0, 0, 0], kategoriC01, [true, true, true])).toBe('Merah + Hitam + ?')
  })
})

describe('kelompokkanIdentitas', () => {
  const semua = generateSemuaKombinasi(kategoriC01)
  const list = Array.isArray(semua) ? semua : []

  it('semua bernama -> 6 grup, masing-masing 1 anggota', () => {
    const grup = kelompokkanIdentitas(list, kategoriC01, [true, true])
    expect(grup).toHaveLength(6)
    for (const g of grup) expect(g.anggota).toHaveLength(1)
  })

  it('kemeja tak bernama -> 3 grup, masing-masing 2 anggota', () => {
    const grup = kelompokkanIdentitas(list, kategoriC01, [false, true])
    expect(grup).toHaveLength(3)
    for (const g of grup) expect(g.anggota).toHaveLength(2)
    expect(grup.map((g) => g.labelEfektif)).toEqual(['Kemeja + Hitam', 'Kemeja + Coklat', 'Kemeja + Abu-abu'])
  })

  it('semuaKombinasi kosong -> array kosong', () => {
    expect(kelompokkanIdentitas([], kategoriC01, [true, true])).toEqual([])
  })
})

describe('buatSoalCocokIdentitas / semuaPasanganCocokIdentitas', () => {
  const pasangan: readonly PasanganIdentitas[] = [
    { id: 'a', situasi: 'Situasi A', verdict: 'Verdict A' },
    { id: 'b', situasi: 'Situasi B', verdict: 'Verdict B' },
    { id: 'c', situasi: 'Situasi C', verdict: 'Verdict C' },
  ]

  it('panjang situasi dan verdict sama dengan jumlah pasangan', () => {
    const soal = buatSoalCocokIdentitas(pasangan, 1)
    expect(soal.situasi).toHaveLength(3)
    expect(soal.verdict).toHaveLength(3)
  })

  it('shuffle deterministik per-seed', () => {
    const soal1 = buatSoalCocokIdentitas(pasangan, 42)
    const soal2 = buatSoalCocokIdentitas(pasangan, 42)
    expect(soal1.situasi.map((s) => s.id)).toEqual(soal2.situasi.map((s) => s.id))
    expect(soal1.verdict.map((v) => v.id)).toEqual(soal2.verdict.map((v) => v.id))
  })

  it('selesai iff semua id terkunci', () => {
    expect(semuaPasanganCocokIdentitas(pasangan, new Set())).toBe(false)
    expect(semuaPasanganCocokIdentitas(pasangan, new Set(['a', 'b']))).toBe(false)
    expect(semuaPasanganCocokIdentitas(pasangan, new Set(['a', 'b', 'c']))).toBe(true)
  })

  it('pasangan kosong -> tidak pernah selesai', () => {
    expect(semuaPasanganCocokIdentitas([], new Set())).toBe(false)
  })
})
