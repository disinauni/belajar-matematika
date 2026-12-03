import { describe, expect, it } from 'vitest'
import {
  buatSoalCocokUrutan,
  generateSemuaSusunan,
  kelompokkanUrutan,
  kunciSetUrutan,
  labelKelompokUrutan,
  labelSusunan,
  semuaPasanganCocokUrutan,
} from '../../kombinatorika/lib/susunan.js'
import type { Kombinasi } from '../../kombinatorika/lib/types.js'
import type { PasanganUrutan } from '../../kombinatorika/lib/susunan.js'

const NAMA_KELERENG = ['Merah', 'Biru', 'Hijau']

describe('generateSemuaSusunan', () => {
  it('n=3, r=2 -> 6 tupel unik', () => {
    const hasil = generateSemuaSusunan(3, 2)
    expect(hasil).toHaveLength(6)
    const kunciUnik = new Set(hasil.map((s) => s.join(',')))
    expect(kunciUnik.size).toBe(6)
  })

  it('n=5, r=3 -> 60 tupel', () => {
    expect(generateSemuaSusunan(5, 3)).toHaveLength(60)
  })

  it('tiap tupel berisi indeks berbeda (tanpa pengulangan)', () => {
    for (const s of generateSemuaSusunan(4, 3)) {
      expect(new Set(s).size).toBe(s.length)
    }
  })

  it('edge: r > n -> []', () => {
    expect(generateSemuaSusunan(3, 5)).toEqual([])
  })

  it('edge: r <= 0 -> []', () => {
    expect(generateSemuaSusunan(3, 0)).toEqual([])
    expect(generateSemuaSusunan(3, -1)).toEqual([])
  })

  it('edge: n <= 0 -> []', () => {
    expect(generateSemuaSusunan(0, 1)).toEqual([])
    expect(generateSemuaSusunan(-2, 1)).toEqual([])
  })
})

describe('kunciSetUrutan', () => {
  it('[0,1] dan [1,0] -> kunci sama', () => {
    expect(kunciSetUrutan([0, 1])).toBe(kunciSetUrutan([1, 0]))
  })

  it('[0,1] dan [0,2] -> kunci beda', () => {
    expect(kunciSetUrutan([0, 1])).not.toBe(kunciSetUrutan([0, 2]))
  })
})

describe('labelSusunan / labelKelompokUrutan', () => {
  it('labelSusunan pakai panah, urutan asli dipertahankan', () => {
    expect(labelSusunan([0, 1], NAMA_KELERENG)).toBe('Merah → Biru')
    expect(labelSusunan([1, 0], NAMA_KELERENG)).toBe('Biru → Merah')
  })

  it('labelKelompokUrutan pakai kurung kurawal, terurut-indeks', () => {
    expect(labelKelompokUrutan([1, 0], NAMA_KELERENG)).toBe('{Merah, Biru}')
    expect(labelKelompokUrutan([0, 1], NAMA_KELERENG)).toBe('{Merah, Biru}')
  })

  it('indeks di luar jangkauan -> "?" defensif', () => {
    expect(labelSusunan([0, 99], NAMA_KELERENG)).toBe('Merah → ?')
    expect(labelKelompokUrutan([99, 0], NAMA_KELERENG)).toBe('{Merah, ?}')
  })
})

describe('kelompokkanUrutan', () => {
  const semua = generateSemuaSusunan(3, 2)

  it('urutanPenting=true -> 6 grup, masing-masing 1 anggota', () => {
    const grup = kelompokkanUrutan(semua, NAMA_KELERENG, true)
    expect(grup).toHaveLength(6)
    for (const g of grup) expect(g.anggota).toHaveLength(1)
  })

  it('urutanPenting=false -> 3 grup, masing-masing 2 anggota', () => {
    const grup = kelompokkanUrutan(semua, NAMA_KELERENG, false)
    expect(grup).toHaveLength(3)
    for (const g of grup) expect(g.anggota).toHaveLength(2)
  })

  it('label grup tidak-berurutan pakai format kurung kurawal', () => {
    const grup = kelompokkanUrutan(semua, NAMA_KELERENG, false)
    for (const g of grup) expect(g.label).toMatch(/^\{.+\}$/)
  })

  it('semuaSusunan kosong -> array kosong', () => {
    expect(kelompokkanUrutan([], NAMA_KELERENG, true)).toEqual([])
    expect(kelompokkanUrutan([], NAMA_KELERENG, false)).toEqual([])
  })
})

