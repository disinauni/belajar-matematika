import { useState } from 'react'
import { pangkas, periksaSemua } from '../lib/ruang-cari.js'
import { HasilTebakan } from './HasilTebakan.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { PeragaRuangCari } from './PeragaRuangCari.js'
import { TebakPilihan } from './TebakPilihan.js'

/**
 * Panggung C32 (#96). Audit daya tarik: dua batang berlomba saat n
 * digeser, tapi tidak ada yang dipertaruhkan. Kecurigaan paling wajar
 * terhadap memangkas adalah "jangan-jangan ada jawaban yang ikut
 * terbuang". Pelajar menebak itu dulu, lalu menggeser n sampai yang
 * terbesar dan melihat kedua kolom selalu menemukan jadwal sah yang sama.
 */
export interface PeragaPangkasTebakProps {
  readonly label: string
  readonly pemicu: string
  readonly lang?: 'id' | 'en'
  readonly onDicoba?: () => void
}

type Pilihan = 'ya' | 'tidak' | 'kadang'
const N_MAKS = 9

export function PeragaPangkasTebak({ label, pemicu, lang = 'id', onDicoba }: PeragaPangkasTebakProps) {
  const [tebakan, setTebakan] = useState<Pilihan | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const fmt = (x: number) => x.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')

  const ubahN = (n: number) => {
    if (n >= N_MAKS && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const opsi = [
    { id: 'ya' as const, teks: lang === 'id' ? 'Ya, ada yang hilang' : 'Yes, some are lost' },
    { id: 'tidak' as const, teks: lang === 'id' ? 'Tidak ada yang hilang' : 'None are lost' },
    { id: 'kadang' as const, teks: lang === 'id' ? 'Kadang-kadang' : 'Sometimes' },
  ]

  const kontrol = (
    <p className="text-xs text-slate-500 dark:text-slate-400">
      {tebakan === null
        ? lang === 'id'
          ? 'Tebak dulu, baru n bisa digeser.'
          : 'Guess first, then n can be moved.'
        : dicoba
          ? ''
          : lang === 'id'
            ? `Geser n sampai ${N_MAKS} dan bandingkan baris "jadwal sah ditemukan" di kedua kolom.`
            : `Move n up to ${N_MAKS} and compare the "valid schedules found" line in both columns.`}
    </p>
  )

  const s = periksaSemua(N_MAKS)
  const p = pangkas(N_MAKS)
  const tepat = tebakan === 'tidak'
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={tepat ? (lang === 'id' ? 'Tepat: tidak ada yang hilang.' : 'Spot on: none are lost.') : lang === 'id' ? 'Ternyata tidak ada yang hilang.' : 'It turns out none are lost.'}
      >
        {lang === 'id'
          ? `Di n = ${N_MAKS}, memeriksa semua menemukan ${fmt(s.sah)} jadwal sah setelah ${fmt(s.diperiksa)} pemeriksaan; memangkas menemukan ${fmt(p.sah)} jadwal yang sama setelah ${fmt(p.diperiksa)}. Cabang yang dipangkas sudah melanggar aturan di awal, jadi setiap kelanjutannya PASTI melanggar juga; tidak ada jadwal sah di dalamnya untuk hilang.`
          : `At n = ${N_MAKS}, checking everything finds ${fmt(s.sah)} valid schedules after ${fmt(s.diperiksa)} checks; pruning finds the same ${fmt(p.sah)} after ${fmt(p.diperiksa)}. A pruned branch already breaks a rule at its start, so every continuation of it CERTAINLY breaks it too; there is no valid schedule inside it to lose.`}
      </HasilTebakan>
    ) : undefined

  return (
    <div data-pangkas-tebak={dicoba ? 'selesai' : 'belum'}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={<TebakPilihan opsi={opsi} nilai={tebakan} onPilih={setTebakan} />} kontrol={kontrol} hasil={hasil}>
        <PeragaRuangCari lang={lang} terkunci={tebakan === null} onUbahN={ubahN} />
      </PanggungPeraga>
    </div>
  )
}
