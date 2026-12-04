import { describe, expect, it } from 'vitest'
import { adaGanda, cariPenyangkal, isiSarang, periksaArgumenMerpati, tempatkan } from '../../kombinatorika/lib/merpati.js'
import { mulberry32 } from '../../kombinatorika/lib/rng.js'

describe('penempatan (kom.C24)', () => {
  it('isi sarang', () => expect(isiSarang([0, 2, 2, 1], 3)).toEqual([1, 1, 2]))
  it('menyebar: merpati <= sarang tak pernah ganda', () => {
    const r = mulberry32(9)
    for (let i = 0; i < 100; i++) expect(adaGanda(tempatkan(6, 6, r, true), 6)).toBe(false)
  })
  it('menyebar: merpati = sarang + 1 tepat satu sarang berisi 2', () => {
    const isi = isiSarang(tempatkan(7, 6, mulberry32(3), true), 6)
    expect(isi.filter((v) => v === 2)).toHaveLength(1)
  })
})

describe('cariPenyangkal', () => {
  it('merpati > sarang: 500 dari 500 punya sarang ganda, tak ada penyangkal (untuk semua 1<=n<m<=12)', () => {
    for (let n = 1; n <= 11; n++)
      for (let m = n + 1; m <= 12; m++) {
        const h = cariPenyangkal(m, n)
        expect(h.penyangkal).toBeUndefined()
        expect(h.denganGanda).toBe(500)
      }
  })
  it('merpati <= sarang: penyangkal ditemukan paling lambat di percobaan ke-2', () => {
    for (let n = 1; n <= 12; n++)
      for (let m = 1; m <= n; m++) {
        const h = cariPenyangkal(m, n)
        expect(h.penyangkal).toBeDefined()
        expect(h.penyangkalKe).toBeLessThanOrEqual(2)
      }
  })
})

describe('periksaArgumenMerpati', () => {
  it('benar', () => expect(periksaArgumenMerpati(['andaikan', 'paling-banyak', 'kontradiksi', 'simpul'])).toBe('benar'))
  it('yang-mana -> pengecoh', () => expect(periksaArgumenMerpati(['andaikan', 'paling-banyak', 'kontradiksi', 'yang-mana'])).toBe('ada-pengecoh'))
  it('coba 500 -> pengecoh', () => expect(periksaArgumenMerpati(['coba', 'simpul'])).toBe('ada-pengecoh'))
  it('tanpa kontradiksi -> kurang', () => expect(periksaArgumenMerpati(['andaikan', 'paling-banyak', 'simpul'])).toBe('kurang'))
  it('simpul duluan -> urutan salah', () => expect(periksaArgumenMerpati(['simpul', 'andaikan', 'paling-banyak', 'kontradiksi'])).toBe('urutan-salah'))
})
