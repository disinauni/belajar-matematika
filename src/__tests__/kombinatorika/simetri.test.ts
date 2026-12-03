import { describe, expect, it } from 'vitest'
import {
  buatSoalTripel,
  cocokTripel,
  generateHimpunan,
  indeksPasangan,
  komplemen,
  labelHimpunan,
  ujiSimetriTuntas,
} from '../../kombinatorika/lib/simetri.js'
import { hitungKombinasi } from '../../kombinatorika/lib/kelas-susunan.js'

describe('generateHimpunan (kom.C15)', () => {
  it('C(5,2): 10 himpunan, leksikografis', () => {
    const h = generateHimpunan(5, 2)
    expect(h).toHaveLength(10)
    expect(h[0]).toEqual([0, 1])
    expect(h[9]).toEqual([3, 4])
  })
  it('k=0 -> tepat satu himpunan kosong (C(n,0)=1, bukan 0)', () => expect(generateHimpunan(4, 0)).toEqual([[]]))
  it('k=n -> satu himpunan penuh', () => expect(generateHimpunan(3, 3)).toEqual([[0, 1, 2]]))
  it('degenerate -> []', () => {
    expect(generateHimpunan(3, 4)).toEqual([])
    expect(generateHimpunan(3, -1)).toEqual([])
  })
  it('= hitungKombinasi (C14, lewat pembagian) untuk semua 0<=k<=n<=8 -- dua sumber independen', () => {
    for (let n = 0; n <= 8; n++) for (let k = 0; k <= n; k++) expect(generateHimpunan(n, k).length).toBe(hitungKombinasi(n, k))
  })
})

describe('komplemen & labelHimpunan', () => {
  it('komplemen {1,3} di 5 = {0,2,4}', () => expect(komplemen([1, 3], 5)).toEqual([0, 2, 4]))
  it('label kosong = ∅', () => expect(labelHimpunan([], ['A'])).toBe('∅'))
  it('label {Ana, Cinta}', () => expect(labelHimpunan([0, 2], ['Ana', 'Budi', 'Cinta'])).toBe('{Ana, Cinta}'))
})

describe('indeksPasangan', () => {
  it('(5,2) adalah bijeksi ke 10 baris kanan', () => {
    const p = indeksPasangan(5, 2)
    expect(p).toHaveLength(10)
    expect(new Set(p).size).toBe(10)
    expect(p.every((i) => i >= 0 && i < 10)).toBe(true)
  })
  it('pasangan TIDAK selalu baris sejajar (harus dicari)', () => {
    const p = indeksPasangan(5, 2)
    expect(p.some((j, i) => j !== i)).toBe(true)
  })
  it('{0,1} berpasangan dengan {2,3,4} -- baris terakhir kanan', () => expect(indeksPasangan(5, 2)[0]).toBe(9))
  it('k=0 -> satu baris berpasangan dengan himpunan penuh', () => expect(indeksPasangan(4, 0)).toEqual([0]))
})

describe('ujiSimetriTuntas', () => {
  it('klaim C lolos di seluruh 45 pasangan n<=8', () => expect(ujiSimetriTuntas('C')).toEqual({ semuaBenar: true, diuji: 45, jumlahGagal: 0 }))
  it('klaim P runtuh; contoh non-tepi pertama (3,1): P(3,1)=3 ≠ P(3,2)=6', () => {
    const h = ujiSimetriTuntas('P')
    expect(h.semuaBenar).toBe(false)
    expect(h.contohGagal).toEqual({ n: 3, k: 1, kiri: 3, kanan: 6 })
  })
  it('klaim P gagal di 38 dari 45 pasangan -- lolos hanya saat 2k=n atau n=1 (dihitung silang dengan Python)', () => {
    expect(ujiSimetriTuntas('P').jumlahGagal).toBe(38)
  })
})

describe('COCOK tripel', () => {
  const tripel = [
    { id: 'a', notasiA: 'A1', notasiB: 'B1', verbal: 'V1' },
    { id: 'b', notasiA: 'A2', notasiB: 'B2', verbal: 'V2' },
    { id: 'c', notasiA: 'A3', notasiB: 'B3', verbal: 'V3' },
  ]
  it('tiap kolom memuat semua id', () => {
    const s = buatSoalTripel(tripel, 1)
    for (const kol of [s.a, s.b, s.v]) expect(kol.map((x) => x.id).sort()).toEqual(['a', 'b', 'c'])
  })
  it('deterministik per seed', () => expect(buatSoalTripel(tripel, 7)).toEqual(buatSoalTripel(tripel, 7)))
  it('cocok hanya kalau ketiganya sama', () => {
    expect(cocokTripel('a', 'a', 'a')).toBe(true)
    expect(cocokTripel('a', 'a', 'b')).toBe(false)
  })
})
