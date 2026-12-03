import { describe, expect, it } from 'vitest'
import { buatSoalCocok, semuaPasanganCocok } from '../../kombinatorika/lib/cocok-daun.js'
import type { Kategori } from '../../kombinatorika/lib/types.js'

const KEMEJA_CELANA: readonly Kategori[] = [
  { label: 'Kemeja', options: ['Merah', 'Biru'] },
  { label: 'Celana', options: ['Hitam', 'Coklat', 'Abu-abu'] },
]

const TIGA: Array<readonly [number, number]> = [
  [0, 0],
  [0, 1],
  [1, 2],
]

describe('buatSoalCocok', () => {
  it('seed sama menghasilkan urutan identik (deterministik)', () => {
    const a = buatSoalCocok(KEMEJA_CELANA, TIGA, 42)
    const b = buatSoalCocok(KEMEJA_CELANA, TIGA, 42)
    expect(a).toEqual(b)
  })

  it('seed berbeda cenderung menghasilkan urutan berbeda', () => {
    const a = buatSoalCocok(KEMEJA_CELANA, TIGA, 1)
    const b = buatSoalCocok(KEMEJA_CELANA, TIGA, 2)
    expect(a).not.toEqual(b)
  })

  it('jumlah kartu kiri dan kanan sama dengan jumlah entri unik', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, TIGA, 7)
    expect(soal.kiri).toHaveLength(3)
    expect(soal.kanan).toHaveLength(3)
  })

  it('id di kiri dan kanan adalah himpunan yang sama (set-equality)', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, TIGA, 7)
    const idKiri = new Set(soal.kiri.map((k) => k.id))
    const idKanan = new Set(soal.kanan.map((k) => k.id))
    expect(idKiri).toEqual(idKanan)
  })

  it('deskripsi di kanan berisi label yang benar', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, [[0, 0]], 1)
    expect(soal.kanan[0]?.deskripsi).toBe('Merah + Hitam')
  })

  it('daftar kosong menghasilkan soal kosong', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, [], 1)
    expect(soal.kiri).toEqual([])
    expect(soal.kanan).toEqual([])
  })
})

describe('semuaPasanganCocok', () => {
  it('false kalau belum ada yang terkunci', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, TIGA, 1)
    expect(semuaPasanganCocok(soal, new Set())).toBe(false)
  })

  it('false kalau baru sebagian terkunci (2/3)', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, TIGA, 1)
    const idDua = soal.kiri.slice(0, 2).map((k) => k.id)
    expect(semuaPasanganCocok(soal, new Set(idDua))).toBe(false)
  })

  it('true kalau semua terkunci (3/3)', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, TIGA, 1)
    const semuaId = soal.kiri.map((k) => k.id)
    expect(semuaPasanganCocok(soal, new Set(semuaId))).toBe(true)
  })

  it('false kalau soal kosong (0 kartu), meski terkunci juga kosong', () => {
    const soal = buatSoalCocok(KEMEJA_CELANA, [], 1)
    expect(semuaPasanganCocok(soal, new Set())).toBe(false)
  })

  it('label kartu kiri mengikuti bahasa (kataDaun)', () => {
    expect(buatSoalCocok(KEMEJA_CELANA, TIGA, 7).kiri.every((k) => k.daunText.startsWith('Daun '))).toBe(true)
    expect(buatSoalCocok(KEMEJA_CELANA, TIGA, 7, 'Leaf').kiri.every((k) => k.daunText.startsWith('Leaf '))).toBe(true)
  })
})
