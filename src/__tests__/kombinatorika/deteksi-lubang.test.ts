import { describe, expect, it } from 'vitest'
import { deteksiLubang } from '../../kombinatorika/lib/deteksi-lubang.js'
import { isBatasTuntasTerlampaui } from '../../kombinatorika/lib/types.js'
import type { Kategori, Kombinasi } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

// Urutan kanonik: [0,0] [0,1] [0,2] [1,0] [1,1] [1,2]  (indeks 0..5)
const SEMUA_6: readonly Kombinasi[] = [
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 1],
  [1, 2],
]

describe('deteksiLubang — feedback progresif tanpa membocorkan isi', () => {
  it('daftar kosong -> nol lubang', () => {
    const r = deteksiLubang(KEMEJA_CELANA, [])
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([])
  })

  it('daftar lengkap terurut -> nol lubang', () => {
    const r = deteksiLubang(KEMEJA_CELANA, SEMUA_6)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([])
  })

  it('entri pertama & ketiga saja (indeks 0 dan 2) -> lubang di antaranya DAN sisa setelah entri terakhir', () => {
    const klaim = [SEMUA_6[0]!, SEMUA_6[2]!]
    const r = deteksiLubang(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([
      { setelahIndeks: 0, jumlahHilangDiRentangIni: 1 },
      { setelahIndeks: 1, jumlahHilangDiRentangIni: 3 },
    ])
  })

  it('entri kedua sampai keenam (entri pertama hilang) -> lubang sebelum entri pertama klaim', () => {
    const klaim = SEMUA_6.slice(1)
    const r = deteksiLubang(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([{ setelahIndeks: -1, jumlahHilangDiRentangIni: 1 }])
  })

  it('hanya entri pertama (lima lainnya belum) -> lubang di sisa setelah entri terakhir klaim', () => {
    const klaim = [SEMUA_6[0]!]
    const r = deteksiLubang(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([{ setelahIndeks: 0, jumlahHilangDiRentangIni: 5 }])
  })

  it('multi-lubang: entri ke-1, ke-3, ke-5 (indeks 0, 2, 4) -> dua lubang terpisah + sisa akhir', () => {
    const klaim = [SEMUA_6[0]!, SEMUA_6[2]!, SEMUA_6[4]!]
    const r = deteksiLubang(KEMEJA_CELANA, klaim)
    if (isBatasTuntasTerlampaui(r)) throw new Error('unexpected')
    expect(r).toEqual([
      { setelahIndeks: 0, jumlahHilangDiRentangIni: 1 },
      { setelahIndeks: 1, jumlahHilangDiRentangIni: 1 },
      { setelahIndeks: 2, jumlahHilangDiRentangIni: 1 },
    ])
  })
})
