/**
 * Domain kom.C34 (dipakai ulang C35) -- peluang sebagai rasio dua cacah.
 * Percobaan: dari 5 siswa (3 putri, 2 putra) dipilih 2 secara acak.
 * Semesta dapat dicacah TAK BERURUT (10 pasangan) atau BERURUT (20
 * urutan: terpilih pertama, kedua). Keduanya sah -- asal pembilang dan
 * penyebut mencacah objek yang sama (C35).
 */
export const SISWA = [
  { nama: 'Ana', putri: true },
  { nama: 'Bela', putri: true },
  { nama: 'Cici', putri: true },
  { nama: 'Dodi', putri: false },
  { nama: 'Eko', putri: false },
] as const

export type Tupel = readonly [number, number]
export type IdSyarat = 'dua-putri' | 'ada-putra' | 'ada-ana'

export function semesta(berurut: boolean): readonly Tupel[] {
  const r: Tupel[] = []
  for (let a = 0; a < SISWA.length; a++)
    for (let b = berurut ? 0 : a + 1; b < SISWA.length; b++) if (a !== b) r.push([a, b])
  return r
}

export const SYARAT: Record<IdSyarat, { teks: string; en: string; uji: (t: Tupel) => boolean }> = {
  'dua-putri': { teks: 'keduanya putri', en: 'both are girls', uji: ([a, b]) => SISWA[a]!.putri && SISWA[b]!.putri },
  'ada-putra': { teks: 'paling sedikit satu putra', en: 'at least one is a boy', uji: ([a, b]) => !SISWA[a]!.putri || !SISWA[b]!.putri },
  'ada-ana': { teks: 'Ana terpilih', en: 'Ana is chosen', uji: ([a, b]) => a === 0 || b === 0 },
}

/** Nama kejadian dalam bahasa tampilan; data dan atribut tetap memakai id. */
export const teksSyarat = (id: IdSyarat, lang: 'id' | 'en' = 'id') => (lang === 'en' ? SYARAT[id].en : SYARAT[id].teks)

export const labelTupel = ([a, b]: Tupel, berurut: boolean) =>
  berurut ? `(${SISWA[a]!.nama}, ${SISWA[b]!.nama})` : `{${SISWA[a]!.nama}, ${SISWA[b]!.nama}}`

export function cacah(berurut: boolean, syarat?: IdSyarat): number {
  const s = semesta(berurut)
  return syarat ? s.filter(SYARAT[syarat].uji).length : s.length
}

/** STRUK: pembilang & penyebut sebagai dua himpunan yang dinamai. */
export type IdHimpunan = 'tak-syarat' | 'tak-semua' | 'urut-syarat' | 'urut-semua'
export type StatusRasio = 'benar' | 'tak-sepadan' | 'terbalik' | 'bukan-semesta'
export function periksaRasio(pembilang: IdHimpunan, penyebut: IdHimpunan): StatusRasio {
  const [op, jp] = pembilang.split('-') as [string, string]
  const [oq, jq] = penyebut.split('-') as [string, string]
  if (jp === 'semua' && jq === 'syarat') return 'terbalik'
  if (jq !== 'semua') return 'bukan-semesta'
  if (jp !== 'syarat') return 'bukan-semesta'
  return op === oq ? 'benar' : 'tak-sepadan'
}

export const cacahHimpunan = (h: IdHimpunan, syarat: IdSyarat) => cacah(h.startsWith('urut'), h.endsWith('syarat') ? syarat : undefined)

export const pecahanSama = (a: number, b: number, c: number, d: number) => b !== 0 && d !== 0 && a * d === b * c

export function fpb(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : fpb(b, a % b)
}
