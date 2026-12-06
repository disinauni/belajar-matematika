import { describe, expect, it } from 'vitest'
import { tataKumpul, tataLepas } from '../../kombinatorika/lib/tata-kelompok.js'
import { generateSemuaSusunan, kunciSetUrutan } from '../../kombinatorika/lib/susunan.js'

describe('tata kisi kartu (#86)', () => {
  it('lepas: kartu mengisi kisi baris demi baris', () => {
    const t = tataLepas(['a', 'b', 'c', 'd', 'e'], 2)
    expect(t.petak.get('a')).toEqual({ kolom: 0, blok: 0, baris: 0 })
    expect(t.petak.get('d')).toEqual({ kolom: 1, blok: 0, baris: 1 })
    expect(t.petak.get('e')).toEqual({ kolom: 0, blok: 0, baris: 2 })
    expect(t.tinggiBlok).toEqual([3])
  })

  it('kumpul: 24 susunan 3 dari 4 jadi 4 lajur berisi 6, setiap petak terpakai sekali', () => {
    const semua = generateSemuaSusunan(4, 3)
    const m = new Map<string, string[]>()
    for (const s of semua) {
      const k = kunciSetUrutan(s)
      m.set(k, [...(m.get(k) ?? []), s.join(',')])
    }
    const t = tataKumpul([...m.values()], 4)
    expect(t.tinggiBlok).toEqual([6])
    expect(t.petak.size).toBe(24)
    const petak = new Set([...t.petak.values()].map((p) => `${p.kolom}/${p.blok}/${p.baris}`))
    expect(petak.size).toBe(24)
  })

  it('kumpul: kelompok lebih banyak dari lajur membungkus ke blok berikutnya', () => {
    const t = tataKumpul([['a'], ['b', 'c'], ['d', 'e', 'f']], 2)
    expect(t.petak.get('d')).toEqual({ kolom: 0, blok: 1, baris: 0 })
    expect(t.petak.get('f')).toEqual({ kolom: 0, blok: 1, baris: 2 })
    expect(t.tinggiBlok).toEqual([2, 3])
  })
})
