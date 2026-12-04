import { describe, expect, it } from 'vitest'
import { langkahJalur, periksaSusunJalur, tepat, totalJalur } from '../../kombinatorika/lib/strategi.js'

describe('tiga jalur (kom.C28)', () => {
  it('soal utama: ketiga jalur = 3439', () => {
    for (const j of ['per-kasus', 'komplemen', 'inklusi-eksklusi'] as const) expect(totalJalur(langkahJalur(j, 1, 4))).toBe(3439)
  })
  it('per kasus dan komplemen selalu bertemu (C17) untuk m<=L<=6', () => {
    for (let L = 1; L <= 6; L++) for (let m = 0; m <= L; m++) expect(totalJalur(langkahJalur('per-kasus', m, L))).toBe(totalJalur(langkahJalur('komplemen', m, L)))
  })
  it('PRED: minimal 3 dari 4 -> 37; per kasus 2 langkah, komplemen 4 langkah', () => {
    expect(totalJalur(langkahJalur('per-kasus', 3, 4))).toBe(37)
    expect(langkahJalur('per-kasus', 3, 4)).toHaveLength(2)
    expect(langkahJalur('komplemen', 3, 4)).toHaveLength(4)
  })
  it('PG: tepat satu 7 = 2916 dalam satu kasus', () => expect(tepat(1, 4)).toBe(2916))
})

describe('periksaSusunJalur', () => {
  it('benar per jalur', () => {
    expect(periksaSusunJalur(['k-tanpa', 'k-semua', 'k-kurang'])).toBe('benar')
    expect(periksaSusunJalur(['p-pecah', 'p-lepas', 'p-jumlah'])).toBe('benar')
    expect(periksaSusunJalur(['ie-tunggal', 'ie-pasangan', 'ie-sisa'])).toBe('benar')
  })
  it('campur jalur', () => expect(periksaSusunJalur(['k-semua', 'p-pecah', 'k-kurang'])).toBe('ada-pengecoh'))
  it('kurang', () => expect(periksaSusunJalur(['k-semua', 'k-kurang'])).toBe('kurang'))
  it('urutan salah', () => expect(periksaSusunJalur(['k-kurang', 'k-semua', 'k-tanpa'])).toBe('urutan-salah'))
})
