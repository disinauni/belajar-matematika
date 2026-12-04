import type { Equation, Expr } from './ast.js'
import { collectVarNames } from './ast.js'
import { evaluate, type Scope } from './evaluator.js'
import { isParseError } from './errors.js'
import { parseInput } from './parser.js'
import { mulberry32 } from '../rng.js'
import type { CheckResult, DomainUji, ExpectedExpression, KendalaUrut } from './types.js'

/*
 * Diadaptasi dari input-ekspresi/src/lib/check-expression.ts (commit
 * e9b1f5c). Logika pembanding -- dua sisi wajib SAMA-SAMA undefined di
 * sebuah titik, persamaan setara bila rasio (L-R) konstan -- disalin apa
 * adanya. Yang ditulis ulang: pembangkitan titik sampel, sekarang
 * multivariabel:
 *  - semua peubah diskrit -> enumerasi TUNTAS hasil kali kartesius
 *    (dibatasi BATAS_ENUMERASI), lalu disaring kendala;
 *  - ada peubah interval -> sampel acak deterministik (rejection sampling
 *    untuk kendala);
 *  - setiap titik kritis WAJIB menyumbang minimal satu titik, kalau tidak
 *    konfigurasi ditolak (invalid-domain) -- titik kritis yang diam-diam
 *    tak teruji sama buruknya dengan tak ada titik kritis.
 */

const DEFAULT_SAMPLE_COUNT = 24
const DEFAULT_TOLERANCE = 1e-6
const DEFAULT_SEED = 42
const DEGENERATE_EPS = 1e-9
const BATAS_ENUMERASI = 5000
const PERCOBAAN_PER_SAMPEL = 50

type Titik = Readonly<Record<string, number>>

const memenuhi = (t: Titik, kendala: readonly KendalaUrut[]) =>
  kendala.every((c) => {
    const a = t[c.kiri]
    const b = t[c.kanan]
    return a === undefined || b === undefined || a <= b
  })

const dalamDomain = (v: number, d: DomainUji) => (d.kind === 'interval' ? v >= d.min && v <= d.max : d.values.includes(v))

function ambilAcak(d: DomainUji, rand: () => number): number {
  if (d.kind === 'interval') return d.min + rand() * (d.max - d.min)
  return d.values[Math.floor(rand() * d.values.length)] as number
}

const kunciTitik = (t: Titik) =>
  Object.keys(t)
    .sort()
    .map((k) => `${k}=${t[k]}`)
    .join(',')

