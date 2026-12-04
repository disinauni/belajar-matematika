import { describe, expect, it } from 'vitest'
import { T, periksaArgumenTangga, periksaSymTangga, semuaJalur } from '../../kombinatorika/lib/tangga.js'

describe('tangga (kom.C29)', () => {
  it('T = 1,2,3,5,8,13 untuk n=1..6; T(10)=89', () => {
    expect([1, 2, 3, 4, 5, 6].map(T)).toEqual([1, 2, 3, 5, 8, 13])
    expect(T(10)).toBe(89)
  })
  it('cacah daftar jalur = T(n) untuk n<=12', () => {
    for (let n = 1; n <= 12; n++) expect(semuaJalur(n)).toHaveLength(T(n))
  })
  it('jalur berakhir 1 = T(n-1), berakhir 2 = T(n-2)', () => {
    const j = semuaJalur(6)
    expect(j.filter((x) => x[x.length - 1] === 1)).toHaveLength(T(5))
    expect(j.filter((x) => x[x.length - 1] === 2)).toHaveLength(T(4))
  })
})

describe('periksaSymTangga', () => {
  it('benar', () => {
    expect(periksaSymTangga('a+b').status).toBe('benar')
    expect(periksaSymTangga('b + a').status).toBe('benar')
  })
  it('cocok sebagian: a+1 benar di n=3, gagal di n=4', () => {
    const h = periksaSymTangga('a+1')
    expect(h.status).toBe('cocok-sebagian')
    expect(h.nGagal).toBe(4)
  })
  it('n juga cocok sebagian (1,2,3 lalu 5)', () => expect(periksaSymTangga('n').status).toBe('cocok-sebagian'))
  it('salah di basis', () => expect(periksaSymTangga('a*b').status).toBe('salah-di-basis'))
  it('peubah asing', () => expect(periksaSymTangga('x+b').status).toBe('peubah-asing'))
  it('tak terbaca', () => expect(periksaSymTangga('a+').status).toBe('tak-terbaca'))
})

describe('periksaArgumenTangga', () => {
  it('benar, kasus bertukar, basis di awal', () => {
    expect(periksaArgumenTangga(['terakhir', 'kasus1', 'kasus2', 'lepas', 'jumlah', 'basis'])).toBe('benar')
    expect(periksaArgumenTangga(['basis', 'terakhir', 'kasus2', 'lepas', 'kasus1', 'jumlah'])).toBe('benar')
  })
  it('pola -> pengecoh', () => expect(periksaArgumenTangga(['pola', 'jumlah'])).toBe('ada-pengecoh'))
  it('kurang basis', () => expect(periksaArgumenTangga(['terakhir', 'kasus1', 'kasus2', 'lepas', 'jumlah'])).toBe('kurang'))
  it('jumlah sebelum kasus', () => expect(periksaArgumenTangga(['terakhir', 'lepas', 'jumlah', 'kasus1', 'kasus2', 'basis'])).toBe('urutan-salah'))
})
