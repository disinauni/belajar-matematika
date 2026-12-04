import { describe, expect, it } from 'vitest'
import { periksaBuktiAljabar, periksaSymPascal } from '../../kombinatorika/lib/dua-bukti.js'

describe('periksaSymPascal (kom.C21)', () => {
  it('bentuk satu pecahan berpenyebut k!(n-k)! diterima', () =>
    expect(periksaSymPascal('((n-1)! k + (n-1)! (n-k))/(k!(n-k)!)').status).toBe('benar'))
  it('bentuk sederhana n!/(k!(n-k)!) diterima', () => expect(periksaSymPascal('n!/(k!(n-k)!)').status).toBe('benar'))
  it('menyalin dua pecahan mentahnya: tak bermakna di tepi (k = 0 atau k = n)', () => {
    const h = periksaSymPascal('(n-1)!/((k-1)!(n-k)!) + (n-1)!/(k!(n-1-k)!)')
    expect(h.status).toBe('tepi-tak-bermakna')
    expect([0, h.hasil.titikGagal?.n]).toContain(h.hasil.titikGagal?.k)
  })
  it('lupa faktor k dan (n-k) di pembilang: tidak setara', () =>
    expect(periksaSymPascal('((n-1)! + (n-1)!)/(k!(n-k)!)').status).toBe('tidak-setara'))
  it('peubah lain ditolak', () => expect(periksaSymPascal('m!/(k!(m-k)!)').status).toBe('peubah-asing'))
  it('input rusak', () => expect(periksaSymPascal('n!/(').status).toBe('tak-terbaca'))
})

describe('periksaBuktiAljabar', () => {
  it('urutan benar', () => expect(periksaBuktiAljabar(['syarat', 'tulis', 'samakan', 'jumlah', 'simpul'])).toBe('benar'))
  it('tanpa syarat 1 <= k <= n-1 -> kurang', () => expect(periksaBuktiAljabar(['tulis', 'samakan', 'jumlah', 'simpul'])).toBe('kurang'))
  it('cek numerik -> pengecoh', () => expect(periksaBuktiAljabar(['syarat', 'tulis', 'cek-numerik', 'simpul'])).toBe('ada-pengecoh'))
  it('urutan tertukar', () => expect(periksaBuktiAljabar(['syarat', 'samakan', 'tulis', 'jumlah', 'simpul'])).toBe('urutan-salah'))
})
