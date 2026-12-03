import { describe, expect, it } from 'vitest'
import { pesanPembagi } from '../../kombinatorika/components/SusunPembagiExercise.js'

describe('pesanPembagi (STRUK kom.C16)', () => {
  it('KAKATUA: teks Indonesia sama persis dengan versi sebelum terjemahan', () => {
    expect(pesanPembagi('bukan-faktorial', 'KAKATUA', 'id')).toBe(
      'Ada huruf kembar yang kamu bagi dengan banyaknya, bukan dengan banyak cara menukar salinannya. Tiga salinan A bisa ditukar dengan berapa cara?',
    )
    expect(pesanPembagi('digabung', 'KAKATUA', 'id')).toBe(
      'Kamu membagi sekali untuk semua huruf kembar sekaligus. Tapi K hanya bisa bertukar dengan K, dan A dengan A — tiap kelompok punya pembaginya sendiri.',
    )
  })

  it('BANANAS: huruf diambil dari kata, bukan tertulis untuk KAKATUA', () => {
    expect(pesanPembagi('bukan-faktorial', 'BANANAS', 'en')).toContain('three copies of A')
    expect(pesanPembagi('digabung', 'BANANAS', 'en')).toContain('But A can only swap with A, and N with N')
    expect(pesanPembagi('digabung', 'BANANAS', 'en')).not.toMatch(/\bK\b/)
  })

  it('kata dengan satu kelompok kembar tetap menghasilkan kalimat utuh', () => {
    expect(pesanPembagi('digabung', 'AAB', 'id')).toBe('Kamu membagi sekali untuk semua huruf kembar sekaligus. Tapi setiap kelompok punya pembaginya sendiri.')
  })
})
