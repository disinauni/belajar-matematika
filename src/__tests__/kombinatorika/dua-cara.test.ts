import { describe, expect, it } from 'vitest'
import { bandingkanHimpunan, labelObjek, periksaIsian, pohonCara, semuaObjek, ujiDuaCaraTuntas } from '../../kombinatorika/lib/dua-cara.js'
import { hitungKombinasi } from '../../kombinatorika/lib/kelas-susunan.js'

describe('pohonCara (kom.C17)', () => {
  it('panitia-dulu (4,2): 6 cabang × 2 daun', () => {
    const p = pohonCara('panitia-dulu', 4, 2)
    expect(p).toHaveLength(6)
    expect(p.every((c) => c.daun.length === 2)).toBe(true)
  })
  it('ketua-dulu (4,2): 4 cabang × 3 daun', () => {
    const p = pohonCara('ketua-dulu', 4, 2)
    expect(p).toHaveLength(4)
    expect(p.every((c) => c.daun.length === 3)).toBe(true)
  })
  it('orang-luar (4,2): 6 cabang × 2 daun -- cacah 12 juga', () => expect(semuaObjek('orang-luar', 4, 2)).toHaveLength(12))
  it('k·C(n,k) = n·C(n-1,k-1) lewat dua pohon, untuk semua 1<=k<=n<=7', () => {
    for (let n = 1; n <= 7; n++)
      for (let k = 1; k <= n; k++) {
        expect(semuaObjek('panitia-dulu', n, k)).toHaveLength(k * hitungKombinasi(n, k))
        expect(semuaObjek('ketua-dulu', n, k)).toHaveLength(n * hitungKombinasi(n - 1, k - 1))
      }
  })
  it('tanda selalu di dalam panitia untuk panitia-dulu/ketua-dulu, di luar untuk orang-luar', () => {
    for (const o of semuaObjek('ketua-dulu', 5, 3)) expect(o.panitia).toContain(o.tanda)
    for (const o of semuaObjek('orang-luar', 5, 3)) expect(o.panitia).not.toContain(o.tanda)
  })
})

describe('bandingkanHimpunan & ujiDuaCaraTuntas', () => {
  it('panitia-dulu vs ketua-dulu: himpunan sama di seluruh 21 kasus n<=6', () =>
    expect(ujiDuaCaraTuntas('panitia-dulu', 'ketua-dulu')).toEqual({ himpunanSama: true, diuji: 21 }))
  it('panitia-dulu vs orang-luar: contoh diutamakan cacah sama (4,2): 12 vs 12, selisih penuh', () => {
    const h = ujiDuaCaraTuntas('panitia-dulu', 'orang-luar')
    expect(h.himpunanSama).toBe(false)
    expect(h.contoh?.n).toBe(4)
    expect(h.contoh?.k).toBe(2)
    expect(h.contoh?.cacahA).toBe(12)
    expect(h.contoh?.cacahB).toBe(12)
    expect(h.contoh?.hanyaA).toHaveLength(12)
    expect(h.contoh?.hanyaB).toHaveLength(12)
  })
  it('bandingkan himpunan identik -> selisih kosong', () => {
    const a = semuaObjek('panitia-dulu', 3, 2)
    expect(bandingkanHimpunan(a, a)).toMatchObject({ hanyaA: [], hanyaB: [] })
  })
})

describe('labelObjek & periksaIsian', () => {
  it('label', () => expect(labelObjek({ panitia: [0, 2], tanda: 0 }, ['Ana', 'Budi', 'Cinta'])).toBe('{Ana, Cinta} · Ana'))
  it('isian benar -> tak ada slot salah', () => expect(periksaIsian({ himpunan: 'pasangan', cara1: 'panitia', cara2: 'ketua' })).toEqual([]))
  it('dua cara boleh tertukar', () => expect(periksaIsian({ himpunan: 'pasangan', cara1: 'ketua', cara2: 'panitia' })).toEqual([]))
  it('dua cara sama-sama "panitia" -> cara2 salah', () =>
    expect(periksaIsian({ himpunan: 'pasangan', cara1: 'panitia', cara2: 'panitia' })).toEqual(['cara2']))
  it('cara1 sah ("ketua") tak ditandai walau cara2 salah', () =>
    expect(periksaIsian({ himpunan: 'panitia', cara1: 'ketua', cara2: 'angka' })).toEqual(['himpunan', 'cara2']))
  it('slot salah dilaporkan', () =>
    expect(periksaIsian({ himpunan: 'panitia', cara1: 'panitia', cara2: null })).toEqual(['himpunan', 'cara2']))
})
