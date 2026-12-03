/**
 * PRNG deterministik (mulberry32) -- dipakai buatSoalCocok() untuk mengacak
 * urutan tampilan instrumen COCOK secara reproducible di test. Pola disalin
 * dari input-ekspresi/src/lib/rng.ts (tiap prototipe di repo ini berdiri
 * sendiri, tanpa workspace/monorepo bersama). Bukan untuk keamanan kriptografi.
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
