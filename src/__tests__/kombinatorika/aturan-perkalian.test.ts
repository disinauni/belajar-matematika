import { describe, expect, it } from 'vitest'
import { hitungTotalPerkalian } from '../../kombinatorika/lib/aturan-perkalian.js'
import { generateSemuaKombinasi } from '../../kombinatorika/lib/generate-kombinasi.js'
import { isBatasTuntasTerlampaui } from '../../kombinatorika/lib/types.js'
import type { Kategori } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

const KEMEJA_TIGA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru', 'Hijau'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

describe('hitungTotalPerkalian', () => {
  it('kategori kosong menghasilkan 1 (product identity)', () => {
    expect(hitungTotalPerkalian([])).toBe(1)
  })

  it('satu kategori menghasilkan panjang opsinya', () => {
    expect(hitungTotalPerkalian([{ label: 'Warna', options: ['Merah', 'Biru', 'Hijau'] }])).toBe(3)
  })

  it('kemeja(2) x celana(3) = 6', () => {
    expect(hitungTotalPerkalian(KEMEJA_CELANA)).toBe(6)
  })

  it('kemeja(3) x celana(3) = 9 -- skenario PRED kom.C03', () => {
    expect(hitungTotalPerkalian(KEMEJA_TIGA_CELANA)).toBe(9)
  })

  it('sama dengan panjang generateSemuaKombinasi untuk kedua skenario', () => {
    const a = generateSemuaKombinasi(KEMEJA_CELANA)
    const b = generateSemuaKombinasi(KEMEJA_TIGA_CELANA)
    if (isBatasTuntasTerlampaui(a) || isBatasTuntasTerlampaui(b)) throw new Error('unexpected')
    expect(hitungTotalPerkalian(KEMEJA_CELANA)).toBe(a.length)
    expect(hitungTotalPerkalian(KEMEJA_TIGA_CELANA)).toBe(b.length)
  })
})
