import type { Kategori, Kombinasi } from './types.js'

/** Komparator leksikografis: kategori pertama paling signifikan. */
export function bandingkanKombinasi(a: Kombinasi, b: Kombinasi): number {
  const len = Math.min(a.length, b.length)
  for (let i = 0; i < len; i++) {
    const ai = a[i] ?? 0
    const bi = b[i] ?? 0
    if (ai !== bi) return ai - bi
  }
  return a.length - b.length
}

/** Kunci unik string untuk dipakai sebagai key Map/Set. */
export function kombinasiKey(k: Kombinasi): string {
  return k.join(',')
}

/** "Merah + Hitam" dari indeks [0, 0] atas kategori [Kemeja, Celana]. */
export function labelKombinasi(kategori: readonly Kategori[], k: Kombinasi): string {
  return k.map((idx, i) => kategori[i]?.options[idx] ?? '?').join(' + ')
}

/** Dedupe (berdasar kombinasiKey) lalu urutkan leksikografis kanonik. */
export function urutkanDanDedupeKombinasi(klaim: readonly Kombinasi[]): readonly Kombinasi[] {
  const seen = new Set<string>()
  const unik: Kombinasi[] = []
  for (const k of klaim) {
    const key = kombinasiKey(k)
    if (!seen.has(key)) {
      seen.add(key)
      unik.push(k)
    }
  }
  return [...unik].sort(bandingkanKombinasi)
}
