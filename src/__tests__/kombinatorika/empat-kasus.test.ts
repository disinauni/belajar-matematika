import { describe, expect, it } from 'vitest'
import { kelompokkan, kunciKelompok, partisi, periksaUrutanBerpikir, rumusKasus, semuaPenempatan, stirling2 } from '../../kombinatorika/lib/empat-kasus.js'

const KASUS = [
  [false, false],
  [true, false],
  [false, true],
  [true, true],
] as const

describe('empat kasus (kom.C26)', () => {
  it('81 penempatan untuk k=4, n=3', () => expect(semuaPenempatan(4, 3)).toHaveLength(81))
  it('cacah peraga boleh kosong: 81/15/14/4', () =>
    expect(KASUS.map(([o, k]) => kelompokkan(4, 3, o, k, true).length)).toEqual([81, 15, 14, 4]))
  it('cacah peraga tidak boleh kosong: 36/3/6/1', () =>
    expect(KASUS.map(([o, k]) => kelompokkan(4, 3, o, k, false).length)).toEqual([36, 3, 6, 1]))
  it('rumus ringkasan = hasil pengelompokan untuk semua k<=5, n<=4', () => {
    for (let k = 1; k <= 5; k++)
      for (let n = 1; n <= 4; n++)
        for (const [o, b] of KASUS)
          for (const kosong of [true, false]) expect(rumusKasus(k, n, o, b, kosong).nilai).toBe(kelompokkan(k, n, o, b, kosong).length)
  })
  it('kasus ketiga bukan n^k / n!', () => expect(81 / 6).not.toBe(14))
  it('label kanonik', () => {
    expect(kunciKelompok([0, 0, 1, 2], 3, true, false)).toBe('(2,1,1)')
    expect(kunciKelompok([0, 0, 1, 2], 3, false, true)).toBe(kunciKelompok([2, 2, 0, 1], 3, false, true))
    expect(kunciKelompok([0, 0, 1, 2], 3, true, true)).toBe('2+1+1')
  })
  it('stirling & partisi', () => {
    expect(stirling2(4, 2)).toBe(7)
    expect(partisi(5, 3, false)).toBe(5)
    expect(partisi(4, 3, true)).toBe(1)
  })
})

describe('periksaUrutanBerpikir', () => {
  const kunci = { objek: 'identik', kotak: 'beda', kosong: 'boleh', rumus: 'bintang' }
  const d = (langkah: 'objek' | 'kotak' | 'kosong' | 'rumus', nilai: string) => ({ langkah, nilai })
  it('benar', () => expect(periksaUrutanBerpikir([d('objek', 'identik'), d('kotak', 'beda'), d('kosong', 'boleh'), d('rumus', 'bintang')], kunci)).toBe('benar'))
  it('kosong boleh dijawab setelah rumus? tidak masalah selama objek & kotak duluan', () =>
    expect(periksaUrutanBerpikir([d('kotak', 'beda'), d('objek', 'identik'), d('rumus', 'bintang'), d('kosong', 'boleh')], kunci)).toBe('benar'))
  it('rumus duluan walau akhirnya benar', () =>
    expect(periksaUrutanBerpikir([d('rumus', 'bintang'), d('objek', 'identik'), d('kotak', 'beda'), d('kosong', 'boleh')], kunci)).toBe('rumus-duluan'))
  it('rumus di antara dua pertanyaan identitas', () =>
    expect(periksaUrutanBerpikir([d('objek', 'identik'), d('rumus', 'bintang'), d('kotak', 'beda'), d('kosong', 'boleh')], kunci)).toBe('rumus-duluan'))
  it('identitas salah', () => expect(periksaUrutanBerpikir([d('objek', 'beda'), d('kotak', 'beda'), d('kosong', 'boleh'), d('rumus', 'bintang')], kunci)).toBe('identitas-salah'))
  it('rumus salah', () => expect(periksaUrutanBerpikir([d('objek', 'identik'), d('kotak', 'beda'), d('kosong', 'boleh'), d('rumus', 'pangkat')], kunci)).toBe('rumus-salah'))
  it('belum lengkap', () => expect(periksaUrutanBerpikir([d('objek', 'identik')], kunci)).toBe('belum-lengkap'))
})
