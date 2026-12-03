import { describe, expect, it } from 'vitest'
import { lessonC09 } from '../../kombinatorika/content/c09-identitas.js'
import { lessonC10 } from '../../kombinatorika/content/c10-urutan.js'
import { lessonC11 } from '../../kombinatorika/content/c11-permutasi.js'
import { lessonC12 } from '../../kombinatorika/content/c12-definisi-rekursif.js'
import { lessonC13 } from '../../kombinatorika/content/c13-permutasi-r.js'
import { lessonC14 } from '../../kombinatorika/content/c14-kombinasi.js'
import { lessonC15 } from '../../kombinatorika/content/c15-simetri.js'
import { lessonC16 } from '../../kombinatorika/content/c16-objek-identik.js'
import { lessonC09En } from '../../kombinatorika/content/en/c09-identitas.js'
import { lessonC10En } from '../../kombinatorika/content/en/c10-urutan.js'
import { lessonC11En } from '../../kombinatorika/content/en/c11-permutasi.js'
import { lessonC12En } from '../../kombinatorika/content/en/c12-definisi-rekursif.js'
import { lessonC13En } from '../../kombinatorika/content/en/c13-permutasi-r.js'
import { lessonC14En } from '../../kombinatorika/content/en/c14-kombinasi.js'
import { lessonC15En } from '../../kombinatorika/content/en/c15-simetri.js'
import { lessonC16En } from '../../kombinatorika/content/en/c16-objek-identik.js'
import { hitungSusunanIdentik, kelompokKembar } from '../../kombinatorika/lib/objek-identik.js'

/*
 * Terjemahan<T> sudah memaksa field bilangan/boolean dan panjang tuple
 * sama. Yang lolos dari typecheck: angka yang DITULIS di dalam string
 * (opsi "24", verdict "→ 6 cara", prompt "8 pelari"). Di konten Indonesia
 * angka-angka itu sering dihitung lewat lib; di terjemahan ditulis literal,
 * jadi bisa salah ketik tanpa ketahuan. Tes ini membandingkan kumpulan
 * bilangan di setiap string pada jalur yang sama.
 */

type Daun = readonly [string, string]

function kumpulkanString(nilai: unknown, jalur: string, keluar: Map<string, string>) {
  if (typeof nilai === 'string') keluar.set(jalur, nilai)
  else if (Array.isArray(nilai)) nilai.forEach((v, i) => kumpulkanString(v, `${jalur}[${i}]`, keluar))
  else if (nilai && typeof nilai === 'object')
    for (const [k, v] of Object.entries(nilai)) kumpulkanString(v, jalur ? `${jalur}.${k}` : k, keluar)
}

const bilangan = (s: string) => (s.match(/\d+/g) ?? []).map(Number).sort((a, b) => a - b)

const PASANGAN = [
  ['C09', lessonC09, lessonC09En],
  ['C10', lessonC10, lessonC10En],
  ['C11', lessonC11, lessonC11En],
  ['C12', lessonC12, lessonC12En],
  ['C13', lessonC13, lessonC13En],
  ['C14', lessonC14, lessonC14En],
  ['C15', lessonC15, lessonC15En],
  ['C16', lessonC16, lessonC16En],
] as const

describe('terjemahan Segmen B: angka di dalam teks tidak berubah', () => {
  for (const [nama, id, en] of PASANGAN) {
    it(nama, () => {
      const sId = new Map<string, string>()
      const sEn = new Map<string, string>()
      kumpulkanString(id, '', sId)
      kumpulkanString(en, '', sEn)
      expect([...sEn.keys()].sort()).toEqual([...sId.keys()].sort())
      const beda: Daun[] = []
      for (const [jalur, teksId] of sId) {
        const teksEn = sEn.get(jalur) as string
        if (JSON.stringify(bilangan(teksId)) !== JSON.stringify(bilangan(teksEn))) beda.push([jalur, `${bilangan(teksId)} vs ${bilangan(teksEn)}`])
      }
      expect(beda).toEqual([])
    })
  }
})

describe('C16: kata Inggris punya struktur huruf kembar yang sama', () => {
  const pola = (kata: string) => kelompokKembar(kata).map((k) => k.cacah).sort()

  it('kata STRUK: pembagi sama, jawaban sama', () => {
    expect(pola(lessonC16En.kataStruk)).toEqual(pola(lessonC16.kataStruk))
    expect(lessonC16En.kataStruk.length).toBe(lessonC16.kataStruk.length)
    expect(hitungSusunanIdentik(lessonC16En.kataStruk)).toBe(hitungSusunanIdentik(lessonC16.kataStruk))
  })

  it('kata NUM di prompt menghasilkan numTarget', () => {
    expect(hitungSusunanIdentik('MAMMA')).toBe(lessonC16En.numTarget)
    expect(lessonC16En.numPrompt).toContain('MAMMA')
  })

  it('kata awal MANIP: panjang sama, tanpa huruf kembar', () => {
    expect(lessonC16En.manipKataAwal.length).toBe(lessonC16.manipKataAwal.length)
    expect(kelompokKembar(lessonC16En.manipKataAwal)).toEqual([])
  })
})
