import { describe, expect, it } from 'vitest'
import { jalurDuduk, urutanPengisian } from '../../kombinatorika/components/PeragaKursi.js'
import { lessonC07 } from '../../kombinatorika/content/c07-pembatasan.js'
import { lessonC07En } from '../../kombinatorika/content/en/c07-pembatasan.js'

describe('jalurDuduk (panggung C07)', () => {
  const p = lessonC07.pembatasan

  it('kursi terlarang diisi terakhir: 4 sah, 2 buntu, cabang tidak seragam', () => {
    const urutan = urutanPengisian(p, 'terakhir')
    expect(urutan[urutan.length - 1]).toBe(p.kursiTerlarang)
    const j = jalurDuduk(p, urutan)
    expect(j.sah).toHaveLength(4)
    expect(j.buntu).toHaveLength(2)
    // Setiap jalur buntu berakhir dengan orang terlarang di kursi terlarang.
    const ani = p.orang.indexOf(p.orangTerlarang)
    for (const b of j.buntu) expect(b[b.length - 1]).toBe(ani)
    // Tidak seragam: banyak daun sah per pilihan pertama berbeda-beda.
    const perAwal = p.orang.map((_, i) => j.sah.filter((k) => k[0] === i).length)
    expect(new Set(perAwal).size).toBeGreaterThan(1)
  })

  it('kursi terlarang diisi dulu: 4 sah, tanpa buntu, 2 x 2 x 1 seragam', () => {
    const j = jalurDuduk(p, urutanPengisian(p, 'dulu'))
    expect(j.sah).toHaveLength(4)
    expect(j.buntu).toHaveLength(0)
    const perAwal = [...new Set(j.sah.map((k) => k[0]))].map((a) => j.sah.filter((k) => k[0] === a).length)
    expect(perAwal).toEqual([2, 2])
  })

  it('versi Inggris memberi hitungan yang sama', () => {
    const pe = lessonC07En.pembatasan
    for (const m of ['terakhir', 'dulu'] as const) {
      const a = jalurDuduk(p, urutanPengisian(p, m))
      const b = jalurDuduk(pe, urutanPengisian(pe, m))
      expect([b.sah.length, b.buntu.length]).toEqual([a.sah.length, a.buntu.length])
    }
  })
})
