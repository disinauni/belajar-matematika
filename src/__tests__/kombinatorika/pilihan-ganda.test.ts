import { describe, expect, it } from 'vitest'
import { periksaPilihanPG } from '../../kombinatorika/lib/pilihan-ganda.js'
import type { OpsiPG } from '../../kombinatorika/lib/pilihan-ganda.js'

const OPSI: readonly OpsiPG[] = [
  { id: 'jumlah-saja', teks: '21', benar: false },
  { id: 'benar', teks: '17', benar: true },
  { id: 'irisan-saja', teks: '4', benar: false },
  { id: 'jumlah-semua', teks: '25', benar: false },
]

describe('periksaPilihanPG', () => {
  it('id benar -> true', () => {
    expect(periksaPilihanPG(OPSI, 'benar')).toBe(true)
  })

  it('id salah spesifik -> false', () => {
    expect(periksaPilihanPG(OPSI, 'jumlah-saja')).toBe(false)
  })

  it('id tak dikenal -> false, tidak throw', () => {
    expect(periksaPilihanPG(OPSI, 'xyz')).toBe(false)
  })

  it('opsi kosong -> false', () => {
    expect(periksaPilihanPG([], 'benar')).toBe(false)
  })
})
