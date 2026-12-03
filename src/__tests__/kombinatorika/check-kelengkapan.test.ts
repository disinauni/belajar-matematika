import { describe, expect, it } from 'vitest'
import { checkKelengkapanTuntas } from '../../kombinatorika/lib/check-kelengkapan.js'
import { isBatasTuntasTerlampaui } from '../../kombinatorika/lib/types.js'
import type { Kategori, Kombinasi } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

const SEMUA_6: readonly Kombinasi[] = [
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 1],
  [1, 2],
]

describe('checkKelengkapanTuntas — mesin DRAG cakupan:tuntas (kom.C01)', () => {
  it('daftar 6 kombinasi lengkap tanpa duplikat -> correct: true', () => {
    const r = checkKelengkapanTuntas(KEMEJA_CELANA, SEMUA_6)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r.correct).toBe(true)
    expect(r.missingCount).toBe(0)
    expect(r.duplicateCount).toBe(0)
    expect(r.reason).toBeUndefined()
  })

  it('5 dari 6 (satu hilang) -> reason incomplete, missing berisi tepat yang hilang', () => {
    const klaim = SEMUA_6.slice(0, 5) // hilang [1,2]
    const r = checkKelengkapanTuntas(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r.correct).toBe(false)
    expect(r.reason).toBe('incomplete')
    expect(r.missingCount).toBe(1)
    expect(r.missing).toEqual([[1, 2]])
  })

  it('6 lengkap + 1 entri diulang (7 total) -> reason has-duplicates', () => {
    const klaim = [...SEMUA_6, [0, 0]]
    const r = checkKelengkapanTuntas(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r.correct).toBe(false)
    expect(r.reason).toBe('has-duplicates')
    expect(r.duplicateCount).toBe(1)
    expect(r.missingCount).toBe(0)
  })

  it('campuran (hilang 1 + duplikat 1) -> prioritas reason incomplete, duplicateCount tetap dilaporkan', () => {
    // hilang [1,2]; [0,0] diulang
    const klaim = [...SEMUA_6.slice(0, 5), [0, 0]]
    const r = checkKelengkapanTuntas(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r.correct).toBe(false)
    expect(r.reason).toBe('incomplete')
    expect(r.missingCount).toBe(1)
    expect(r.duplicateCount).toBe(1)
  })

  it('daftar kosong -> incomplete, missingCount = totalExpected', () => {
    const r = checkKelengkapanTuntas(KEMEJA_CELANA, [])
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r.correct).toBe(false)
    expect(r.reason).toBe('incomplete')
    expect(r.missingCount).toBe(6)
    expect(r.totalExpected).toBe(6)
  })
})
