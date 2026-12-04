/*
 * Disalin dari input-ekspresi/src/lib/errors.ts (commit e9b1f5c) -- tiap
 * prototipe di repo ini berdiri sendiri tanpa paket bersama (presedan
 * rng.ts; keputusan Segmen C 2026-12-02). Tidak diubah.
 */
export interface ParseError {
  readonly kind: 'parse-error'
  readonly message: string
}

export function parseError(message: string): ParseError {
  return { kind: 'parse-error', message }
}

export function isParseError(x: unknown): x is ParseError {
  return typeof x === 'object' && x !== null && (x as { kind?: unknown }).kind === 'parse-error'
}
