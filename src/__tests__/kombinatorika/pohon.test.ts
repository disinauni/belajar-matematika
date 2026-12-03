import { describe, expect, it } from 'vitest'
import { bangunPohon } from '../../kombinatorika/lib/pohon.js'
import type { Kategori } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

describe('bangunPohon', () => {
  it('daftar kosong menghasilkan akar tanpa anak', () => {
    const pohon = bangunPohon(KEMEJA_CELANA, [])
    expect(pohon.anak).toEqual([])
    expect(pohon.jumlahDaun).toBe(0)
  })

  it('satu kombinasi menghasilkan satu cabang dengan satu daun', () => {
    const pohon = bangunPohon(KEMEJA_CELANA, [[0, 0]])
    expect(pohon.anak).toHaveLength(1)
    const cabang = pohon.anak[0]
    expect(cabang?.kind).toBe('cabang')
    if (cabang?.kind !== 'cabang') throw new Error('expected cabang')
    expect(cabang.labelOpsi).toBe('Merah')
    expect(cabang.jumlahDaun).toBe(1)
    expect(cabang.anak).toHaveLength(1)
    expect(cabang.anak[0]?.kind).toBe('daun')
  })

  it('entri berbagi prefix tergabung jadi SATU cabang, bukan dua cabang terpisah', () => {
    // Anti-miskonsepsi #1: [0,0] dan [0,1] sama-sama Merah -- harus satu cabang Merah dengan 2 daun.
    const pohon = bangunPohon(KEMEJA_CELANA, [
      [0, 0],
      [0, 1],
    ])
    expect(pohon.anak).toHaveLength(1)
    const cabang = pohon.anak[0]
    if (cabang?.kind !== 'cabang') throw new Error('expected cabang')
    expect(cabang.labelOpsi).toBe('Merah')
    expect(cabang.anak).toHaveLength(2)
    expect(cabang.jumlahDaun).toBe(2)
  })

  it('daftar lengkap 6 kombinasi menghasilkan 2 cabang x 3 daun, jumlahDaun benar di semua level', () => {
    const semua: Array<readonly [number, number]> = [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 1],
      [1, 2],
    ]
    const pohon = bangunPohon(KEMEJA_CELANA, semua)
    expect(pohon.anak).toHaveLength(2)
    expect(pohon.jumlahDaun).toBe(6)
    for (const cabang of pohon.anak) {
      if (cabang.kind !== 'cabang') throw new Error('expected cabang')
      expect(cabang.anak).toHaveLength(3)
      expect(cabang.jumlahDaun).toBe(3)
      for (const daun of cabang.anak) {
        expect(daun.kind).toBe('daun')
      }
    }
  })

  it('urutan cabang mengikuti urutan opsi kategori, bukan urutan klik siswa', () => {
    // Insersi Biru ([1,0]) sebelum Merah ([0,0]) -- anak[0] tetap Merah.
    const pohon = bangunPohon(KEMEJA_CELANA, [
      [1, 0],
      [0, 0],
    ])
    expect(pohon.anak).toHaveLength(2)
    const [pertama, kedua] = pohon.anak
    if (pertama?.kind !== 'cabang' || kedua?.kind !== 'cabang') throw new Error('expected cabang')
    expect(pertama.labelOpsi).toBe('Merah')
    expect(kedua.labelOpsi).toBe('Biru')
  })
})
