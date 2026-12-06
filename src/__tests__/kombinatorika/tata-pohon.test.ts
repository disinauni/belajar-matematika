import { describe, expect, it } from 'vitest'
import { banyakGaris, tataPohon } from '../../kombinatorika/lib/tata-pohon.js'

describe('tataPohon (panggung C02)', () => {
  it('pohon kosong hanya punya akar', () => {
    const s = tataPohon([], 2)
    expect(s).toEqual([])
    expect(banyakGaris(s)).toBe(0)
  })

  it('pohon lengkap 2 x 3: 1 akar, 2 kemeja, 6 daun, 8 garis', () => {
    const semua = [0, 1].flatMap((a) => [0, 1, 2].map((b) => [a, b]))
    const s = tataPohon(semua, 2)
    expect(s.filter((x) => x.level === 0)).toHaveLength(1)
    expect(s.filter((x) => x.level === 1)).toHaveLength(2)
    expect(s.filter((x) => x.daun)).toHaveLength(6)
    expect(banyakGaris(s)).toBe(8)
    const merah = s.find((x) => x.kunci === '0')!
    const biru = s.find((x) => x.kunci === '1')!
    expect(merah.y).toBe(1)
    expect(biru.y).toBe(4)
    expect(s.find((x) => x.kunci === '')!.y).toBe(2.5)
  })

  it('hanya cabang yang dipilih yang tumbuh, dan daun merapat', () => {
    const s = tataPohon([[1, 2], [0, 0], [1, 2]], 2)
    expect(s.map((x) => x.kunci).sort()).toEqual(['', '0', '0,0', '1', '1,2'])
    expect(s.find((x) => x.kunci === '1,2')!.y).toBe(1)
    expect(s.find((x) => x.kunci === '1,2')!.induk).toBe('1')
    expect(banyakGaris(s)).toBe(4)
  })
})
