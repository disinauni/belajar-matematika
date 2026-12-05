import { describe, expect, it } from 'vitest'
import { generateSemuaKombinasi } from '../../kombinatorika/lib/generate-kombinasi.js'
import { hitungBarisEfektif } from '../../kombinatorika/lib/identitas.js'
import { barisTerpakai, kunciKombinasi, tataPanggung } from '../../kombinatorika/lib/panggung-identitas.js'
import { isBatasTuntasTerlampaui, type Kombinasi } from '../../kombinatorika/lib/types.js'
import { lessonC01 } from '../../kombinatorika/content/c01-kemeja-celana.js'

const kategori = lessonC01.kategori
const hasil = generateSemuaKombinasi(kategori)
const semua: readonly Kombinasi[] = isBatasTuntasTerlampaui(hasil) ? [] : hasil
const petak = (peta: ReturnType<typeof tataPanggung>) => new Set([...peta.values()].map((p) => `${p.kolom},${p.baris}`))

describe('tataPanggung (peraga C09)', () => {
  it('semua bernama: 6 kombinasi di 6 petak berbeda, 2 baris, tanpa tumpukan', () => {
    const peta = tataPanggung(semua, kategori, [true, true], 3)
    expect(peta.size).toBe(6)
    expect(petak(peta).size).toBe(6)
    expect(barisTerpakai(peta)).toBe(2)
    expect([...peta.values()].every((p) => p.lapis === 0 && p.tumpukan === 1)).toBe(true)
  })

  it('kemeja tak bernama: tetap 6 kartu, tapi menumpuk jadi 3 petak dalam 1 baris', () => {
    const peta = tataPanggung(semua, kategori, [false, true], 3)
    expect(peta.size).toBe(6)
    expect(petak(peta).size).toBe(hitungBarisEfektif(kategori, [false, true]))
    expect(barisTerpakai(peta)).toBe(1)
    expect([...peta.values()].every((p) => p.tumpukan === 2)).toBe(true)
  })

  it('yang menumpuk adalah pasangan dengan celana sama, kemeja berbeda', () => {
    const peta = tataPanggung(semua, kategori, [false, true], 3)
    for (let celana = 0; celana < 3; celana++) {
      const merah = peta.get(kunciKombinasi([0, celana]))!
      const biru = peta.get(kunciKombinasi([1, celana]))!
      expect([merah.kolom, merah.baris]).toEqual([biru.kolom, biru.baris])
      expect(new Set([merah.lapis, biru.lapis])).toEqual(new Set([0, 1]))
    }
  })

  it('banyak petak terisi selalu sama dengan hitungBarisEfektif', () => {
    for (const bernama of [[true, true], [false, true], [true, false], [false, false]] as const)
      expect(petak(tataPanggung(semua, kategori, bernama, 3)).size).toBe(hitungBarisEfektif(kategori, bernama))
  })
})

describe('tataPanggung untuk Cabut Nama (20 kado, urutan tampil warna/label/motif)', () => {
  const kado = [
    { label: 'Warna Kotak', options: ['Merah', 'Biru'] },
    { label: 'Jenis Label', options: ['Bulat', 'Persegi'] },
    { label: 'Motif Pita', options: ['Polkadot', 'Garis', 'Bunga', 'Polos', 'Bintang'] },
  ] as const
  const h = generateSemuaKombinasi(kado)
  const semuaKado: readonly Kombinasi[] = isBatasTuntasTerlampaui(h) ? [] : h
  const isiTumpukan = (b: readonly boolean[]) =>
    [...tataPanggung(semuaKado, kado, b, 5).values()].filter((p) => p.lapis === 0).map((p) => p.tumpukan)

  it('semua bernama: 20 petak dalam 4 baris lima motif', () => {
    const peta = tataPanggung(semuaKado, kado, [true, true, true], 5)
    expect(petak(peta).size).toBe(20)
    expect(barisTerpakai(peta)).toBe(4)
  })

  it('warna ATAU label dicabut: 10 tumpukan berisi 2 (target tercapai)', () => {
    expect(isiTumpukan([false, true, true])).toEqual(Array(10).fill(2))
    expect(isiTumpukan([true, false, true])).toEqual(Array(10).fill(2))
  })

  it('motif dicabut: 4 tumpukan berisi 5, dalam satu baris', () => {
    expect(isiTumpukan([true, true, false])).toEqual([5, 5, 5, 5])
    expect(barisTerpakai(tataPanggung(semuaKado, kado, [true, true, false], 5))).toBe(1)
  })
})
