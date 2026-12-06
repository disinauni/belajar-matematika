import { useState } from 'react'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PeragaSukuMengecil } from './PeragaSukuMengecil.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C39 (#100). Audit daya tarik: abstrak, dan pelajar butuh
 * paragraf untuk tahu apa yang dilihat. Di sini ada satu pertanyaan di
 * depan: untuk x = 2 dan n = 3, ke mana ((2 + h)³ − 2³)/h menuju saat h
 * mengecil? Penggeser terkunci sampai pelajar menebak, dan perbandingan
 * dengan n·xⁿ⁻¹ disembunyikan sampai h = 0,001 supaya jawabannya tidak
 * bocor.
 */
export interface PeragaHMengecilProps {
  readonly label: string
  readonly pemicu: string
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

const T_AKHIR = 3
const JAWABAN = 3 * 2 ** 2

export function PeragaHMengecil({ label, pemicu, opsiTebakan, lang = 'id', onDicoba }: PeragaHMengecilProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)

  const ubahT = (t: number) => {
    if (t >= T_AKHIR && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const kontrol = (
    <p className="text-xs text-slate-500 dark:text-slate-400">
      {tebakan === null
        ? lang === 'id'
          ? 'Tebak dulu, baru h bisa dikecilkan.'
          : 'Guess first, then h can be made smaller.'
        : dicoba
          ? ''
          : lang === 'id'
            ? 'Geser h sampai 0,001 dan perhatikan hasil baginya.'
            : 'Move h down to 0.001 and watch the quotient.'}
    </p>
  )

  const tepat = tebakan === JAWABAN
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? `Tepat: ${JAWABAN}.` : `Spot on: ${JAWABAN}.`) : lang === 'id' ? `Tebakanmu ${tebakan}, ternyata ${JAWABAN}.` : `You guessed ${tebakan}; it is ${JAWABAN}.`}
      >
        {lang === 'id'
          ? `Setelah dikurangi 2³ dan dibagi h, suku 3·2²·h menjadi 3·2² = ${JAWABAN}, yang tidak bergantung pada h sama sekali. Suku lain masih membawa h, jadi menyusut setiap kali h dibagi 10: di h = 0,001 hasil baginya 12,006001. Bukan 8: 2³ sudah dikurangkan. Bukan 0: suku h¹ dibagi h tidak lenyap.`
          : `After taking away 2³ and dividing by h, the term 3·2²·h becomes 3·2² = ${JAWABAN}, which does not depend on h at all. The other terms still carry h, so they shrink every time h is divided by 10: at h = 0.001 the quotient is 12.006001. Not 8: 2³ has already been taken away. Not 0: the h¹ term divided by h does not vanish.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-h-mengecil={dicoba ? 'selesai' : 'belum'}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />} kontrol={kontrol} hasil={hasil}>
        <PeragaSukuMengecil lang={lang} terkunci={tebakan === null} sembunyikanBanding={!dicoba} kunciNX={!dicoba} onUbahT={ubahT} />
      </PanggungPeraga>
    </div>
  )
}
