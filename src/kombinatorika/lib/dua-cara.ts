import { generateHimpunan, komplemen } from './simetri.js'

/**
 * Domain kom.C17 -- "mencacah dua cara: hasilnya wajib sama", pembuka Zona
 * Transisi ZT-C3 (bilangan sebagai jawaban -> cacah sebagai klaim yang
 * dibuktikan). Korpus: yang membuat dua cacah wajib sama adalah bahwa
 * keduanya mencacah HIMPUNAN YANG SAMA -- bukan bahwa angkanya kebetulan
 * cocok. Karena itu DRAG di sini melaporkan selisih himpunan, bukan selisih
 * cacah ("perbedaan ini adalah seluruh isi node").
 *
 * Objek: pasangan (panitia k orang dari n, satu orang bertanda). Tiga cara
 * membangkitkannya:
 *  'panitia-dulu' : pilih panitia, lalu ketuanya dari DALAM panitia.
 *  'ketua-dulu'   : pilih ketua, lalu k-1 anggota lain dari sisanya.
 *  'orang-luar'   : pilih panitia, lalu tandai satu orang di LUAR panitia --
 *                   cara yang mencacah himpunan LAIN, tapi cacahnya bisa
 *                   sama persis (mis. n=4, k=2: 12 dan 12).
 */

export interface ObjekBertanda {
  readonly panitia: readonly number[]
  readonly tanda: number
}

export type CaraCacah = 'panitia-dulu' | 'ketua-dulu' | 'orang-luar'

export interface CabangPohon {
  readonly kunci: string
  readonly daun: readonly ObjekBertanda[]
}

export function kunciObjek(o: ObjekBertanda): string {
  return `${o.panitia.join(',')}|${o.tanda}`
}

/** Pohon dua tingkat: cabang tingkat pertama sesuai cara, daun = objek. */
export function pohonCara(cara: CaraCacah, n: number, k: number): readonly CabangPohon[] {
  if (k < 1 || k > n) return []
  if (cara === 'ketua-dulu') {
    const hasil: CabangPohon[] = []
    for (let c = 0; c < n; c++) {
      const lain = Array.from({ length: n }, (_, i) => i).filter((i) => i !== c)
      const daun = generateHimpunan(n - 1, k - 1).map((s) => ({
        panitia: [c, ...s.map((i) => lain[i] as number)].sort((a, b) => a - b),
        tanda: c,
      }))
      hasil.push({ kunci: String(c), daun })
    }
    return hasil
  }
  return generateHimpunan(n, k).map((p) => ({
    kunci: p.join(','),
    daun: (cara === 'panitia-dulu' ? p : komplemen(p, n)).map((t) => ({ panitia: p, tanda: t })),
  }))
}

export function semuaObjek(cara: CaraCacah, n: number, k: number): readonly ObjekBertanda[] {
  return pohonCara(cara, n, k).flatMap((c) => c.daun)
}

export interface HasilBanding {
  readonly cacahA: number
  readonly cacahB: number
  readonly hanyaA: readonly ObjekBertanda[]
  readonly hanyaB: readonly ObjekBertanda[]
}

export function bandingkanHimpunan(a: readonly ObjekBertanda[], b: readonly ObjekBertanda[]): HasilBanding {
  const kb = new Set(b.map(kunciObjek))
  const ka = new Set(a.map(kunciObjek))
  return {
    cacahA: a.length,
    cacahB: b.length,
    hanyaA: a.filter((o) => !kb.has(kunciObjek(o))),
    hanyaB: b.filter((o) => !ka.has(kunciObjek(o))),
  }
}

/** Batas pemeriksaan mesin. Pemeriksaan sampai batas ini BUKAN bukti -- lihat c17-dua-cara.ts. */
export const BATAS_N_DUA_CARA = 6

export interface HasilUjiDuaCara {
  readonly himpunanSama: boolean
  readonly diuji: number
  readonly contoh?: { readonly n: number; readonly k: number } & HasilBanding
}

/**
 * Bandingkan dua cara di seluruh 1<=k<=n<=batasN. Kalau ada kasus yang
 * himpunannya berbeda, contoh yang dilaporkan diutamakan kasus yang
 * CACAHNYA SAMA (dengan k>=2) -- persis jebakan yang node ini serang:
 * angka cocok, himpunan lain.
 */
export function ujiDuaCaraTuntas(a: CaraCacah, b: CaraCacah, batasN: number = BATAS_N_DUA_CARA): HasilUjiDuaCara {
  let diuji = 0
  let pertama: HasilUjiDuaCara['contoh']
  let cacahSama: HasilUjiDuaCara['contoh']
  for (let n = 1; n <= batasN; n++)
    for (let k = 1; k <= n; k++) {
      diuji++
      const h = bandingkanHimpunan(semuaObjek(a, n, k), semuaObjek(b, n, k))
      if (h.hanyaA.length === 0 && h.hanyaB.length === 0) continue
      const c = { n, k, ...h }
      pertama ??= c
      if (!cacahSama && k >= 2 && h.cacahA === h.cacahB) cacahSama = c
    }
  const contoh = cacahSama ?? pertama
  return contoh ? { himpunanSama: false, diuji, contoh } : { himpunanSama: true, diuji }
}

/** Label objek: "{Ana, Budi} · Ana" -- tanda setelah titik tengah. */
export function labelObjek(o: ObjekBertanda, nama: readonly string[]): string {
  return `{${o.panitia.map((i) => nama[i] ?? '?').join(', ')}} · ${nama[o.tanda] ?? '?'}`
}

/**
 * STRUK kom.C17: kalimat isian korpus "himpunan yang dicacah adalah ___;
 * cara pertama mengelompokkannya menurut ___; cara kedua menurut ___".
 */
export interface IsianDuaCara {
  readonly himpunan: string | null
  readonly cara1: string | null
  readonly cara2: string | null
}

export const KUNCI_ISIAN: IsianDuaCara = { himpunan: 'pasangan', cara1: 'panitia', cara2: 'ketua' }

/**
 * Slot yang salah. Urutan penyebutan dua cara tidak bermakna: tiap slot
 * cara sah kalau isinya salah satu dari dua pengelompokan yang benar, dan
 * slot kedua tidak boleh mengulang slot pertama.
 */
export function periksaIsian(isian: IsianDuaCara): readonly (keyof IsianDuaCara)[] {
  const sahCara = [KUNCI_ISIAN.cara1, KUNCI_ISIAN.cara2]
  const salah: (keyof IsianDuaCara)[] = []
  if (isian.himpunan !== KUNCI_ISIAN.himpunan) salah.push('himpunan')
  if (!sahCara.includes(isian.cara1)) salah.push('cara1')
  if (!sahCara.includes(isian.cara2) || isian.cara2 === isian.cara1) salah.push('cara2')
  return salah
}
