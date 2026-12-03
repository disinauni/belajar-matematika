import { describe, expect, it } from 'vitest'
import { hitungMemenuhi, hitungSemesta, hitungTidakMemenuhi } from '../../kombinatorika/lib/komplemen.js'
import type { KriteriaDadu } from '../../kombinatorika/lib/komplemen.js'

describe('skenario utama: 4 lemparan, cari 1 sisi (angka 6)', () => {
  const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 4, banyakSisiDicari: 1 }
  it('semesta = 1296', () => expect(hitungSemesta(k)).toBe(1296))
  it('tidakMemenuhi = 625', () => expect(hitungTidakMemenuhi(k)).toBe(625))
  it('memenuhi = 671', () => expect(hitungMemenuhi(k)).toBe(671))
})

describe('skenario transfer: 3 lemparan, cari genap (3 sisi)', () => {
  const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 3, banyakSisiDicari: 3 }
  it('semesta = 216', () => expect(hitungSemesta(k)).toBe(216))
  it('tidakMemenuhi = 27', () => expect(hitungTidakMemenuhi(k)).toBe(27))
  it('memenuhi = 189', () => expect(hitungMemenuhi(k)).toBe(189))
})

describe('crossover k=3 vs k=4 -- guard regresi titik pedagogis PRED', () => {
  it('k=3: tidakMemenuhi(125) > memenuhi(91) -- komplemen masih mayoritas', () => {
    const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 3, banyakSisiDicari: 1 }
    expect(hitungTidakMemenuhi(k)).toBe(125)
    expect(hitungMemenuhi(k)).toBe(91)
    expect(hitungTidakMemenuhi(k)).toBeGreaterThan(hitungMemenuhi(k))
  })

  it('k=4: tidakMemenuhi(625) < memenuhi(671) -- komplemen berbalik jadi minoritas', () => {
    const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 4, banyakSisiDicari: 1 }
    expect(hitungTidakMemenuhi(k)).toBe(625)
    expect(hitungMemenuhi(k)).toBe(671)
    expect(hitungTidakMemenuhi(k)).toBeLessThan(hitungMemenuhi(k))
  })
})

describe('edge cases', () => {
  it('banyakSisiDicari=0 -- nol yang memenuhi, semua jadi tidakMemenuhi', () => {
    const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 4, banyakSisiDicari: 0 }
    expect(hitungTidakMemenuhi(k)).toBe(hitungSemesta(k))
    expect(hitungMemenuhi(k)).toBe(0)
  })

  it('banyakSisiDicari=sisiDadu -- semua memenuhi, nol yang tidakMemenuhi', () => {
    const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 4, banyakSisiDicari: 6 }
    expect(hitungTidakMemenuhi(k)).toBe(0)
    expect(hitungMemenuhi(k)).toBe(hitungSemesta(k))
  })

  it('banyakLemparan=0 -- tidak crash, hasil degenerate yang masuk akal', () => {
    const k: KriteriaDadu = { sisiDadu: 6, banyakLemparan: 0, banyakSisiDicari: 1 }
    expect(hitungSemesta(k)).toBe(1)
    expect(hitungTidakMemenuhi(k)).toBe(1)
    expect(hitungMemenuhi(k)).toBe(0)
  })
})
