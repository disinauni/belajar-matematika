import { describe, expect, it } from 'vitest'
import { formatWaktu, log10Fungsi, nilaiFungsi, notasiIlmiah, ordeDari, periksaEstimasi, waktuMikrodetik } from '../../kombinatorika/lib/ledakan.js'

describe('ledakan (kom.C31)', () => {
  it('nilai fungsi', () => {
    expect(nilaiFungsi('nf', 10)).toBeCloseTo(3628800, 0)
    expect(nilaiFungsi('2n', 20)).toBeCloseTo(1048576, 0)
    expect(ordeDari(log10Fungsi('nf', 20))).toBe(18)
    expect(ordeDari(log10Fungsi('2n', 20))).toBe(6)
  })
  it('waktu @1 µs: 10! ≈ 3,6 detik; 15! ≈ 15 hari; 20! ≈ 77 ribu tahun; 25! > umur alam semesta', () => {
    expect(waktuMikrodetik('nf', 10)).toBe('3,6 detik')
    expect(waktuMikrodetik('nf', 15)).toBe('15,1 hari')
    expect(waktuMikrodetik('nf', 20)).toBe('77,1 ribu tahun')
    expect(waktuMikrodetik('nf', 25)).toMatch(/× umur alam semesta$/)
    expect(waktuMikrodetik('2n', 30)).toBe('17,9 menit')
  })
  it('format satuan', () => {
    expect(formatWaktu(5e-6)).toBe('5 mikrodetik')
    expect(formatWaktu(7200)).toBe('2 jam')
  })
  it('estimasi dengan toleransi orde', () => {
    const l = log10Fungsi('nf', 20)
    expect(periksaEstimasi(18, l).status).toBe('tepat')
    expect(periksaEstimasi(17, l).status).toBe('tepat')
    expect(periksaEstimasi(6, l)).toEqual({ status: 'terlalu-kecil', selisih: -12 })
    expect(periksaEstimasi(21, l).status).toBe('terlalu-besar')
  })
  it('notasi ilmiah', () => expect(notasiIlmiah(log10Fungsi('nf', 20))).toBe('2,43 × 10^18'))
})

import { emberWaktu } from '../../kombinatorika/components/PrediksiWaktuExercise.js'
describe('ember PRED', () => {
  it('15! hari, 20! tahun, 25! semesta', () => {
    expect(emberWaktu(nilaiFungsi('nf', 15) * 1e-6)).toBe('hari')
    expect(emberWaktu(nilaiFungsi('nf', 20) * 1e-6)).toBe('tahun')
    expect(emberWaktu(nilaiFungsi('nf', 25) * 1e-6)).toBe('semesta')
  })
})
import { superskrip } from '../../kombinatorika/lib/ledakan.js'
it('superskrip', () => expect(superskrip('2,43 × 10^18')).toBe('2,43 × 10¹⁸'))
