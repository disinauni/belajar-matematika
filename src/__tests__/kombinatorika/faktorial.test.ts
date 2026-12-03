import { describe, expect, it } from 'vitest'
import {
  acakLangkahDerivasi,
  acakLangkahFaktorial,
  faktorTurun,
  hitungPermutasiR,
  nilaiBentukFaktorial,
  periksaBentukFaktorial,
  periksaFaktorTurun,
  hitungFaktorial,
  hitungFaktorialRekursif,
  periksaUrutanDerivasi,
  periksaUrutanFaktorial,
  ujiRelasiRekursifTuntas,
  urutanPilihanTersisa,
} from '../../kombinatorika/lib/faktorial.js'
import { generateSemuaSusunan } from '../../kombinatorika/lib/susunan.js'
import type { LangkahDerivasi, LangkahFaktorial } from '../../kombinatorika/lib/faktorial.js'

describe('hitungFaktorial', () => {
  it('0! = 1 (konvensi)', () => expect(hitungFaktorial(0)).toBe(1))
  it('1! = 1', () => expect(hitungFaktorial(1)).toBe(1))
  it('4! = 24', () => expect(hitungFaktorial(4)).toBe(24))
  it('5! = 120', () => expect(hitungFaktorial(5)).toBe(120))
  it('6! = 720', () => expect(hitungFaktorial(6)).toBe(720))
  it('7! = 5040 (bukan "ratusan" -- persis kutipan miskonsepsi korpus)', () => expect(hitungFaktorial(7)).toBe(5040))
  it('n negatif -> 0 (degenerate, tak pernah throw)', () => {
    expect(hitungFaktorial(-1)).toBe(0)
    expect(hitungFaktorial(-5)).toBe(0)
  })
})

describe('urutanPilihanTersisa', () => {
  it('n=4 -> [4,3,2,1]', () => expect(urutanPilihanTersisa(4)).toEqual([4, 3, 2, 1]))
  it('n=1 -> [1]', () => expect(urutanPilihanTersisa(1)).toEqual([1]))
  it('n<=0 -> []', () => {
    expect(urutanPilihanTersisa(0)).toEqual([])
    expect(urutanPilihanTersisa(-3)).toEqual([])
  })
})

describe('acakLangkahFaktorial / periksaUrutanFaktorial', () => {
  const langkahBenar: readonly LangkahFaktorial[] = urutanPilihanTersisa(5).map((v) => ({
    id: String(v),
    label: String(v),
  }))

  it('shuffle deterministik per-seed', () => {
    const acak1 = acakLangkahFaktorial(langkahBenar, 7)
    const acak2 = acakLangkahFaktorial(langkahBenar, 7)
    expect(acak1.map((l) => l.id)).toEqual(acak2.map((l) => l.id))
  })

  it('shuffle tetap berisi semua elemen yang sama', () => {
    const acak = acakLangkahFaktorial(langkahBenar, 3)
    expect([...acak].map((l) => l.id).sort()).toEqual(langkahBenar.map((l) => l.id).sort())
  })

  it('urutan benar [5,4,3,2,1] -> true', () => {
    expect(periksaUrutanFaktorial(['5', '4', '3', '2', '1'], langkahBenar)).toBe(true)
  })

  it('urutan salah -> false', () => {
    expect(periksaUrutanFaktorial(['1', '2', '3', '4', '5'], langkahBenar)).toBe(false)
    expect(periksaUrutanFaktorial(['5', '4', '3', '2'], langkahBenar)).toBe(false)
  })

  it('panjang tak sama -> false', () => {
    expect(periksaUrutanFaktorial(['5', '4'], langkahBenar)).toBe(false)
  })
})