export function buildSamplePoints(expected: ExpectedExpression): readonly Titik[] | { readonly error: string } {
  const domain = expected.domainUji
  const nama = Object.keys(domain).sort()
  const kendala = expected.kendala ?? []
  const sampleCount = expected.sampleCount ?? DEFAULT_SAMPLE_COUNT
  const rand = mulberry32(expected.seed ?? DEFAULT_SEED)

  for (const n of nama) {
    const d = domain[n] as DomainUji
    if (d.kind === 'interval' && !(d.min < d.max)) return { error: `domain_uji ${n} tidak valid: min harus < max.` }
    if (d.kind === 'discrete' && d.values.length === 0) return { error: `domain_uji ${n} diskrit kosong.` }
  }
  for (const c of kendala)
    if (!(c.kiri in domain) || !(c.kanan in domain)) return { error: `kendala ${c.kiri} <= ${c.kanan} merujuk peubah tanpa domain.` }

  const hasil = new Map<string, Titik>()
  const tambah = (t: Titik) => {
    if (memenuhi(t, kendala)) hasil.set(kunciTitik(t), t)
  }

  const semuaDiskrit = nama.every((n) => domain[n]?.kind === 'discrete')
  const ukuran = nama.reduce((a, n) => a * (domain[n]?.kind === 'discrete' ? (domain[n] as { values: readonly number[] }).values.length : 1), 1)

  if (semuaDiskrit && ukuran <= BATAS_ENUMERASI) {
    let titik: Record<string, number>[] = [{}]
    for (const n of nama) {
      const vals = (domain[n] as { values: readonly number[] }).values
      titik = titik.flatMap((t) => vals.map((v) => ({ ...t, [n]: v })))
    }
    titik.forEach(tambah)
  } else {
    for (let i = 0, coba = 0; i < sampleCount && coba < sampleCount * PERCOBAAN_PER_SAMPEL; coba++) {
      const t: Record<string, number> = {}
      for (const n of nama) t[n] = ambilAcak(domain[n] as DomainUji, rand)
      if (memenuhi(t, kendala)) {
        tambah(t)
        i++
      }
    }
  }

  // Titik kritis: timpa sebagian peubah pada titik dasar (dan pada sampel
  // segar), lalu buang yang keluar domain/melanggar kendala.
  const dasar = [...hasil.values()]
  for (const tk of expected.titikKritis ?? []) {
    let sumbang = 0
    const kandidat: Titik[] = []
    for (const b of dasar.slice(0, sampleCount)) kandidat.push(b)
    for (let i = 0; i < sampleCount; i++) {
      const t: Record<string, number> = {}
      for (const n of nama) t[n] = ambilAcak(domain[n] as DomainUji, rand)
      kandidat.push(t)
    }
    for (const b of kandidat) {
      const t: Record<string, number> = { ...b }
      let ok = true
      for (const [n, v] of Object.entries(tk)) {
        if (!(n in domain)) return { error: `titik kritis merujuk peubah tanpa domain: ${n}.` }
        const nilai = typeof v === 'number' ? v : t[v]
        if (nilai === undefined || !dalamDomain(nilai, domain[n] as DomainUji)) {
          ok = false
          break
        }
        t[n] = nilai
      }
      if (ok && memenuhi(t, kendala)) {
        hasil.set(kunciTitik(t), t)
        sumbang++
      }
    }
    if (sumbang === 0) return { error: `titik kritis ${JSON.stringify(tk)} tidak menghasilkan satu titik pun di domain.` }
  }

  const titik = [...hasil.values()]
  return titik.length > 0 ? titik : { error: 'Tidak ada titik sampel yang memenuhi kendala.' }
}

const tulisTitik = (t: Titik) =>
  Object.keys(t)
    .sort()
    .map((k) => `${k}=${Number.isInteger(t[k]) ? t[k] : (t[k] as number).toFixed(3)}`)
    .join(', ')

export function checkEkspresiMode(input: string, expected: ExpectedExpression): CheckResult {
  // Peubah satu huruf: "ab" dibaca a·b (lihat OpsiParse di parser.ts).
  const nama = Object.keys(expected.domainUji)
  const opsi = nama.length > 1 && nama.every((n) => n.length === 1) ? { pecahPerkalian: nama } : {}
  const parsedAnswer = parseInput(input, opsi)
  if (isParseError(parsedAnswer)) return { correct: false, reason: 'parse-error-input', detail: parsedAnswer.message }
  const parsedKey = parseInput(expected.answerKey, opsi)
  if (isParseError(parsedKey)) return { correct: false, reason: 'parse-error-key', detail: parsedKey.message }
  if (parsedAnswer.kind !== parsedKey.kind) {
    return { correct: false, reason: 'form-mismatch', detail: `Jawaban berbentuk "${parsedAnswer.kind}" tapi kunci berbentuk "${parsedKey.kind}".` }
  }

  const peubah = new Set<string>()
  const kumpul = (e: Expr | Equation) => ('lhs' in e ? (collectVarNames(e.lhs, peubah), collectVarNames(e.rhs, peubah)) : collectVarNames(e, peubah))
  if (parsedAnswer.kind === 'equation' && parsedKey.kind === 'equation') [parsedAnswer.equation, parsedKey.equation].forEach(kumpul)
  if (parsedAnswer.kind === 'expr' && parsedKey.kind === 'expr') [parsedAnswer.expr, parsedKey.expr].forEach(kumpul)
  const asing = [...peubah].filter((n) => !(n in expected.domainUji))
  if (asing.length > 0) {
    return { correct: false, reason: 'peubah-asing', detail: `Peubah yang tidak dikenal soal ini: ${asing.join(', ')}.` }
  }

  const points = buildSamplePoints(expected)
  if (!Array.isArray(points)) return { correct: false, reason: 'invalid-domain', detail: (points as { error: string }).error }
  const tolerance = expected.tolerance ?? DEFAULT_TOLERANCE

  if (parsedAnswer.kind === 'equation' && parsedKey.kind === 'equation') {
    return checkEquationEquivalence(parsedAnswer.equation, parsedKey.equation, points, tolerance)
  }
  if (parsedAnswer.kind === 'expr' && parsedKey.kind === 'expr') {
    return checkFreeExpressionEquivalence(parsedAnswer.expr, parsedKey.expr, points, tolerance)
  }
  /* c8 ignore next */
  return { correct: false, reason: 'form-mismatch', detail: 'Bentuk tidak dikenali.' }
}

