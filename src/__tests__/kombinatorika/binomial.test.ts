import { describe, expect, it } from 'vitest'
import { jabarkanPenuh, kataDariPilihan, kumpulkanSuku, periksaNumBinomial, periksaPilihanKurung, periksaSymBinomial, sudahDijabarkan } from '../../kombinatorika/lib/binomial.js'
import { barisPascal } from '../../kombinatorika/lib/pascal.js'

describe('jabarkan & kumpulkan (kom.C22)', () => {
  it('(a+b)^3: 8 suku tanpa digabung', () => expect(jabarkanPenuh(3)).toEqual(['aaa', 'aab', 'aba', 'abb', 'baa', 'bab', 'bba', 'bbb']))
  it('kelompok (a+b)^3: 1, 3, 3, 1', () => expect(kumpulkanSuku(3).map((g) => g.kata.length)).toEqual([1, 3, 3, 1]))
  it('cacah anggota kelompok = baris Pascal (dihitung dari P/k!, bukan dari segitiga) untuk n <= 8', () => {
    for (let n = 0; n <= 8; n++) expect(kumpulkanSuku(n).map((g) => g.kata.length)).toEqual(barisPascal(n))
  })
})

describe('STRUK pilihan kurung', () => {
  it('kurung 1 dan 3 menyumbang b -> abab', () => expect(kataDariPilihan([1, 3], 4)).toBe('abab'))
  it('status baru / sudah-ada / ukuran-salah', () => {
    expect(periksaPilihanKurung([0, 1], 2, [], 4)).toBe('baru')
    expect(periksaPilihanKurung([1, 0], 2, ['bbaa'], 4)).toBe('sudah-ada')
    expect(periksaPilihanKurung([0], 2, [], 4)).toBe('ukuran-salah')
  })
})

describe('periksaSymBinomial', () => {
  it('jabaran (a+b)^4 benar', () => expect(periksaSymBinomial('a^4 + 4a^3 b + 6a^2 b^2 + 4a b^3 + b^4', 4).status).toBe('benar'))
  it('urutan suku bebas', () => expect(periksaSymBinomial('b^4 + 4ab^3 + 6a^2b^2 + 4a^3b + a^4', 4).status).toBe('benar'))
  it('menyalin (a+b)^4 -> belum dijabarkan', () => expect(periksaSymBinomial('(a+b)^4', 4).status).toBe('belum-dijabarkan'))
  it('(a+b)^2(a+b)^2 -> belum dijabarkan', () => expect(periksaSymBinomial('(a+b)^2 (a+b)^2', 4).status).toBe('belum-dijabarkan'))
  it('a^4 + b^4 -> ilusi linear', () => expect(periksaSymBinomial('a^4 + b^4', 4).status).toBe('ilusi-linear'))
  it('koefisien salah -> tidak setara', () => expect(periksaSymBinomial('a^4 + 4a^3 b + 4a^2 b^2 + 4a b^3 + b^4', 4).status).toBe('tidak-setara'))
  it('peubah lain', () => expect(periksaSymBinomial('x^4', 4).status).toBe('peubah-asing'))
})

describe('sudahDijabarkan & periksaNumBinomial', () => {
  it('2ab - b^2 dijabarkan; 2a(a+b) belum', () => {
    expect(sudahDijabarkan('2ab - b^2')).toBe(true)
    expect(sudahDijabarkan('2a(a+b)')).toBe(false)
  })
  it('koefisien a^5 b^2 di (a+b)^7 = 21; 35 / 7 = geser satu', () => {
    expect(periksaNumBinomial(21, 7, 2)).toBe('benar')
    expect(periksaNumBinomial(35, 7, 2)).toBe('geser-satu')
    expect(periksaNumBinomial(7, 7, 2)).toBe('geser-satu')
    expect(periksaNumBinomial(10, 7, 2)).toBe('salah')
  })
})