describe('cross-check: enumerasi (susunan.ts) vs formula (hitungFaktorial) -- inti pedagogis DRAG', () => {
  it('generateSemuaSusunan(6,6).length === hitungFaktorial(6)', () => {
    expect(generateSemuaSusunan(6, 6)).toHaveLength(hitungFaktorial(6))
  })

  it('generateSemuaSusunan(7,7).length === hitungFaktorial(7)', () => {
    expect(generateSemuaSusunan(7, 7)).toHaveLength(hitungFaktorial(7))
  })

  it('generateSemuaSusunan(4,4).length === hitungFaktorial(4)', () => {
    expect(generateSemuaSusunan(4, 4)).toHaveLength(hitungFaktorial(4))
  })
})

describe('hitungFaktorialRekursif', () => {
  it('0! = 1 (basis)', () => expect(hitungFaktorialRekursif(0)).toBe(1))
  it('1! = 1', () => expect(hitungFaktorialRekursif(1)).toBe(1))
  it('4! = 24', () => expect(hitungFaktorialRekursif(4)).toBe(24))
  it('5! = 120', () => expect(hitungFaktorialRekursif(5)).toBe(120))
  it('n negatif -> 0 (degenerate, tak pernah throw)', () => {
    expect(hitungFaktorialRekursif(-1)).toBe(0)
    expect(hitungFaktorialRekursif(-5)).toBe(0)
  })

  it('sepakat dengan hitungFaktorial (iteratif) untuk n=0..10 -- differential test, dua struktur kontrol berbeda', () => {
    for (let n = 0; n <= 10; n++) {
      expect(hitungFaktorialRekursif(n)).toBe(hitungFaktorial(n))
    }
  })
})

describe('ujiRelasiRekursifTuntas', () => {
  it('batasN=1 -> semuaBenar:true, diuji:1', () => {
    expect(ujiRelasiRekursifTuntas(1)).toEqual({ semuaBenar: true, diuji: 1 })
  })

  it('batasN=5 -> semuaBenar:true, diuji:5', () => {
    expect(ujiRelasiRekursifTuntas(5)).toEqual({ semuaBenar: true, diuji: 5 })
  })

  it('batasN=10 -> semuaBenar:true, diuji:10', () => {
    expect(ujiRelasiRekursifTuntas(10)).toEqual({ semuaBenar: true, diuji: 10 })
  })
})

describe('acakLangkahDerivasi / periksaUrutanDerivasi', () => {
  const langkahBenar: readonly LangkahDerivasi[] = [
    { id: 'a', label: '1! = 1' },
    { id: 'b', label: '1! = 1 \\times 0!' },
    { id: 'c', label: '1 = 1 \\times 0!' },
    { id: 'd', label: '0! = 1' },
  ]

  it('shuffle deterministik per-seed', () => {
    const acak1 = acakLangkahDerivasi(langkahBenar, 7)
    const acak2 = acakLangkahDerivasi(langkahBenar, 7)
    expect(acak1.map((l) => l.id)).toEqual(acak2.map((l) => l.id))
  })

  it('shuffle tetap berisi semua elemen yang sama', () => {
    const acak = acakLangkahDerivasi(langkahBenar, 3)
    expect([...acak].map((l) => l.id).sort()).toEqual(langkahBenar.map((l) => l.id).sort())
  })

  it('urutan benar [a,b,c,d] -> true', () => {
    expect(periksaUrutanDerivasi(['a', 'b', 'c', 'd'], langkahBenar)).toBe(true)
  })

  it('urutan salah -> false', () => {
    expect(periksaUrutanDerivasi(['d', 'c', 'b', 'a'], langkahBenar)).toBe(false)
  })

  it('panjang tak sama -> false', () => {
    expect(periksaUrutanDerivasi(['a', 'b'], langkahBenar)).toBe(false)
  })
})

