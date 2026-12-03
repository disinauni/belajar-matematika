import { describe, expect, it } from 'vitest'
import {
  hitungKombinasi,
  pasanganDenganKombinasi,
  periksaArgumenKelas,
  periksaKlaimUkuran,
  ukurKelompok,
} from '../../kombinatorika/lib/kelas-susunan.js'
import { hitungFaktorial, hitungPermutasiR } from '../../kombinatorika/lib/faktorial.js'

describe('ukurKelompok (kom.C14)', () => {
  it('peraga: 4 buah pilih 3 -> 24 susunan, 4 kelompok, semua berukuran 6', () =>
    expect(ukurKelompok(4, 3)).toEqual({ jumlahSusunan: 24, jumlahKelompok: 4, terkecil: 6, terbesar: 6 }))
  it('untuk SEMUA 1<=k<=n<=7: terkecil = terbesar = k! (klaim inti korpus, diuji tuntas)', () => {
    for (let n = 1; n <= 7; n++)
      for (let k = 1; k <= n; k++) {
        const h = ukurKelompok(n, k)
        expect(h.terkecil).toBe(hitungFaktorial(k))
        expect(h.terbesar).toBe(hitungFaktorial(k))
        expect(h.jumlahSusunan).toBe(hitungPermutasiR(n, k))
        expect(h.jumlahKelompok * hitungFaktorial(k)).toBe(h.jumlahSusunan)
      }
  })
  it('degenerate -> nol, tak throw', () => {
    expect(ukurKelompok(8, 2).jumlahKelompok).toBe(0)
    expect(ukurKelompok(3, 0).jumlahKelompok).toBe(0)
    expect(ukurKelompok(3, 4).jumlahKelompok).toBe(0)
  })
})

describe('periksaKlaimUkuran', () => {
  const h = ukurKelompok(5, 3)
  it('klaim 6 untuk (5,3) benar', () => expect(periksaKlaimUkuran(6, h)).toBe(true))
  it('klaim 3 (k, bukan k!) salah', () => expect(periksaKlaimUkuran(3, h)).toBe(false))
  it('klaim 120 (n!) salah', () => expect(periksaKlaimUkuran(120, h)).toBe(false))
  it('hasil kosong selalu salah', () => expect(periksaKlaimUkuran(0, ukurKelompok(9, 2))).toBe(false))
})

describe('hitungKombinasi', () => {
  it('C(4,3)=4, C(7,3)=35, C(5,2)=10, C(9,4)=126', () => {
    expect(hitungKombinasi(4, 3)).toBe(4)
    expect(hitungKombinasi(7, 3)).toBe(35)
    expect(hitungKombinasi(5, 2)).toBe(10)
    expect(hitungKombinasi(9, 4)).toBe(126)
  })
  it('selalu bulat untuk 0<=k<=n<=12 (bukan kebetulan: kelompoknya sama besar)', () => {
    for (let n = 0; n <= 12; n++) for (let k = 0; k <= n; k++) expect(Number.isInteger(hitungKombinasi(n, k))).toBe(true)
  })
  it('= jumlahKelompok hasil enumerasi untuk n<=7 (dua sumber independen)', () => {
    for (let n = 1; n <= 7; n++) for (let k = 1; k <= n; k++) expect(hitungKombinasi(n, k)).toBe(ukurKelompok(n, k).jumlahKelompok)
  })
  it('di luar rentang -> 0', () => {
    expect(hitungKombinasi(3, 4)).toBe(0)
    expect(hitungKombinasi(3, -1)).toBe(0)
  })
})

describe('pasanganDenganKombinasi', () => {
  it('target MANIP 35 tercapai tepat lewat (7,3) dan (7,4)', () =>
    expect(pasanganDenganKombinasi(35, 7)).toEqual([[7, 3], [7, 4]]))
})

describe('periksaArgumenKelas', () => {
  it('urutan kanonik benar', () => expect(periksaArgumenKelas(['susun-k', 'partisi', 'sama-besar', 'total', 'bagi'])).toBe('benar'))
  it('dua premis bertukar tetap benar (predikat, bukan exact-match)', () =>
    expect(periksaArgumenKelas(['partisi', 'susun-k', 'sama-besar', 'total', 'bagi'])).toBe('benar'))
  it('memuat pengecoh mantra -> ada-pengecoh', () =>
    expect(periksaArgumenKelas(['susun-k', 'partisi', 'sama-besar', 'total', 'mantra'])).toBe('ada-pengecoh'))
  it('pengecoh bagi-n / kali-k juga ditolak', () => {
    expect(periksaArgumenKelas(['bagi-n'])).toBe('ada-pengecoh')
    expect(periksaArgumenKelas(['susun-k', 'partisi', 'sama-besar', 'total', 'bagi', 'kali-k'])).toBe('ada-pengecoh')
  })
  it('kurang potongan -> kurang', () => expect(periksaArgumenKelas(['susun-k', 'sama-besar', 'total', 'bagi'])).toBe('kurang'))
  it('kesimpulan sebelum premis -> urutan-salah', () => {
    expect(periksaArgumenKelas(['bagi', 'susun-k', 'partisi', 'sama-besar', 'total'])).toBe('urutan-salah')
    expect(periksaArgumenKelas(['susun-k', 'sama-besar', 'partisi', 'total', 'bagi'])).toBe('urutan-salah')
  })
})
