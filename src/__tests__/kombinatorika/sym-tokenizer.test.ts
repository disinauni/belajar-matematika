// Disalin apa adanya dari input-ekspresi/src/__tests__/lib/tokenizer.test.ts -- regresi perilaku yang disalin.
import { describe, expect, it } from 'vitest'
import { isParseError } from '../../kombinatorika/lib/sym/errors.js'
import { tokenize } from '../../kombinatorika/lib/sym/tokenizer.js'

describe('tokenize', () => {
  it('mengurai angka, identifier, dan operator dasar', () => {
    const r = tokenize('2x + 5 = 17')
    expect(isParseError(r)).toBe(false)
    if (!isParseError(r)) {
      expect(r).toEqual([
        { kind: 'num', value: 2 },
        { kind: 'ident', name: 'x' },
        { kind: 'op', op: '+' },
        { kind: 'num', value: 5 },
        { kind: 'op', op: '=' },
        { kind: 'num', value: 17 },
      ])
    }
  })

  it('menormalisasi simbol pi (π) dan titik-tengah (·)', () => {
    const r = tokenize('2·π')
    if (isParseError(r)) throw new Error('unexpected parse error')
    expect(r).toEqual([
      { kind: 'num', value: 2 },
      { kind: 'op', op: '*' },
      { kind: 'ident', name: 'pi' },
    ])
  })

  it('mengurai bilangan desimal (titik)', () => {
    const r = tokenize('0.5236')
    if (isParseError(r)) throw new Error('unexpected parse error')
    expect(r).toEqual([{ kind: 'num', value: 0.5236 }])
  })

  it('mengurai identifier majemuk seperti nama fungsi', () => {
    const r = tokenize('arcsin(x)')
    if (isParseError(r)) throw new Error('unexpected parse error')
    expect(r).toEqual([
      { kind: 'ident', name: 'arcsin' },
      { kind: 'op', op: '(' },
      { kind: 'ident', name: 'x' },
      { kind: 'op', op: ')' },
    ])
  })

  it('menolak karakter tidak dikenal', () => {
    expect(isParseError(tokenize('2x $ 5'))).toBe(true)
  })

  it('mengabaikan spasi berlebih', () => {
    const r = tokenize('  2   +   3  ')
    if (isParseError(r)) throw new Error('unexpected parse error')
    expect(r).toEqual([
      { kind: 'num', value: 2 },
      { kind: 'op', op: '+' },
      { kind: 'num', value: 3 },
    ])
  })
})
