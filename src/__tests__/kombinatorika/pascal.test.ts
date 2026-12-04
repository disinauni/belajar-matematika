import { describe, expect, it } from 'vitest'
import { barisPascal, belahHimpunan, periksaArgumenPascal, periksaNumPascal, ujiKriteriaTuntas } from '../../kombinatorika/lib/pascal.js'
import { hitungKombinasi } from '../../kombinatorika/lib/kelas-susunan.js'

describe('barisPascal (kom.C20)', () => {
  it('baris 6 = 1 6 15 20 15 6 1', () => expect(barisPascal(6)).toEqual([1, 6, 15, 20, 15, 6, 1]))
  it('rekurensi berlaku di seluruh n <= 10 (dari P/k!, bukan dari rekurensinya)', () => {
    for (let n = 1; n <= 10; n++)
      for (let k = 1; k < n; k++) expect(hitungKombinasi(n, k)).toBe(hitungKombinasi(n - 1, k - 1) + hitungKombinasi(n - 1, k))
  })
})

describe('belahHimpunan & ujiKriteriaTuntas', () => {
  it('terakhir (5,2): 4 memuat + 6 tidak = 10, tanpa irisan/terlewat', () =>
    expect(belahHimpunan('terakhir', 5, 2)).toMatchObject({ cacah: 10, cacahA: 4, cacahB: 6, irisan: [], terlewat: [] }))
  it('terakhir: sah di seluruh 45 kasus 2<=n<=10', () =>
    expect(ujiKriteriaTuntas('terakhir')).toEqual({ sah: true, diuji: 45, kasusTakLepas: 0, kasusTakMenutupi: 0 }))
  it('terakhir-pertama: tak lepas DAN tak menutupi', () => {
    const h = ujiKriteriaTuntas('terakhir-pertama')
    expect(h.sah).toBe(false)
    expect(h.kasusTakLepas).toBeGreaterThan(0)
    expect(h.kasusTakMenutupi).toBeGreaterThan(0)
    // contoh diutamakan yang memperlihatkan irisan DAN terlewat sekaligus
    expect(h.contoh?.irisan.length).toBeGreaterThan(0)
    expect(h.contoh?.terlewat.length).toBeGreaterThan(0)
    expect(h.contoh).toMatchObject({ n: 4, k: 2 })
  })
  it('terakhir-pertama (4,2): {0,3} di irisan, {1,2} terlewat', () => {
    const b = belahHimpunan('terakhir-pertama', 4, 2)
    expect(b.irisan).toEqual([[0, 3]])
    expect(b.terlewat).toEqual([[1, 2]])
  })
  it('keduanya: selalu lepas, tak pernah menutupi', () => {
    const h = ujiKriteriaTuntas('keduanya')
    expect(h.kasusTakLepas).toBe(0)
    expect(h.kasusTakMenutupi).toBe(45)
  })
})

describe('periksaArgumenPascal', () => {
  it('kanonik benar', () => expect(periksaArgumenPascal(['tandai', 'memuat', 'tidak', 'lepas', 'simpul'])).toBe('benar'))
  it('lepas sebelum kasus juga benar', () => expect(periksaArgumenPascal(['tandai', 'lepas', 'tidak', 'memuat', 'simpul'])).toBe('benar'))
  it('pengecoh pola', () => expect(periksaArgumenPascal(['pola', 'simpul'])).toBe('ada-pengecoh'))
  it('tanpa lepas -> kurang', () => expect(periksaArgumenPascal(['tandai', 'memuat', 'tidak', 'simpul'])).toBe('kurang'))
  it('simpulan tidak terakhir -> urutan-salah', () => expect(periksaArgumenPascal(['tandai', 'memuat', 'simpul', 'tidak', 'lepas'])).toBe('urutan-salah'))
})

describe('periksaNumPascal', () => {
  it('C(7,2) = 21', () => expect(periksaNumPascal(21, 7, 2)).toBe('benar'))
  it('35 = C(7,3) (kolom bergeser satu) -> indeks-mulai-satu', () => expect(periksaNumPascal(35, 7, 2)).toBe('indeks-mulai-satu'))
  it('28 = C(8,2) (baris bergeser satu) -> indeks-mulai-satu', () => expect(periksaNumPascal(28, 7, 2)).toBe('indeks-mulai-satu'))
  it('6 = C(6,1) (baris dan kolom bergeser) -> indeks-mulai-satu', () => expect(periksaNumPascal(6, 7, 2)).toBe('indeks-mulai-satu'))
  it('lainnya -> salah', () => expect(periksaNumPascal(42, 7, 2)).toBe('salah'))
})
