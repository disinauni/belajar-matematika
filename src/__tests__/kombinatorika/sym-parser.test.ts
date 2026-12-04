// Disalin apa adanya dari input-ekspresi/src/__tests__/lib/parser.test.ts -- regresi perilaku yang disalin.
import { describe, expect, it } from 'vitest'
import { isParseError } from '../../kombinatorika/lib/sym/errors.js'
import { parseInput } from '../../kombinatorika/lib/sym/parser.js'

describe('parseInput', () => {
  it('mengurai ekspresi sederhana', () => {
    const r = parseInput('x^2')
    if (isParseError(r)) throw new Error('unexpected parse error')
    expect(r.kind).toBe('expr')
  })

  it('mengurai persamaan (satu "=")', () => {
    const r = parseInput('2x + 5 = 17')
    if (isParseError(r)) throw new Error('unexpected parse error')
    expect(r.kind).toBe('equation')
  })

  it('menolak lebih dari satu "="', () => {
    expect(isParseError(parseInput('x = 2 = 3'))).toBe(true)
  })

  it('mendukung perkalian implisit angka-identifier: "2x"', () => {
    const r = parseInput('2x')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr).toEqual({
      kind: 'binary',
      op: '*',
      left: { kind: 'num', value: 2 },
      right: { kind: 'var', name: 'x' },
    })
  })

  it('mendukung perkalian implisit kurung-kurung: "(x+2)(x+3)"', () => {
    const r = parseInput('(x+2)(x+3)')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr.kind).toBe('binary')
    if (r.expr.kind === 'binary') expect(r.expr.op).toBe('*')
  })

  it('mendukung fungsi trigonometri dan inversnya', () => {
    const r = parseInput('asin(sin(x))')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr).toEqual({
      kind: 'call',
      fn: 'asin',
      arg: { kind: 'call', fn: 'sin', arg: { kind: 'var', name: 'x' } },
    })
  })

  it('alias arcsin -> asin', () => {
    const r = parseInput('arcsin(x)')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr).toEqual({ kind: 'call', fn: 'asin', arg: { kind: 'var', name: 'x' } })
  })

  it('konstanta pi dan e dikenali, bukan sebagai peubah', () => {
    const r = parseInput('pi + e')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr).toEqual({
      kind: 'binary',
      op: '+',
      left: { kind: 'const', name: 'pi' },
      right: { kind: 'const', name: 'e' },
    })
  })

  it('pemangkatan right-associative: 2^3^2 = 2^(3^2)', () => {
    const r = parseInput('2^3^2')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr).toEqual({
      kind: 'binary',
      op: '^',
      left: { kind: 'num', value: 2 },
      right: { kind: 'binary', op: '^', left: { kind: 'num', value: 3 }, right: { kind: 'num', value: 2 } },
    })
  })

  it('minus uner mengikat lebih longgar dari pangkat: -x^2 = -(x^2)', () => {
    const r = parseInput('-x^2')
    if (isParseError(r) || r.kind !== 'expr') throw new Error('unexpected')
    expect(r.expr).toEqual({
      kind: 'unary',
      op: '-',
      arg: { kind: 'binary', op: '^', left: { kind: 'var', name: 'x' }, right: { kind: 'num', value: 2 } },
    })
  })

  it('menolak fungsi tanpa tanda kurung', () => {
    expect(isParseError(parseInput('sin x'))).toBe(true)
  })

  it('menolak sisa token setelah ekspresi selesai', () => {
    expect(isParseError(parseInput('2x + '))).toBe(true)
  })

  it('menolak input kosong', () => {
    expect(isParseError(parseInput(''))).toBe(true)
    expect(isParseError(parseInput('   '))).toBe(true)
  })
})
