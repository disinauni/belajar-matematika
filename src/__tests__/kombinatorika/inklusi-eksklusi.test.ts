import { describe, expect, it } from 'vitest'
import {
  SUKU, WILAYAH, gabungan, kaliDicacahOrde, kaliDicacahWilayah, nilaiSuku, periksaSusunan, periksaSymIE, periksaTahap, rumusInklusiEksklusi,
} from '../../kombinatorika/lib/inklusi-eksklusi.js'

// Klub: musik 12, olahraga 10, seni 8, pasangan 5/4/3, ketiganya 2 -> gabungan 20.
const KLUB = { 1: 5, 2: 4, 4: 3, 3: 3, 5: 2, 6: 1, 7: 2 }

describe('wilayah & suku (kom.C23)', () => {
  it('nilai suku klub: 12, 10, 8, 5, 4, 3, 2', () => expect(SUKU.map((t) => nilaiSuku(t, KLUB))).toEqual([12, 10, 8, 5, 4, 3, 2]))
  it('gabungan klub 20', () => expect(gabungan(KLUB)).toBe(20))
  it('rumus = gabungan untuk 200 susunan acak', () => {
    let s = 7
    const acak = () => ((s = (s * 1103515245 + 12345) % 2147483648), s % 10)
    for (let i = 0; i < 200; i++) {
      const w = Object.fromEntries(WILAYAH.map((r) => [r, acak()]))
      expect(rumusInklusiEksklusi(w)).toBe(gabungan(w))
    }
  })
  it('kali dicacah: tengah 3 -> 0 -> 1 sepanjang tahap', () => {
    expect(kaliDicacahWilayah(7, [1, 2, 4])).toBe(3)
    expect(kaliDicacahWilayah(7, [1, 2, 4, 3, 5, 6])).toBe(0)
    expect(kaliDicacahWilayah(7, SUKU)).toBe(1)
  })
  it('setelah semua suku, setiap wilayah tepat sekali', () => expect(WILAYAH.map((r) => kaliDicacahWilayah(r, SUKU))).toEqual([1, 1, 1, 1, 1, 1, 1]))
})

describe('kaliDicacahOrde (NUM empat himpunan)', () => {
  it('m = 3: 3, 0, 1', () => expect([1, 2, 3].map((j) => kaliDicacahOrde(3, j))).toEqual([3, 0, 1]))
  it('m = 4: 4, −2, 2, 1 -- sampai irisan-tiga masih 2', () => expect([1, 2, 3, 4].map((j) => kaliDicacahOrde(4, j))).toEqual([4, -2, 2, 1]))
})

describe('periksaTahap / periksaSusunan / periksaSymIE', () => {
  it('tabel benar', () => expect(periksaTahap({ tengah: [3, 0, 1], duaSaja: [2, 1, 1] })).toEqual([]))
  it('tengah setelah pasangan = 1 (salah kaprah) ditandai', () => expect(periksaTahap({ tengah: [3, 1, 1], duaSaja: [2, 1, 1] })).toEqual(['tengah-1']))
  it('susunan: gabungan 10 dengan tengah >= 1', () => {
    expect(periksaSusunan({ 1: 2, 2: 2, 4: 2, 3: 1, 5: 1, 6: 1, 7: 1 }, 10)).toBe(true)
    expect(periksaSusunan({ 1: 3, 2: 3, 4: 2, 3: 1, 5: 1, 6: 0, 7: 0 }, 10)).toBe(false)
  })
  it('SYM benar', () => expect(periksaSymIE('a + b + c - p - q - r + t').status).toBe('benar'))
  it('SYM irisan-tiga dikurangi', () => expect(periksaSymIE('a+b+c-p-q-r-t').status).toBe('irisan-tiga-dikurangi'))
  it('SYM irisan-tiga lupa', () => expect(periksaSymIE('a+b+c-(p+q+r)').status).toBe('irisan-tiga-lupa'))
  it('SYM atau eksklusif', () => expect(periksaSymIE('a+b+c').status).toBe('atau-eksklusif'))
  it('SYM lain', () => expect(periksaSymIE('a+b+c-p').status).toBe('tidak-setara'))
})
