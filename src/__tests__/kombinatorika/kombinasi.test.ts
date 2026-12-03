import { describe, expect, it } from 'vitest'
import {
  bandingkanKombinasi,
  kombinasiKey,
  labelKombinasi,
  urutkanDanDedupeKombinasi,
} from '../../kombinatorika/lib/kombinasi.js'
import type { Kategori } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

describe('bandingkanKombinasi', () => {
  it('membandingkan leksikografis, kategori pertama paling signifikan', () => {
    expect(bandingkanKombinasi([0, 2], [1, 0])).toBeLessThan(0)
    expect(bandingkanKombinasi([0, 0], [0, 1])).toBeLessThan(0)
    expect(bandingkanKombinasi([1, 1], [1, 1])).toBe(0)
  })
})

describe('kombinasiKey', () => {
  it('menghasilkan kunci unik string', () => {
    expect(kombinasiKey([0, 1])).toBe('0,1')
    expect(kombinasiKey([0, 1])).toBe(kombinasiKey([0, 1]))
    expect(kombinasiKey([1, 0])).not.toBe(kombinasiKey([0, 1]))
  })
})

describe('labelKombinasi', () => {
  it('menerjemahkan indeks jadi label yang bisa dibaca', () => {
    expect(labelKombinasi(KEMEJA_CELANA, [0, 0])).toBe('Merah + Hitam')
    expect(labelKombinasi(KEMEJA_CELANA, [1, 2])).toBe('Biru + Abu-abu')
  })
})

describe('urutkanDanDedupeKombinasi', () => {
  it('mengurutkan input yang tak terurut', () => {
    const r = urutkanDanDedupeKombinasi([
      [1, 0],
      [0, 1],
      [0, 0],
    ])
    expect(r).toEqual([
      [0, 0],
      [0, 1],
      [1, 0],
    ])
  })

  it('membuang duplikat', () => {
    const r = urutkanDanDedupeKombinasi([
      [0, 0],
      [1, 1],
      [0, 0],
    ])
    expect(r).toEqual([
      [0, 0],
      [1, 1],
    ])
  })
})
