import { useMemo, useState } from 'react'
import { generateSemuaKombinasi } from '../lib/generate-kombinasi.js'
import { hitungBarisEfektif, labelEfektif } from '../lib/identitas.js'
import { barisTerpakai, kunciKombinasi, tataPanggung } from '../lib/panggung-identitas.js'
import { isBatasTuntasTerlampaui } from '../lib/types.js'
import { lessonC01 } from '../content/c01-kemeja-celana.js'
import { lessonC01En } from '../content/en/c01-kemeja-celana.js'
import { Pakaian } from './GambarPakaian.js'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'
import { TebakAngka } from './TebakAngka.js'

/**
 * Peraga kom.C09 -- daftar C01 (kemeja x celana, 2x3=6) dipakai ulang PERSIS
 * sesuai instruksi korpus ("daftar C01 dipakai ulang"), dengan SATU saklar
 * ("benda ini punya nama / tidak") pada kategori Kemeja saja -- korpus
 * menyebut "satu saklar" (tunggal), bukan larik saklar per-kategori. Celana
 * selalu bernama, tak bisa ditoggle.
 *
 * Pilot panggung peraga (audit daya tarik 2026-12-04): baris teks diganti
 * pakaian bergambar, dan saklar baru bisa dipakai setelah pelajar menebak.
 * Mencabut nama kemeja membuat kemeja merah dan biru berubah jadi kemeja
 * polos yang sama, lalu pasangan yang kini kembar meluncur ke petak yang
 * sama dan menumpuk (6 -> 3) -- penggabungannya terlihat, tidak sekadar
 * baris yang lenyap. Tanpa library animasi: posisi dihitung tataPanggung,
 * geraknya transisi CSS biasa, dan dimatikan oleh prefers-reduced-motion.
 */
export interface IdentitasDaftarProps {
  readonly lang?: 'id' | 'en'
  /** Dipanggil sekali, saat saklar pertama kali dibalik setelah menebak (#82). */
  readonly onDicoba?: () => void
}