function checkFreeExpressionEquivalence(answer: Expr, key: Expr, points: readonly Titik[], tolerance: number): CheckResult {
  for (const t of points) {
    const scope: Scope = t
    const a = evaluate(answer, scope)
    const k = evaluate(key, scope)
    if (a.kind === 'undefined' && k.kind === 'undefined') continue
    if (a.kind === 'undefined' || k.kind === 'undefined') {
      return {
        correct: false,
        reason: 'undefined-mismatch',
        detail: `Pada ${tulisTitik(t)}: ${a.kind === 'undefined' ? `jawaban tak terdefinisi (${a.reason})` : 'jawaban terdefinisi'}, ${k.kind === 'undefined' ? `kunci tak terdefinisi (${k.reason})` : 'kunci terdefinisi'}.`,
        titikGagal: t,
        samplesChecked: points.length,
      }
    }
    const diff = Math.abs(a.value - k.value)
    const bound = Math.max(tolerance, Math.abs(k.value) * tolerance)
    if (diff > bound) {
      return {
        correct: false,
        reason: 'not-equivalent-at-sample',
        detail: `Pada ${tulisTitik(t)}: jawaban=${a.value}, kunci=${k.value}.`,
        titikGagal: t,
        samplesChecked: points.length,
      }
    }
  }
  return { correct: true, samplesChecked: points.length }
}

function checkEquationEquivalence(answer: Equation, key: Equation, points: readonly Titik[], tolerance: number): CheckResult {
  let ratio: number | null = null
  let consistentCount = 0
  for (const t of points) {
    const aL = evaluate(answer.lhs, t)
    const aR = evaluate(answer.rhs, t)
    const kL = evaluate(key.lhs, t)
    const kR = evaluate(key.rhs, t)
    if (aL.kind === 'undefined' || aR.kind === 'undefined' || kL.kind === 'undefined' || kR.kind === 'undefined') {
      const aUndef = aL.kind === 'undefined' || aR.kind === 'undefined'
      const kUndef = kL.kind === 'undefined' || kR.kind === 'undefined'
      if (aUndef && kUndef) continue
      return { correct: false, reason: 'undefined-mismatch', detail: `Pada ${tulisTitik(t)}: satu sisi persamaan tak terdefinisi, sisi lain tidak.`, titikGagal: t, samplesChecked: points.length }
    }
    const diffAnswer = aL.value - aR.value
    const diffKey = kL.value - kR.value
    if (Math.abs(diffKey) < DEGENERATE_EPS) continue
    const r = diffAnswer / diffKey
    if (ratio === null) ratio = r
    else if (Math.abs(r - ratio) / Math.max(Math.abs(ratio), DEGENERATE_EPS) > tolerance) {
      return { correct: false, reason: 'equation-not-equivalent', detail: `Rasio (L-R) tidak konstan pada ${tulisTitik(t)}.`, titikGagal: t, samplesChecked: points.length }
    }
    consistentCount++
  }
  if (ratio === null || Math.abs(ratio) < DEGENERATE_EPS || consistentCount < 2) {
    return { correct: false, reason: 'equation-not-equivalent', detail: 'Tidak cukup titik non-degenerate untuk memutuskan ekuivalensi persamaan.', samplesChecked: points.length }
  }
  return { correct: true, samplesChecked: points.length }
}
