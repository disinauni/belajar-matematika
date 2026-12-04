import { describe, expect, it } from 'vitest'
import { balik, kelasMelingkar, kunciMelingkar, putar, samaDiputar, semuaSusunan, ujiUkuranTuntas } from '../../kombinatorika/lib/melingkar.js'

const fakt = (n: number): number => (n <= 1 ? 1 : n * fakt(n - 1))

describe('susunan melingkar (kom.C27)', () => {
  it('semua susunan n!', () => expect(semuaSusunan(5)).toHaveLength(120))
  it('putar & balik', () => {
    expect(putar([0, 1, 2, 3], 1)).toEqual([1, 2, 3, 0])
    expect(balik([0, 1, 2, 3])).toEqual([0, 3, 2, 1])
  })
  it('kelas rotasi: (n-1)! kelas berukuran n', () => {
    for (let n = 3; n <= 7; n++) {
      const k = kelasMelingkar(n, false)
      expect(k).toHaveLength(fakt(n - 1))
      expect(k.every((x) => x.anggota.length === n)).toBe(true)
    }
  })
  it('kalung: (n-1)!/2 kelas berukuran 2n untuk n>=3', () => {
    for (let n = 3; n <= 7; n++) expect(kelasMelingkar(n, true)).toHaveLength(fakt(n - 1) / 2)
  })
  it('arah berlawanan tidak sama di meja, sama di kalung (n=4)', () => {
    const a = [0, 1, 2, 3]
    const b = balik(a)
    expect(samaDiputar(a, b)).toBe(false)
    expect(kunciMelingkar(a, true)).toBe(kunciMelingkar(b, true))
  })
  it('n=4 meja: 6 kelas; kalung: 3 kelas', () => {
    expect(kelasMelingkar(4, false)).toHaveLength(6)
    expect(kelasMelingkar(4, true)).toHaveLength(3)
  })
})

describe('ujiUkuranTuntas', () => {
  it('meja: n lolos, lainnya gagal', () => {
    expect(ujiUkuranTuntas('n', false).lolos).toBe(true)
    expect(ujiUkuranTuntas('n', false).susunanDiuji).toBe(6 + 24 + 120 + 720 + 5040)
    for (const k of ['n-1', '2', '2n'] as const) expect(ujiUkuranTuntas(k, false).lolos).toBe(false)
  })
  it('kalung: 2n lolos, "selalu dibagi 2" (2) gagal', () => {
    expect(ujiUkuranTuntas('2n', true).lolos).toBe(true)
    expect(ujiUkuranTuntas('n', true).lolos).toBe(false)
    const h = ujiUkuranTuntas('2', true)
    expect(h.contoh).toEqual({ n: 3, ukuranAsli: 6, klaim: 2 })
  })
})
