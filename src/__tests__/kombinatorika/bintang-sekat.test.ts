import { describe, expect, it } from 'vitest'
import {
  dariDeret, geserSekat, keDeret, periksaArgumenBintang, periksaSymBintang, semuaDeret, semuaMinimalSatu, semuaPembagian, ujiSekatTuntas,
} from '../../kombinatorika/lib/bintang-sekat.js'
import { hitungKombinasi } from '../../kombinatorika/lib/kelas-susunan.js'

describe('pembagian & deret (kom.C25)', () => {
  it('cacah pembagian = C(n+k-1,k) untuk n<=6,k<=6', () => {
    for (let n = 1; n <= 6; n++) for (let k = 0; k <= 6; k++) expect(semuaPembagian(n, k)).toHaveLength(hitungKombinasi(n + k - 1, k))
  })
  it('keDeret/dariDeret saling balik', () => {
    for (const p of semuaPembagian(3, 5)) expect(dariDeret(keDeret(p))).toEqual(p)
    expect(keDeret([2, 0, 3]).join('')).toBe('**||***')
  })
  it('deret selalu k bintang + n-1 sekat', () => {
    const d = keDeret([1, 2, 0, 4])
    expect(d.filter((s) => s === '*')).toHaveLength(7)
    expect(d.filter((s) => s === '|')).toHaveLength(3)
  })
  it('semuaDeret', () => expect(semuaDeret(2, 2)).toHaveLength(6))
  it('geser sekat hanya bertukar dengan bintang', () => {
    const d = keDeret([2, 0, 3]) // **||***
    expect(geserSekat(d, 0, 1).join('')).toBe('**||***') // terhalang sekat kedua
    expect(geserSekat(d, 0, -1).join('')).toBe('*|*|***')
    expect(geserSekat(d, 1, 1).join('')).toBe('**|*|**')
  })
  it('minimal satu', () => {
    expect(semuaMinimalSatu(keDeret([1, 2, 4]))).toBe(true)
    expect(semuaMinimalSatu(keDeret([0, 3, 4]))).toBe(false)
  })
})

describe('ujiSekatTuntas', () => {
  it('n-1 sekat lolos tuntas dan rumus cocok', () => {
    const h = ujiSekatTuntas('n-1')
    expect(h.lolos).toBe(true)
    expect(h.rumusCocok).toBe(true)
    expect(h.kasus).toBe(42)
  })
  it.each(['n', 'k', 'k-1'] as const)('%s sekat gagal dengan contoh n,k >= 2', (a) => {
    const h = ujiSekatTuntas(a)
    expect(h.lolos).toBe(false)
    expect(h.contoh!.n).toBeGreaterThanOrEqual(2)
    expect(h.contoh!.k).toBeGreaterThanOrEqual(2)
    expect(h.contoh!.pembagian).not.toBe(h.contoh!.deret)
  })
})

describe('periksaArgumenBintang', () => {
  it('benar (dua urutan)', () => {
    expect(periksaArgumenBintang(['tulis', 'hitung', 'balik', 'posisi', 'simpul'])).toBe('benar')
    expect(periksaArgumenBintang(['tulis', 'balik', 'hitung', 'posisi', 'simpul'])).toBe('benar')
  })
  it('pengecoh sekat-n', () => expect(periksaArgumenBintang(['tulis', 'sekat-n', 'balik', 'posisi', 'simpul'])).toBe('ada-pengecoh'))
  it('kurang', () => expect(periksaArgumenBintang(['tulis', 'posisi', 'simpul'])).toBe('kurang'))
  it('urutan salah', () => expect(periksaArgumenBintang(['simpul', 'tulis', 'hitung', 'balik', 'posisi'])).toBe('urutan-salah'))
})

describe('periksaSymBintang', () => {
  it('benar, termasuk bentuk simetrinya', () => {
    expect(periksaSymBintang('(n+k-1)!/(k!(n-1)!)').status).toBe('benar')
    expect(periksaSymBintang('(n+k-1)!/((n-1)!*k!)').status).toBe('benar')
  })
  it('tertukar', () => expect(periksaSymBintang('(n+k-1)!/(n!(k-1)!)').status).toBe('tertukar'))
  it('lupa minus satu', () => expect(periksaSymBintang('(n+k)!/(n!k!)').status).toBe('lupa-minus-satu'))
  it('kombinasi biasa', () => expect(periksaSymBintang('n!/(k!(n-k)!)').status).toBe('tanpa-ulang'))
  it('urutan penting', () => expect(periksaSymBintang('n^k').status).toBe('urutan-penting'))
  it('tidak setara', () => expect(periksaSymBintang('n+k').status).toBe('tidak-setara'))
  it('peubah asing', () => expect(periksaSymBintang('m+k').status).toBe('peubah-asing'))
})
