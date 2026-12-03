import { describe, expect, it } from 'vitest'
import { acakLangkah, periksaUrutanStruk } from '../../kombinatorika/lib/struk-langkah.js'
import type { LangkahStruk } from '../../kombinatorika/lib/struk-langkah.js'

const TIGA: readonly LangkahStruk[] = [
  { id: 'roti', label: 'Pilih roti (2 pilihan)' },
  { id: 'topping', label: 'Pilih topping (3 pilihan)' },
  { id: 'minuman', label: 'Pilih minuman (2 pilihan)' },
]

describe('acakLangkah', () => {
  it('seed sama menghasilkan urutan identik (deterministik)', () => {
    expect(acakLangkah(TIGA, 42)).toEqual(acakLangkah(TIGA, 42))
  })

  it('seed berbeda cenderung menghasilkan urutan berbeda', () => {
    expect(acakLangkah(TIGA, 1)).not.toEqual(acakLangkah(TIGA, 2))
  })

  it('hasil adalah permutasi -- multiset id sama dengan input', () => {
    const hasil = acakLangkah(TIGA, 7)
    expect(new Set(hasil.map((l) => l.id))).toEqual(new Set(TIGA.map((l) => l.id)))
    expect(hasil).toHaveLength(TIGA.length)
  })

  it('input 1 item tidak berubah', () => {
    const satu: readonly LangkahStruk[] = [{ id: 'x', label: 'X' }]
    expect(acakLangkah(satu, 1)).toEqual(satu)
  })

  it('input kosong tidak berubah', () => {
    expect(acakLangkah([], 1)).toEqual([])
  })
})

describe('periksaUrutanStruk', () => {
  it('urutan benar -> true', () => {
    expect(periksaUrutanStruk(['roti', 'topping', 'minuman'], TIGA)).toBe(true)
  })

  it('urutan terbalik -> false', () => {
    expect(periksaUrutanStruk(['minuman', 'topping', 'roti'], TIGA)).toBe(false)
  })

  it('satu-tukar (dua elemen tertukar) -> false', () => {
    expect(periksaUrutanStruk(['topping', 'roti', 'minuman'], TIGA)).toBe(false)
  })

  it('panjang salah (terlalu sedikit) -> false', () => {
    expect(periksaUrutanStruk(['roti', 'topping'], TIGA)).toBe(false)
  })

  it('panjang salah (terlalu banyak) -> false', () => {
    expect(periksaUrutanStruk(['roti', 'topping', 'minuman', 'ekstra'], TIGA)).toBe(false)
  })

  it('kosong-kosong -> true (vakum)', () => {
    expect(periksaUrutanStruk([], [])).toBe(true)
  })
})
