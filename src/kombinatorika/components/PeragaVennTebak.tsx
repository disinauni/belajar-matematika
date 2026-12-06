import { useState } from 'react'
import { gabungan, nilaiSuku } from '../lib/inklusi-eksklusi.js'
import type { CacahWilayah } from '../lib/inklusi-eksklusi.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PeragaVenn } from './PeragaVenn.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Panggung C23 (#92). Audit daya tarik: Venn ini sudah peraga terbaik di
 * rantai, tapi tidak ada yang ditebak. Di sini ketiga suku tunggal sudah
 * menyala sejak awal, jadi jumlah 12 + 10 + 8 dan wilayah yang tercacah
 * dua atau tiga kali terlihat. Pelajar menebak gabungan sebenarnya dulu;
 * suku irisan baru bisa dinyalakan sesudahnya, dan panggung selesai saat
 * setiap wilayah tercacah tepat sekali.
 */
export interface PeragaVennTebakProps {
  readonly label: string
  readonly pemicu: string
  readonly nama: readonly [string, string, string]
  readonly wilayah: CacahWilayah
  readonly opsiTebakan: readonly number[]
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

export function PeragaVennTebak({ label, pemicu, nama, wilayah, opsiTebakan, lang = 'id', onDicoba }: PeragaVennTebakProps) {
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const jawaban = gabungan(wilayah)
  const tunggal = [1, 2, 4] as const
  const jumlahTunggal = tunggal.reduce((a, t) => a + nilaiSuku(t, wilayah), 0)

  const selesai = () => {
    if (dicoba) return
    setDicoba(true)
    onDicoba?.()
  }

  const kontrol =
    tebakan === null ? (
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'Tebak dulu, baru suku irisannya bisa dinyalakan.' : 'Guess first, then the intersection terms unlock.'}
      </p>
    ) : !dicoba ? (
      <p className="text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? 'Nyalakan atau matikan suku sampai setiap wilayah tercacah tepat sekali (×1).'
          : 'Switch terms on or off until every region is counted exactly once (×1).'}
      </p>
    ) : undefined

  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === jawaban}
        judul={
          tebakan === jawaban
            ? lang === 'id'
              ? `Tepat: ${jawaban} siswa.`
              : `Spot on: ${jawaban} students.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === 'id'
          ? `Jumlah ${jumlahTunggal} mencacah setiap siswa sebanyak ekskul yang ia ikuti. Mengurangi irisan berdua membetulkan yang ikut dua ekskul, tetapi membuat yang ikut ketiganya tercacah 0 kali; suku irisan-tiga mengembalikannya. Rumusnya benar tepat ketika setiap wilayah tercacah sekali, dan saat itu hasilnya sama dengan jumlah semua wilayah: ${jawaban}.`
          : `The sum ${jumlahTunggal} counts every student once for each club they are in. Subtracting the pairwise intersections fixes those in two clubs, but leaves those in all three counted 0 times; the triple-intersection term brings them back. The formula is right exactly when every region is counted once, and then it equals the sum of all regions: ${jawaban}.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-venn-tebak={dicoba ? 'selesai' : tebakan === null ? 'menunggu' : 'mencoba'}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={opsiTebakan} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <PeragaVenn nama={nama} wilayah={wilayah} lang={lang} awal={tunggal} terkunci={tebakan === null} onSemuaSekali={selesai} />
      </PanggungPeraga>
    </div>
  )
}