describe('kom.C13 -- permutasi r dari n', () => {
  it('faktorTurun(7,3) = [7,6,5] -- tepat r faktor', () => expect(faktorTurun(7, 3)).toEqual([7, 6, 5]))
  it('faktorTurun(5,5) = urutanPilihanTersisa(5) -- r=n bukan kasus khusus', () =>
    expect(faktorTurun(5, 5)).toEqual(urutanPilihanTersisa(5)))
  it('faktorTurun degenerate -> []', () => {
    expect(faktorTurun(3, 0)).toEqual([])
    expect(faktorTurun(3, 4)).toEqual([])
    expect(faktorTurun(3, -1)).toEqual([])
  })
  it('angka lesson: P(5,3)=60, P(7,3)=210, P(8,3)=336, P(9,4)=3024', () => {
    expect(hitungPermutasiR(5, 3)).toBe(60)
    expect(hitungPermutasiR(7, 3)).toBe(210)
    expect(hitungPermutasiR(8, 3)).toBe(336)
    expect(hitungPermutasiR(9, 4)).toBe(3024)
  })
  it('r=0 -> 1, r>n -> 0, r<0 -> 0', () => {
    expect(hitungPermutasiR(4, 0)).toBe(1)
    expect(hitungPermutasiR(4, 5)).toBe(0)
    expect(hitungPermutasiR(4, -1)).toBe(0)
  })
  it('P(n,r) = n!/(n-r)! untuk semua 0<=r<=n<=10', () => {
    for (let n = 0; n <= 10; n++)
      for (let r = 0; r <= n; r++) expect(hitungPermutasiR(n, r)).toBe(hitungFaktorial(n) / hitungFaktorial(n - r))
  })
  it('P(n,r) = cacah enumerasi generateSemuaSusunan(n,r) untuk 1<=r<=n<=6 (dua sumber independen)', () => {
    for (let n = 1; n <= 6; n++)
      for (let r = 1; r <= n; r++) expect(hitungPermutasiR(n, r)).toBe(generateSemuaSusunan(n, r).length)
  })
  it('P(n,n) = n! -- penyebut 0! = 1 (C12)', () => {
    for (let n = 0; n <= 8; n++) expect(hitungPermutasiR(n, n)).toBe(hitungFaktorial(n))
  })
})

describe('periksaFaktorTurun', () => {
  it('[7,6,5] untuk (7,3) -> benar', () => expect(periksaFaktorTurun([7, 6, 5], 7, 3)).toBe('benar'))
  it('kelebihan faktor -> cacah-salah', () => expect(periksaFaktorTurun([7, 6, 5, 4], 7, 3)).toBe('cacah-salah'))
  it('seluruh n faktor (lupa berhenti) -> cacah-salah', () =>
    expect(periksaFaktorTurun([7, 6, 5, 4, 3, 2, 1], 7, 3)).toBe('cacah-salah'))
  it('kurang faktor -> cacah-salah', () => expect(periksaFaktorTurun([7, 6], 7, 3)).toBe('cacah-salah'))
  it('r faktor tapi salah urutan/isi -> urutan-salah', () => {
    expect(periksaFaktorTurun([5, 6, 7], 7, 3)).toBe('urutan-salah')
    expect(periksaFaktorTurun([3, 2, 1], 7, 3)).toBe('urutan-salah')
  })
})

describe('periksaBentukFaktorial & nilaiBentukFaktorial', () => {
  it('7!/4! benar untuk (7,3)', () => expect(periksaBentukFaktorial({ pembilang: 7, penyebut: [4] }, 7, 3)).toBe(true))
  it('7!/3! (r di penyebut) salah', () => expect(periksaBentukFaktorial({ pembilang: 7, penyebut: [3] }, 7, 3)).toBe(false))
  it('7!/(3!4!) (kontaminasi C14) salah', () =>
    expect(periksaBentukFaktorial({ pembilang: 7, penyebut: [3, 4] }, 7, 3)).toBe(false))
  it('nilai: 7!/4!=210, 7!/3!=840, 7!/(3!4!)=35 -- tiga angka berbeda', () => {
    expect(nilaiBentukFaktorial({ pembilang: 7, penyebut: [4] })).toBe(210)
    expect(nilaiBentukFaktorial({ pembilang: 7, penyebut: [3] })).toBe(840)
    expect(nilaiBentukFaktorial({ pembilang: 7, penyebut: [3, 4] })).toBe(35)
  })
})
