import { describe, expect, it } from 'vitest'
import { barisPascalDijumlah, kelompokMenurutUkuran, labelHimpunan, periksaArgumenHB, ujiKlaim } from '../../kombinatorika/lib/himpunan-bagian.js'

describe('himpunan-bagian (kom.C38)', () => {
  it('kelompok menurut ukuran = baris Pascal', () => {
    expect(kelompokMenurutUkuran(4).map((g) => g.length)).toEqual([1, 4, 6, 4, 1])
    expect(barisPascalDijumlah(4)).toEqual([1, 4, 6, 4, 1])
    expect(barisPascalDijumlah(0)).toEqual([1])
    expect(labelHimpunan(0, 3)).toBe('∅')
    expect(labelHimpunan(5, 3)).toBe('{a, c}')
  })
  it('genap = 2^(n-1) untuk n >= 1', () => {
    const g = kelompokMenurutUkuran(10)
    expect(g.filter((_, i) => i % 2 === 0).reduce((a, x) => a + x.length, 0)).toBe(512)
  })
  it('DRAG: dua klaim benar lolos 13 n; pengecoh gagal di n = 0', () => {
    expect(ujiKlaim('hb-2n')).toEqual({ lolos: true, diuji: 13 })
    expect(ujiKlaim('pascal-2n')).toEqual({ lolos: true, diuji: 13 })
    expect(ujiKlaim('hb-dua-kali-n')).toEqual({ lolos: false, diuji: 1, gagal: { n: 0, sebenarnya: 1, klaim: 0 } })
    expect(ujiKlaim('hb-tanpa-tepi').gagal).toEqual({ n: 0, sebenarnya: 1, klaim: -1 })
  })
  it('STRUK', () => {
    expect(periksaArgumenHB(['keputusan', 'dua', 'kali', 'satu-satu'])).toBe('benar')
    expect(periksaArgumenHB(['keputusan', 'satu-satu', 'dua', 'kali'])).toBe('benar')
    expect(periksaArgumenHB(['keputusan', 'kali', 'dua', 'satu-satu'])).toBe('urutan-salah')
    expect(periksaArgumenHB(['keputusan', 'dua', 'kali', 'pola'])).toBe('ada-pengecoh')
    expect(periksaArgumenHB(['keputusan', 'dua', 'kali'])).toBe('kurang')
  })
})
