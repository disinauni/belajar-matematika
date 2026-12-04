import { describe, expect, it } from 'vitest'
import { periksaArgumenBijeksi, periksaPemasangan, terapkanAturan, ujiAturanTuntas } from '../../kombinatorika/lib/bijeksi.js'

describe('periksaPemasangan (kom.C18)', () => {
  it('pemasangan satu-satu dan pada -> bijeksi', () =>
    expect(periksaPemasangan([[0, 3], [1, 2], [2, 1], [3, 0]], 4, 4).bijeksi).toBe(true))
  it('pemasangan TIDAK alami tetap bijeksi (miskonsepsi #3)', () =>
    expect(periksaPemasangan([[0, 0], [1, 1], [2, 2], [3, 3]], 4, 4).bijeksi).toBe(true))
  it('dua garis ke objek kanan yang sama -> kananGanda + kananKosong', () => {
    const h = periksaPemasangan([[0, 0], [1, 0], [2, 2], [3, 3]], 4, 4)
    expect(h.kananGanda).toEqual([0])
    expect(h.kananKosong).toEqual([1])
    expect(h.bijeksi).toBe(false)
  })
  it('objek kiri dengan dua garis atau tanpa garis -> kiriTidakTunggal', () => {
    const h = periksaPemasangan([[0, 0], [0, 1], [2, 2]], 4, 4)
    expect(h.kiriTidakTunggal).toEqual([0, 1, 3])
  })
})

describe('terapkanAturan', () => {
  it('komplemen {Ana,Budi} di 5 = {Cinta,Dedi,Eka}', () => expect(terapkanAturan('komplemen', [0, 1], 5, 2)).toEqual([2, 3, 4]))
  it('geser-komplemen {Ana,Budi}: geser jadi {Budi,Cinta}, komplemen {Ana,Dedi,Eka}', () =>
    expect(terapkanAturan('geser-komplemen', [0, 1], 5, 2)).toEqual([0, 3, 4]))
  it('tambah-pertama {Cinta,Dedi} di 5 -> {Ana,Cinta,Dedi}', () => expect(terapkanAturan('tambah-pertama', [2, 3], 5, 2)).toEqual([0, 2, 3]))
  it('hasil selalu berukuran n-k', () => {
    for (const id of ['komplemen', 'geser-komplemen', 'tambah-pertama', 'komplemen-ana-budi'] as const)
      for (const [s, n, k] of [[[0, 1], 5, 2], [[1, 2, 3], 5, 3], [[4], 6, 1]] as const)
        expect(terapkanAturan(id, s, n, k)).toHaveLength(n - k)
  })
})

describe('ujiAturanTuntas (dihitung silang dengan Python: 0/0/12/15 kasus gagal dari 15)', () => {
  it('komplemen bijeksi di seluruh 15 kasus', () => expect(ujiAturanTuntas('komplemen')).toEqual({ bijeksi: true, diuji: 15, kasusGagal: 0 }))
  it('geser-komplemen juga bijeksi', () => expect(ujiAturanTuntas('geser-komplemen').bijeksi).toBe(true))
  it('tambah-pertama gagal di 12 kasus, contoh pertama (3,1) punya tabrakan dan sisa', () => {
    const h = ujiAturanTuntas('tambah-pertama')
    expect(h.kasusGagal).toBe(12)
    expect(h.contoh?.n).toBe(3)
    expect(h.contoh?.k).toBe(1)
    expect(h.contoh?.tabrakan).toBeDefined()
    expect(h.contoh?.tersisa).toBeDefined()
  })
  it('komplemen-ana-budi gagal di 15 kasus', () => expect(ujiAturanTuntas('komplemen-ana-budi').kasusGagal).toBe(15))
})

describe('periksaArgumenBijeksi', () => {
  it('urutan kanonik benar', () => expect(periksaArgumenBijeksi(['setiap', 'aturan', 'tak-tabrak', 'tak-sisa', 'simpul'])).toBe('benar'))
  it('tak-sisa sebelum tak-tabrak juga benar', () =>
    expect(periksaArgumenBijeksi(['setiap', 'aturan', 'tak-sisa', 'tak-tabrak', 'simpul'])).toBe('benar'))
  it('pengecoh "cukup-tabrak" -> ada-pengecoh', () =>
    expect(periksaArgumenBijeksi(['setiap', 'aturan', 'cukup-tabrak', 'simpul'])).toBe('ada-pengecoh'))
  it('tanpa tak-sisa -> kurang (membuktikan <=, bukan =)', () =>
    expect(periksaArgumenBijeksi(['setiap', 'aturan', 'tak-tabrak', 'simpul'])).toBe('kurang'))
  it('simpulan sebelum alasan -> urutan-salah', () =>
    expect(periksaArgumenBijeksi(['setiap', 'aturan', 'simpul', 'tak-tabrak', 'tak-sisa'])).toBe('urutan-salah'))
})