describe('tabel MANIP: n=5, r=1..5, dua kolom urutanPenting true/false', () => {
  const NAMA_ABSTRAK = ['A', 'B', 'C', 'D', 'E']
  const kasus: ReadonlyArray<readonly [number, number, number]> = [
    // [r, jumlahKelompok saat urutanPenting=true, jumlahKelompok saat urutanPenting=false]
    [1, 5, 5],
    [2, 20, 10],
    [3, 60, 10],
    [4, 120, 5],
    [5, 120, 1],
  ]

  for (const [r, expectedTrue, expectedFalse] of kasus) {
    it(`r=${r}: urutanPenting=true -> ${expectedTrue}, urutanPenting=false -> ${expectedFalse}`, () => {
      const semua = generateSemuaSusunan(5, r)
      expect(kelompokkanUrutan(semua, NAMA_ABSTRAK, true)).toHaveLength(expectedTrue)
      expect(kelompokkanUrutan(semua, NAMA_ABSTRAK, false)).toHaveLength(expectedFalse)
    })
  }

  it('TIDAK ADA r (1..5) yang mencapai 10 kelompok saat urutanPenting=true', () => {
    for (const [r] of kasus) {
      const semua = generateSemuaSusunan(5, r)
      expect(kelompokkanUrutan(semua, NAMA_ABSTRAK, true)).not.toHaveLength(10)
    }
  })

  it('TEPAT r=2 dan r=3 yang mencapai 10 kelompok saat urutanPenting=false', () => {
    const rYangMencapai10 = kasus
      .filter(([, , expectedFalse]) => expectedFalse === 10)
      .map(([r]) => r)
    expect(rYangMencapai10).toEqual([2, 3])
  })
})

describe('buatSoalCocokUrutan / semuaPasanganCocokUrutan', () => {
  const pasangan: readonly PasanganUrutan[] = [
    { id: 'a', situasi: 'Situasi A', verdict: 'Verdict A' },
    { id: 'b', situasi: 'Situasi B', verdict: 'Verdict B' },
    { id: 'c', situasi: 'Situasi C', verdict: 'Verdict C' },
    { id: 'd', situasi: 'Situasi D', verdict: 'Verdict D' },
  ]

  it('panjang situasi dan verdict sama dengan jumlah pasangan', () => {
    const soal = buatSoalCocokUrutan(pasangan, 1)
    expect(soal.situasi).toHaveLength(4)
    expect(soal.verdict).toHaveLength(4)
  })

  it('shuffle deterministik per-seed', () => {
    const soal1 = buatSoalCocokUrutan(pasangan, 7)
    const soal2 = buatSoalCocokUrutan(pasangan, 7)
    expect(soal1.situasi.map((s) => s.id)).toEqual(soal2.situasi.map((s) => s.id))
    expect(soal1.verdict.map((v) => v.id)).toEqual(soal2.verdict.map((v) => v.id))
  })

  it('selesai iff semua id terkunci', () => {
    expect(semuaPasanganCocokUrutan(pasangan, new Set())).toBe(false)
    expect(semuaPasanganCocokUrutan(pasangan, new Set(['a', 'b', 'c']))).toBe(false)
    expect(semuaPasanganCocokUrutan(pasangan, new Set(['a', 'b', 'c', 'd']))).toBe(true)
  })

  it('pasangan kosong -> tidak pernah selesai', () => {
    expect(semuaPasanganCocokUrutan([], new Set())).toBe(false)
  })
})

describe('konsistensi lintas fungsi: PG scenario n=4,r=3', () => {
  it('P(4,3)=24 (urutanPenting) dan C(4,3)=4 (tidak) -- nilai PG-1/PG-2', () => {
    const semua: readonly Kombinasi[] = generateSemuaSusunan(4, 3)
    expect(semua).toHaveLength(24)
    expect(kelompokkanUrutan(semua, ['Ana', 'Budi', 'Cinta', 'Dedi'], true)).toHaveLength(24)
    expect(kelompokkanUrutan(semua, ['Ana', 'Budi', 'Cinta', 'Dedi'], false)).toHaveLength(4)
  })
})
