import { mulberry32 } from './rng.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C10 -- "urutan penting vs urutan tidak penting" adalah keputusan
 * kembar dari kom.C09 ("dapat dibedakan vs tidak"): korpus riset menyatakan
 * eksplisit "C09 dan C10 menetapkan relasi 'dianggap sama'-nya" -- C09
 * menutupi IDENTITAS lintas-kategori (lihat identitas.ts), C10 menganonkan
 * URUTAN di DALAM satu tupel dari satu pool bersama. Domain berbeda secara
 * struktural (Cartesian-product-kategori-independen vs ambil-tanpa-
 * pengembalian-dari-satu-pool -- yang terakhir domain pengambilan.ts), jadi
 * modul terpisah dari identitas.ts, bukan diperluas darinya.
 *
 * `kelompokkanUrutan` TIDAK PERNAH menghitung lewat rumus P(n,r)/r! --
 * selalu lewat enumerasi+pengelompokan aktual, mirror kelompokkanIdentitas.
 * Formalisasi kombinasi eksplisit (rumus pembagian) sengaja ditunda ke
 * C14/C15, persis presedan c09-identitas.ts (pasangan kado-orang).
 */

/** P(n,r) tupel terurut berbeda dari {0..n-1}. Tak pernah throw. */
export function generateSemuaSusunan(n: number, r: number): readonly Kombinasi[] {
  if (n <= 0 || r <= 0 || r > n) return []
  const hasil: number[][] = []
  const jejak: number[] = []
  const dipakai = new Array<boolean>(n).fill(false)

  function rekursi(): void {
    if (jejak.length === r) {
      hasil.push([...jejak])
      return
    }
    for (let i = 0; i < n; i++) {
      if (dipakai[i]) continue
      dipakai[i] = true
      jejak.push(i)
      rekursi()
      jejak.pop()
      dipakai[i] = false
    }
  }
  rekursi()
  return hasil
}

/** Kunci kanonik tak-berurutan: indeks diurutkan lalu digabung. */
export function kunciSetUrutan(susunan: Kombinasi): string {
  return [...susunan].sort((a, b) => a - b).join(',')
}

/** "Merah → Biru" -- panah menandakan URUTAN, beda dari labelKombinasi/labelEfektif (' + '). */
export function labelSusunan(susunan: Kombinasi, namaBenda: readonly string[]): string {
  return susunan.map((idx) => namaBenda[idx] ?? '?').join(' → ')
}

/** "{Biru, Merah}" -- kurung kurawal + urut-indeks, menandakan HIMPUNAN/tanpa-urutan. */
export function labelKelompokUrutan(susunan: Kombinasi, namaBenda: readonly string[]): string {
  const terurut = [...susunan].sort((a, b) => a - b)
  return '{' + terurut.map((idx) => namaBenda[idx] ?? '?').join(', ') + '}'
}

export interface KelompokUrutan {
  readonly label: string
  readonly anggota: readonly Kombinasi[]
}

/**
 * urutanPenting=true: tiap susunan grup sendiri. urutanPenting=false:
 * kelompok via kunciSetUrutan (susunan yang bertukar urutan dianggap sama).
 */
export function kelompokkanUrutan(
  semuaSusunan: readonly Kombinasi[],
  namaBenda: readonly string[],
  urutanPenting: boolean,
): readonly KelompokUrutan[] {
  const kelompok = new Map<string, Kombinasi[]>()
  for (const s of semuaSusunan) {
    const kunci = urutanPenting ? s.join(',') : kunciSetUrutan(s)
    const anggota = kelompok.get(kunci)
    if (anggota) {
      anggota.push(s)
    } else {
      kelompok.set(kunci, [s])
    }
  }
  return [...kelompok.entries()].map(([, anggota]) => {
    const contoh = anggota[0] as Kombinasi
    return {
      label: urutanPenting ? labelSusunan(contoh, namaBenda) : labelKelompokUrutan(contoh, namaBenda),
      anggota,
    }
  })
}

/**
 * Instrumen COCOK kom.C10: situasi <-> verdict ("urut/tidak" + cacah).
 * Duplikasi sengaja pola shuffle+cocok dari cocok-daun.ts/identitas.ts --
 * tipe pasangan didefinisikan BARU di sini (bukan reuse PasanganIdentitas)
 * supaya tiap modul per-lesson tetap independen, konsisten presedan
 * cocok-daun.ts vs identitas.ts yang juga masing-masing punya tipenya sendiri.
 */
export interface PasanganUrutan {
  readonly id: string
  readonly situasi: string
  readonly verdict: string
}

export interface KartuSituasiUrutan {
  readonly id: string
  readonly teks: string
}

export interface KartuVerdictUrutan {
  readonly id: string
  readonly teks: string
}

export interface SoalCocokUrutan {
  readonly situasi: readonly KartuSituasiUrutan[]
  readonly verdict: readonly KartuVerdictUrutan[]
}

function acak<T>(arr: readonly T[], rand: () => number): T[] {
  const hasil = [...arr]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as T
    hasil[i] = hasil[j] as T
    hasil[j] = tmp
  }
  return hasil
}

export function buatSoalCocokUrutan(pasangan: readonly PasanganUrutan[], seed: number): SoalCocokUrutan {
  const randSituasi = mulberry32(seed)
  const randVerdict = mulberry32(seed + 1)
  const situasi = acak(pasangan, randSituasi).map(({ id, situasi }) => ({ id, teks: situasi }))
  const verdict = acak(pasangan, randVerdict).map(({ id, verdict }) => ({ id, teks: verdict }))
  return { situasi, verdict }
}

export function semuaPasanganCocokUrutan(pasangan: readonly PasanganUrutan[], terkunci: ReadonlySet<string>): boolean {
  return pasangan.length > 0 && terkunci.size === pasangan.length
}