const KOLOM = 3
const TINGGI_PETAK = 122
const GESER_LAPIS = 7
export function IdentitasDaftar({ lang = 'id', onDicoba }: IdentitasDaftarProps) {
  const [kemejaBernama, setKemejaBernama] = useState(true)
  const [tebakan, setTebakan] = useState<number | null>(null)
  const [dicoba, setDicoba] = useState(false)
  const kategori = lang === 'en' ? lessonC01En.kategori : lessonC01.kategori

  const semuaKombinasi = useMemo(() => {
    const hasil = generateSemuaKombinasi(kategori)
    return isBatasTuntasTerlampaui(hasil) ? [] : hasil
  }, [kategori])

  const bernama = [kemejaBernama, true] as const
  const tata = useMemo(
    () => tataPanggung(semuaKombinasi, kategori, [kemejaBernama, true], KOLOM),
    [semuaKombinasi, kategori, kemejaBernama],
  )
  const efektif = hitungBarisEfektif(kategori, bernama)
  const awal = semuaKombinasi.length
  const akhir = hitungBarisEfektif(kategori, [false, true])

  const ubahSaklar = (nyala: boolean) => {
    setKemejaBernama(nyala)
    if (!nyala && !dicoba) {
      setDicoba(true)
      onDicoba?.()
    }
  }

  const pemicu =
    lang === 'id'
      ? `${awal} pasang pakaian ini semuanya berbeda. Kalau warna kemeja tidak lagi dibedakan (kemeja merah dan biru dianggap sama saja), tinggal berapa pasang yang berbeda?`
      : `These ${awal} outfits are all different. If shirt colour no longer counts (a red shirt and a blue shirt are treated as the same), how many different outfits are left?`

  const kontrol = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Saklar
        nyala={kemejaBernama}
        onUbah={ubahSaklar}
        nonaktif={tebakan === null}
        label={lang === 'id' ? 'Warna kemeja dibedakan' : 'Shirt colour counts'}
      />
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <span data-cacah-panggung className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
          {efektif}
        </span>{' '}
        {lang === 'id' ? 'pasang berbeda' : 'different outfits'}
      </p>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id' ? 'Tebak dulu, baru saklarnya bisa dibalik.' : 'Guess first, then the switch unlocks.'}
        </p>
      )}
    </div>
  )

  const hasil =
    dicoba && tebakan !== null ? (
      <div
        data-hasil-tebakan={tebakan === akhir ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tebakan === akhir
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tebakan === akhir
            ? lang === 'id'
              ? `Tepat: ${awal} → ${akhir}.`
              : `Spot on: ${awal} → ${akhir}.`
            : lang === 'id'
              ? `Tebakanmu ${tebakan}, ternyata ${akhir}.`
              : `You guessed ${tebakan}; it is ${akhir}.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? 'Lihat tumpukannya: setiap celana tadinya punya dua pasangan, satu dengan kemeja merah dan satu dengan kemeja biru. Begitu warna kemeja tidak dibedakan, keduanya menjadi pasangan yang sama. Yang melebur tepat 2 kemeja, jadi setiap tumpukan berisi 2, bukan karena ada aturan "selalu bagi 2".'
            : 'Look at the stacks: every pair of trousers used to have two partners, one with the red shirt and one with the blue shirt. Once shirt colour stops counting, those two become the same outfit. Exactly 2 shirts merged, so each stack holds 2; not because of any rule like "always divide by 2".'}
        </p>
      </div>
    ) : undefined

  const tinggi = barisTerpakai(tata) * TINGGI_PETAK + GESER_LAPIS

  return (
    <div data-baris-efektif={efektif}>
      <PanggungPeraga
        label={lang === 'id' ? 'Peraga: Saklar Identitas' : 'Demo: Identity Switch'}
        pemicu={pemicu}
        tebakan={<TebakAngka opsi={[1, 2, 3, 4, 5, 6]} nilai={tebakan} onPilih={setTebakan} lang={lang} />}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div
          className="relative transition-[height] duration-500 ease-out motion-reduce:transition-none"
          style={{ height: tinggi }}
        >
          {semuaKombinasi.map((k) => {
            const p = tata.get(kunciKombinasi(k))
            if (!p) return null
            const atas = p.lapis === 0
            return (
              <div
                key={kunciKombinasi(k)}
                data-kartu-pakaian={kunciKombinasi(k)}
                {...(atas ? { 'data-baris-identitas': '' } : {})}
                className="absolute flex flex-col items-center rounded-lg border border-slate-200 bg-white pt-1.5 shadow-sm transition-[left,top] duration-700 ease-in-out motion-reduce:transition-none dark:border-slate-700 dark:bg-slate-800"
                style={{
                  width: `calc(${100 / KOLOM}% - 12px)`,
                  height: TINGGI_PETAK - 12,
                  left: `calc(${(p.kolom * 100) / KOLOM}% + ${p.lapis * GESER_LAPIS}px)`,
                  top: p.baris * TINGGI_PETAK + p.lapis * GESER_LAPIS,
                  zIndex: 10 - p.lapis,
                }}
              >
                <Pakaian kemeja={k[0] ?? 0} celana={k[1] ?? 0} polos={!kemejaBernama} />
                <span
                  className={`mt-1 px-1 text-center text-xs leading-tight text-slate-600 transition-opacity dark:text-slate-300 ${atas ? '' : 'opacity-0'}`}
                >
                  {labelEfektif(k, kategori, bernama)}
                </span>
                {atas && p.tumpukan > 1 && (
                  <span className="absolute -right-2 -top-2 rounded-full bg-indigo-600 px-1.5 py-0.5 text-xs font-bold text-white shadow">
                    ×{p.tumpukan}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </PanggungPeraga>
    </div>
  )
}
