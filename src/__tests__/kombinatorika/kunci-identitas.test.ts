import { describe, expect, it } from 'vitest'
import { cacahKeputusan, periksaStrukIdentitas, statusPasangan } from '../../kombinatorika/lib/kunci-identitas.js'
import { pecahanSama } from '../../kombinatorika/lib/peluang-rasio.js'

const k = (berurut: boolean, menurutNama: boolean) => ({ berurut, menurutNama })

describe('kunci-identitas (kom.C35)', () => {
  it('cacah per keputusan', () => {
    expect([cacahKeputusan(k(false, true), 'pembilang'), cacahKeputusan(k(false, true), 'penyebut')]).toEqual([3, 10])
    expect([cacahKeputusan(k(true, true), 'pembilang'), cacahKeputusan(k(true, true), 'penyebut')]).toEqual([6, 20])
    expect([cacahKeputusan(k(false, false), 'pembilang'), cacahKeputusan(k(false, false), 'penyebut')]).toEqual([1, 3])
    expect(cacahKeputusan(k(true, false), 'penyebut')).toBe(4)
  })
  it('dua keputusan sah selalu sepakat; menurut jenis tidak sepakat bahkan dengan dirinya', () => {
    expect(pecahanSama(3, 10, 6, 20)).toBe(true)
    expect(pecahanSama(1, 3, 1, 4)).toBe(false)
  })
  it('status pasangan', () => {
    expect(statusPasangan(k(true, true), k(true, true))).toBe('sah')
    expect(statusPasangan(k(true, true), k(false, true))).toBe('tak-sepadan')
    expect(statusPasangan(k(false, false), k(false, false))).toBe('tak-berpeluang-sama')
  })
  it('STRUK', () => {
    expect(periksaStrukIdentitas(true, 'keduanya')).toBe('benar')
    expect(periksaStrukIdentitas(true, 'penyebut')).toBe('cakupan')
    expect(periksaStrukIdentitas(false, 'keduanya')).toBe('jenis')
  })
})
