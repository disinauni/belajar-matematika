/**
 * Domain kom.C27 -- susunan melingkar. Inti node (korpus): (n-1)! adalah
 * n! dibagi BANYAKNYA ROTASI yang menghasilkan susunan yang dianggap sama
 * (n buah) -- maka susunan melingkar = kelas kesetaraan rotasi atas
 * susunan berderet, dan pembaginya adalah ukuran kelas. Varian kalung
 * (boleh dibalik) menggandakan ukuran kelas jadi 2n untuk n >= 3.
 *
 * Susunan = array indeks orang, dibaca searah jarum jam mulai kursi atas.
 */
export type Susunan = readonly number[]

export function semuaSusunan(n: number): readonly Susunan[] {
  if (n === 0) return [[]]
  const hasil: Susunan[] = []
  for (const s of semuaSusunan(n - 1)) for (let i = 0; i <= s.length; i++) hasil.push([...s.slice(0, i), n - 1, ...s.slice(i)])
  return hasil
}

export const putar = (s: Susunan, r: number): Susunan => s.map((_, i) => s[(((i + r) % s.length) + s.length) % s.length] as number)
export const balik = (s: Susunan): Susunan => [s[0] as number, ...s.slice(1).reverse()]
const str = (s: Susunan) => s.join(',')

export function kunciMelingkar(s: Susunan, kalung: boolean): string {
  const calon: string[] = []
  for (let r = 0; r < s.length; r++) {
    calon.push(str(putar(s, r)))
    if (kalung) calon.push(str(putar(balik(s), r)))
  }
  return calon.sort()[0] as string
}

export function samaDiputar(a: Susunan, b: Susunan): boolean {
  return a.length === b.length && Array.from({ length: a.length }, (_, r) => str(putar(b, r))).includes(str(a))
}

export interface KelasMelingkar {
  readonly kunci: string
  readonly anggota: readonly Susunan[]
}

export function kelasMelingkar(n: number, kalung: boolean): readonly KelasMelingkar[] {
  const m = new Map<string, Susunan[]>()
  for (const s of semuaSusunan(n)) {
    const k = kunciMelingkar(s, kalung)
    m.set(k, [...(m.get(k) ?? []), s])
  }
  return [...m.entries()].map(([kunci, anggota]) => ({ kunci, anggota }))
}

/**
 * DRAG (cakupan: tuntas) -- klaim ukuran kelas dijalankan untuk SETIAP
 * susunan n = 3..batas. Lolos = setiap kelas berukuran sesuai klaim
 * (dan karenanya cacah kelas = n! / klaim).
 */
export type KlaimUkuran = 'n' | 'n-1' | '2' | '2n'
export const BATAS_MELINGKAR = 7
export const ukuranKlaim = (k: KlaimUkuran, n: number) => (k === 'n' ? n : k === 'n-1' ? n - 1 : k === '2' ? 2 : 2 * n)

export interface HasilUjiUkuran {
  readonly lolos: boolean
  readonly susunanDiuji: number
  readonly contoh?: { readonly n: number; readonly ukuranAsli: number; readonly klaim: number }
}

export function ujiUkuranTuntas(klaim: KlaimUkuran, kalung: boolean, batas: number = BATAS_MELINGKAR): HasilUjiUkuran {
  let susunanDiuji = 0
  for (let n = 3; n <= batas; n++) {
    const kelas = kelasMelingkar(n, kalung)
    for (const k of kelas) {
      susunanDiuji += k.anggota.length
      if (k.anggota.length !== ukuranKlaim(klaim, n)) return { lolos: false, susunanDiuji, contoh: { n, ukuranAsli: k.anggota.length, klaim: ukuranKlaim(klaim, n) } }
    }
  }
  return { lolos: true, susunanDiuji }
}
