import { describe, expect, it } from 'vitest'
import {
  frekuensiHuruf,
  hitungPembagi,
  hitungSusunanIdentik,
  hurufKata,
  indeksSalinan,
  kelompokKembar,
  kelompokkanSusunanKata,
  periksaPembagi,
} from '../../kombinatorika/lib/objek-identik.js'
import type { ChipPembagi } from '../../kombinatorika/lib/objek-identik.js'
import { hitungFaktorial } from '../../kombinatorika/lib/faktorial.js'

const chip = (nilai: number, faktorial: boolean): ChipPembagi => ({ id: `${nilai}${faktorial ? '!' : ''}`, nilai, faktorial })

describe('huruf & frekuensi (kom.C16)', () => {
  it('normalisasi kapital, buang non-huruf', () => expect(hurufKata('ka-ka k')).toEqual(['K', 'A', 'K', 'A', 'K']))
  it('frekuensi KAKATUA', () =>
    expect(frekuensiHuruf('KAKATUA')).toEqual([
      { huruf: 'K', cacah: 2 },
      { huruf: 'A', cacah: 3 },
      { huruf: 'T', cacah: 1 },
      { huruf: 'U', cacah: 1 },
    ]))
  it('kelompok kembar hanya cacah >= 2', () => expect(kelompokKembar('KAKATUA').map((k) => k.huruf)).toEqual(['K', 'A']))
  it('indeks salinan ABA = [1,1,2]', () => expect(indeksSalinan('ABA')).toEqual([1, 1, 2]))
})

describe('hitungSusunanIdentik (dihitung silang dengan Python)', () => {
  it('KAKATUA 420, KAKAK 10, BANANA 60, AAAB 4, AABB 6, AAB 3, ABC 6', () => {
    expect(hitungSusunanIdentik('KAKATUA')).toBe(420)
    expect(hitungSusunanIdentik('KAKAK')).toBe(10)
    expect(hitungSusunanIdentik('BANANA')).toBe(60)
    expect(hitungSusunanIdentik('AAAB')).toBe(4)
    expect(hitungSusunanIdentik('AABB')).toBe(6)
    expect(hitungSusunanIdentik('AAB')).toBe(3)
    expect(hitungSusunanIdentik('ABC')).toBe(6)
  })
  it('pembagi KAKATUA = 2!·3! = 12', () => expect(hitungPembagi('KAKATUA')).toBe(12))
  it('miskonsepsi "bagi dengan cacah" memberi angka BERBEDA untuk KAKAK (20 ≠ 10)', () =>
    expect(hitungFaktorial(5) / (3 * 2)).not.toBe(hitungSusunanIdentik('KAKAK')))
  it('dan TIDAK berbeda untuk AABB (2 = 2!) -- itulah kenapa miskonsepsi bertahan', () =>
    expect(hitungFaktorial(4) / (2 * 2)).toBe(hitungSusunanIdentik('AABB')))
})

describe('kelompokkanSusunanKata', () => {
  it('AAAB tak identik -> 24 kelompok ukuran 1', () => {
    const g = kelompokkanSusunanKata('AAAB', false)
    expect(g).toHaveLength(24)
    expect(g.every((x) => x.anggota.length === 1)).toBe(true)
  })
  it('AAAB identik -> 4 kelompok, semua ukuran 6 = 3! (bukan 3)', () => {
    const g = kelompokkanSusunanKata('AAAB', true)
    expect(g).toHaveLength(4)
    expect(g.every((x) => x.anggota.length === 6)).toBe(true)
  })
  it('AABB identik -> 6 kelompok ukuran 4 = 2!·2!', () => {
    const g = kelompokkanSusunanKata('AABB', true)
    expect(g.map((x) => x.anggota.length)).toEqual([4, 4, 4, 4, 4, 4])
  })
  it('enumerasi = rumus untuk semua kata uji (dua sumber independen)', () => {
    for (const w of ['ABC', 'AAB', 'AAAB', 'AABB', 'KAKAK', 'BANANA', 'AAABBC'])
      expect(kelompokkanSusunanKata(w, true)).toHaveLength(hitungSusunanIdentik(w))
  })
  it('di atas batas enumerasi -> []', () => expect(kelompokkanSusunanKata('KAKATUA', true)).toEqual([]))
})

describe('periksaPembagi (STRUK, kata KAKATUA)', () => {
  it('2! dan 3! (urutan bebas) -> benar', () => {
    expect(periksaPembagi([chip(2, true), chip(3, true)], 'KAKATUA')).toBe('benar')
    expect(periksaPembagi([chip(3, true), chip(2, true)], 'KAKATUA')).toBe('benar')
  })
  it('3 bukan 3! -> bukan-faktorial', () => expect(periksaPembagi([chip(2, true), chip(3, false)], 'KAKATUA')).toBe('bukan-faktorial'))
  it('5! (digabung sekali) -> digabung', () => expect(periksaPembagi([chip(5, true)], 'KAKATUA')).toBe('digabung'))
  it('hanya 3! -> kurang', () => expect(periksaPembagi([chip(3, true)], 'KAKATUA')).toBe('kurang'))
  it('7! -> salah', () => expect(periksaPembagi([chip(7, true)], 'KAKATUA')).toBe('salah'))
  it('2!·3!·2! (dobel) -> salah', () => expect(periksaPembagi([chip(2, true), chip(3, true), chip(2, true)], 'KAKATUA')).toBe('salah'))
})
