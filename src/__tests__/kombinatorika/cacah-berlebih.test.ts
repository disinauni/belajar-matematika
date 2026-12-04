import { describe, expect, it } from 'vitest'
import { daftarCara, panitiaSah, periksaKelipatan, rinciPerObjek } from '../../kombinatorika/lib/cacah-berlebih.js'
import { hitungKombinasi } from '../../kombinatorika/lib/kelas-susunan.js'

const KECIL = { n: 7, perempuan: [0, 2, 4], k: 2 } as const // 3 perempuan + 4 laki-laki
const BESAR = { n: 10, perempuan: [0, 2, 4], k: 3 } as const // 3 + 7

describe('daftarCara (kom.C19)', () => {
  it('perempuan-dulu (3P4L, k=2): 3 × 6 = 18 -- wajar (< 21 semua panitia) dan salah', () => expect(daftarCara('perempuan-dulu', KECIL)).toHaveLength(18))
  it('syarat "wajar": cacah berlebih < semua panitia, di kedua soal (w·k < n)', () => {
    expect(daftarCara('perempuan-dulu', KECIL).length).toBeLessThan(hitungKombinasi(7, 2))
    expect(daftarCara('perempuan-dulu', BESAR).length).toBeLessThan(hitungKombinasi(10, 3))
  })
  it('jawaban benar 15 = C(7,2) − C(4,2)', () => expect(panitiaSah(KECIL)).toHaveLength(hitungKombinasi(7, 2) - hitungKombinasi(4, 2)))
  it('komplemen dan per-kasus sama-sama 15', () => {
    expect(daftarCara('komplemen', KECIL)).toHaveLength(15)
    expect(daftarCara('per-kasus', KECIL)).toHaveLength(15)
  })
  it('soal PG (3P7L, k=3): 3 × C(9,2) = 108 vs C(10,3) − C(7,3) = 85', () => {
    expect(daftarCara('perempuan-dulu', BESAR)).toHaveLength(3 * hitungKombinasi(9, 2))
    expect(panitiaSah(BESAR)).toHaveLength(85)
  })
})

describe('rinciPerObjek', () => {
  it('perempuan-dulu (KECIL): 3 panitia (dua perempuan) terhitung 2 kali, tak ada yang terlewat/asing', () => {
    const r = rinciPerObjek(daftarCara('perempuan-dulu', KECIL), panitiaSah(KECIL))
    expect(r.objek.filter((o) => o.kali === 2).map((o) => o.panitia)).toEqual([[0, 2], [0, 4], [2, 4]])
    expect(r.objek.filter((o) => o.kali === 1)).toHaveLength(12)
    expect(r).toMatchObject({ cacahCara: 18, cacahBenar: 15, berlebih: 3, terlewat: 0, asing: [] })
  })
  it('perempuan-dulu (BESAR): panitia dengan j perempuan terhitung j kali -- 63×1, 21×2, 1×3', () => {
    const r = rinciPerObjek(daftarCara('perempuan-dulu', BESAR), panitiaSah(BESAR))
    const sebaran = [1, 2, 3].map((j) => r.objek.filter((o) => o.kali === j).length)
    expect(sebaran).toEqual([63, 21, 1])
    expect(r.berlebih).toBe(23)
  })
  it('komplemen: setiap objek tepat sekali', () => {
    const r = rinciPerObjek(daftarCara('komplemen', KECIL), panitiaSah(KECIL))
    expect(r.objek.every((o) => o.kali === 1)).toBe(true)
    expect(r.berlebih).toBe(0)
  })
  it('objek asing dan terlewat terdeteksi', () => {
    const r = rinciPerObjek([[1, 3], [0, 1]], panitiaSah(KECIL))
    expect(r.asing).toEqual([[1, 3]])
    expect(r.terlewat).toBe(14)
  })
})

describe('periksaKelipatan', () => {
  const r = rinciPerObjek(daftarCara('perempuan-dulu', KECIL), panitiaSah(KECIL))
  it('isian tepat -> kosong', () => expect(periksaKelipatan({ '0,2': 2, '0,4': 2, '2,4': 2 }, r)).toEqual([]))
  it('lupa satu -> kunci itu salah', () => expect(periksaKelipatan({ '0,2': 2, '0,4': 2 }, r)).toEqual(['2,4']))
  it('menandai panitia campuran sebagai ganda -> salah', () =>
    expect(periksaKelipatan({ '0,1': 2, '0,2': 2, '0,4': 2, '2,4': 2 }, r)).toEqual(['0,1']))
})
