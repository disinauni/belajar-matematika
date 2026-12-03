import { describe, expect, it } from 'vitest'
import { bangunPohonBerkasus, bangunPohonBerurutan, periksaStrukPercabangan } from '../../kombinatorika/lib/percabangan.js'
import type { SituasiPercabangan } from '../../kombinatorika/lib/percabangan.js'

const SITUASI_KAFE: SituasiPercabangan = {
  teks: 'Sebuah kafe menyediakan dua paket sarapan...',
  labelKasus: ['Paket A', 'Paket B'],
  opsiPerKasus: [
    ['Nasi goreng', 'Bubur ayam', 'Roti bakar'],
    ['Teh', 'Kopi', 'Susu', 'Air putih'],
  ],
  benar: 'berkasus',
}

describe('bangunPohonBerkasus', () => {
  const pohon = bangunPohonBerkasus(SITUASI_KAFE)

  it('menghasilkan 2 cabang, satu per kasus', () => {
    expect(pohon.anak).toHaveLength(2)
  })

  it('jumlahDaun total = 3 + 4 = 7', () => {
    expect(pohon.jumlahDaun).toBe(7)
  })

  it('per-cabang jumlahDaun sesuai panjang opsi kasusnya masing-masing', () => {
    const [cabangA, cabangB] = pohon.anak
    if (cabangA?.kind !== 'cabang' || cabangB?.kind !== 'cabang') throw new Error('expected cabang')
    expect(cabangA.jumlahDaun).toBe(3)
    expect(cabangB.jumlahDaun).toBe(4)
  })

  it('labelOpsi cabang cocok dengan labelKasus', () => {
    const [cabangA, cabangB] = pohon.anak
    if (cabangA?.kind !== 'cabang' || cabangB?.kind !== 'cabang') throw new Error('expected cabang')
    expect(cabangA.labelOpsi).toBe('Paket A')
    expect(cabangB.labelOpsi).toBe('Paket B')
  })
})

describe('bangunPohonBerurutan', () => {
  const pohon = bangunPohonBerurutan(SITUASI_KAFE)

  it('menghasilkan cabang sebanyak opsiPerKasus[0].length (3)', () => {
    expect(pohon.anak).toHaveLength(3)
  })

  it('tiap cabang punya anak sebanyak opsiPerKasus[1].length (4), seragam', () => {
    for (const cabang of pohon.anak) {
      if (cabang.kind !== 'cabang') throw new Error('expected cabang')
      expect(cabang.anak).toHaveLength(4)
    }
  })

  it('jumlahDaun total = 3 x 4 = 12', () => {
    expect(pohon.jumlahDaun).toBe(12)
  })

  it('label daun memuat KEDUA fragmen labelKasus -- regression guard supaya inkoherensi tetap terlihat', () => {
    const cabangPertama = pohon.anak[0]
    if (cabangPertama?.kind !== 'cabang') throw new Error('expected cabang')
    const daunPertama = cabangPertama.anak[0]
    if (daunPertama?.kind !== 'daun') throw new Error('expected daun')
    expect(daunPertama.label).toContain('Paket A')
    expect(daunPertama.label).toContain('Paket B')
  })
})

describe('sanity lintas-pohon', () => {
  it('angka salah (berurutan) sengaja lebih besar dari angka benar (berkasus) pada skenario ini', () => {
    expect(bangunPohonBerurutan(SITUASI_KAFE).jumlahDaun).toBeGreaterThan(bangunPohonBerkasus(SITUASI_KAFE).jumlahDaun)
  })
})

describe('periksaStrukPercabangan', () => {
  it('true kalau pilihan cocok situasi.benar (berkasus)', () => {
    expect(periksaStrukPercabangan('berkasus', SITUASI_KAFE)).toBe(true)
  })

  it('false kalau pilihan tidak cocok', () => {
    expect(periksaStrukPercabangan('berurutan', SITUASI_KAFE)).toBe(false)
  })

  it('tidak di-hardcode -- diuji juga dengan situasi ber-benar:berurutan', () => {
    const situasiBerurutan: SituasiPercabangan = { ...SITUASI_KAFE, benar: 'berurutan' }
    expect(periksaStrukPercabangan('berurutan', situasiBerurutan)).toBe(true)
    expect(periksaStrukPercabangan('berkasus', situasiBerurutan)).toBe(false)
  })
})
