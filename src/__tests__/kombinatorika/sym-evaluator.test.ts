// Disalin apa adanya dari input-ekspresi/src/__tests__/lib/evaluator.test.ts -- regresi perilaku yang disalin.
import { describe, expect, it } from 'vitest'
import { evaluate } from '../../kombinatorika/lib/sym/evaluator.js'
import { isParseError } from '../../kombinatorika/lib/sym/errors.js'
import { parseInput } from '../../kombinatorika/lib/sym/parser.js'

function evalStr(src: string, scope: Record<string, number> = {}) {
  const parsed = parseInput(src)
  if (isParseError(parsed) || parsed.kind !== 'expr') throw new Error(`gagal parse: ${src}`)
  return evaluate(parsed.expr, scope)
}

describe('evaluate', () => {
  it('mengevaluasi ekspresi aritmetika biasa', () => {
    expect(evalStr('2 + 3 * 4')).toEqual({ kind: 'value', value: 14 })
  })

  it('mengevaluasi fungsi trigonometri', () => {
    const r = evalStr('sin(0)')
    if (r.kind !== 'value') throw new Error('expected value')
    expect(r.value).toBeCloseTo(0)
  })

  it('mengevaluasi peubah dari scope', () => {
    expect(evalStr('x + 1', { x: 5 })).toEqual({ kind: 'value', value: 6 })
  })

  it('peubah yang tidak ada di scope -> undefined (bukan exception)', () => {
    const r = evalStr('y', {})
    expect(r.kind).toBe('undefined')
  })

  it('pembagian dengan nol -> undefined, TIDAK melempar exception', () => {
    expect(() => evalStr('1/0')).not.toThrow()
    const r = evalStr('1/0')
    expect(r.kind).toBe('undefined')
  })

  it('asin di luar domain [-1,1] -> undefined, TIDAK melempar exception', () => {
    expect(() => evalStr('asin(2)')).not.toThrow()
    const r = evalStr('asin(2)')
    expect(r.kind).toBe('undefined')
  })

  it('acos di luar domain [-1,1] -> undefined', () => {
    expect(evalStr('acos(-2)').kind).toBe('undefined')
  })

  it('ln dan log untuk x <= 0 -> undefined, TIDAK melempar exception', () => {
    expect(() => evalStr('ln(0)')).not.toThrow()
    expect(evalStr('ln(0)').kind).toBe('undefined')
    expect(evalStr('ln(-5)').kind).toBe('undefined')
    expect(evalStr('log(-1)').kind).toBe('undefined')
  })

  it('sqrt dari bilangan negatif -> undefined', () => {
    expect(evalStr('sqrt(-4)').kind).toBe('undefined')
  })

  it('tan dekat pi/2 -> undefined', () => {
    const r = evalStr('tan(x)', { x: Math.PI / 2 })
    expect(r.kind).toBe('undefined')
  })

  it('pemangkatan tak terdefinisi -> undefined, bukan NaN mentah', () => {
    // 0^-1 = Infinity (tidak finite) harus dilaporkan undefined
    const r = evalStr('0^(0-1)')
    expect(r.kind).toBe('undefined')
  })

  it('undefined dipropagasi dari sub-ekspresi ke seluruh pohon', () => {
    const r = evalStr('1 + (1/0) * 5')
    expect(r.kind).toBe('undefined')
  })

  it('konstanta pi dan e bernilai benar', () => {
    const r1 = evalStr('pi')
    const r2 = evalStr('e')
    if (r1.kind !== 'value' || r2.kind !== 'value') throw new Error('expected value')
    expect(r1.value).toBeCloseTo(Math.PI)
    expect(r2.value).toBeCloseTo(Math.E)
  })
})
