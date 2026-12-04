import { describe, expect, it } from 'vitest'
import { periksaArgumenSelisih, periksaSymSelisih, sukuJabaran, texSuku } from '../../kombinatorika/lib/selisih-binomial.js'

describe('selisih-binomial (kom.C39)', () => {
  it('suku jabaran', () => {
    const s = sukuJabaran(3, 2, 0.1)
    expect(s.map((t) => t.koef)).toEqual([1, 3, 3, 1])
    expect(s.reduce((a, t) => a + t.nilai, 0)).toBeCloseTo(2.1 ** 3)
    expect(texSuku(4, 0)).toBe('x^{4}')
    expect(texSuku(4, 1)).toBe('4x^{3}h')
    expect(texSuku(4, 4)).toBe('h^{4}')
    expect(texSuku(3, 2)).toBe('3xh^{2}')
  })
  it('SYM', () => {
    expect(periksaSymSelisih('3x^2 + 3xh + h^2').status).toBe('benar')
    expect(periksaSymSelisih('h^2+3hx+3x^2').status).toBe('benar')
    expect(periksaSymSelisih('((x+h)^3 - x^3)/h').status).toBe('belum-disederhanakan')
    expect(periksaSymSelisih('(3x^2h + 3xh^2 + h^3)/h').status).toBe('belum-disederhanakan')
    expect(periksaSymSelisih('3x^2 + 3xh').status).toBe('buang-h2')
    expect(periksaSymSelisih('3x^2').status).toBe('hanya-limit')
    expect(periksaSymSelisih('3x^2h + 3xh^2 + h^3').status).toBe('lupa-bagi')
    expect(periksaSymSelisih('x^2 + xh + h^2').status).toBe('lupa-koefisien')
    expect(periksaSymSelisih('x+h').status).toBe('tidak-setara')
    expect(periksaSymSelisih('3y^2').status).toBe('peubah-asing')
    expect(periksaSymSelisih('3x^^2').status).toBe('tak-terbaca')
  })
  it('STRUK', () => {
    expect(periksaArgumenSelisih(['jabar', 'kurang', 'bagi', 'sisa'])).toBe('benar')
    expect(periksaArgumenSelisih(['jabar', 'kurang', 'buang', 'sisa'])).toBe('ada-pengecoh')
    expect(periksaArgumenSelisih(['jabar', 'bagi', 'kurang', 'sisa'])).toBe('urutan-salah')
    expect(periksaArgumenSelisih(['jabar', 'kurang', 'bagi'])).toBe('kurang')
  })
})
