import { describe, expect, it } from 'vitest'
import { CACAH, PENANDA, apit, banyakAngka } from '../../kombinatorika/lib/garis-log.js'
import { ordeDari } from '../../kombinatorika/lib/ledakan.js'

const c = (id: string) => CACAH.find((x) => x.id === id)!.log10

describe('garis-log (kom.C37)', () => {
  it('orde cacah', () => {
    expect(ordeDari(c('poker'))).toBe(6)
    expect(ordeDari(c('f20'))).toBe(18)
    expect(ordeDari(c('p64'))).toBe(19)
    expect(ordeDari(c('f52'))).toBe(67)
  })
  it('banyak angka = orde + 1', () => {
    expect(banyakAngka(c('f52'))).toBe(68)
    expect(banyakAngka(Math.log10(2598960))).toBe(7)
    expect(banyakAngka(3)).toBe(4)
  })
  it('apit', () => {
    expect(apit(c('f20'))).toMatchObject({ bawah: { id: 'garam' }, atas: { id: 'air' } })
    expect(apit(c('f52'))).toMatchObject({ bawah: { id: 'air' }, atas: { id: 'atom' } })
    expect(apit(c('poker')).bawah?.id).toBe('hari')
    expect(apit(1).bawah).toBeUndefined()
  })
  it('penanda terurut naik', () => {
    for (let i = 1; i < PENANDA.length; i++) expect(PENANDA[i]!.log10).toBeGreaterThan(PENANDA[i - 1]!.log10)
  })
})
