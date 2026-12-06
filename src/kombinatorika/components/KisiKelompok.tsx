import type { ReactNode } from 'react'
import { tataKumpul, tataLepas } from '../lib/tata-kelompok.js'

/**
 * Kisi kartu bersama untuk panggung C10, C14, C16 (#86). Audit daya tarik:
 * di ketiga lesson itu baris yang "dianggap sama" langsung lenyap, dan C14
 * membuka dengan daftar 24 baris sebelum ada yang terjadi. Di sini setiap
 * susunan adalah kartu kecil di kisi; saat `kumpul`, kartu meluncur ke
 * lajur kelompoknya dan berbaris ke bawah. Tidak ada kartu yang hilang,
 * jadi mata melihat bahwa setiap lajur sama panjang, dan "24 ÷ 6" terbaca
 * sebagai menghitung lajur. Tanpa library animasi: posisi dari
 * tataLepas/tataKumpul, geraknya transisi CSS, mati di reduced-motion.
 */
export interface KartuKisi {
  readonly kunci: string
  readonly isi: ReactNode
}

export interface KisiKelompokProps {
  readonly kartu: readonly KartuKisi[]
  /** Kunci kartu per kelompok, dipakai saat `kumpul`. */
  readonly kelompok: readonly (readonly string[])[]
  readonly kumpul: boolean
  readonly kolomLepas: number
  readonly kolomKumpul: number
  /** Judul di atas setiap lajur saat `kumpul` (mis. himpunannya). */
  readonly judulKelompok?: (g: number) => ReactNode
  readonly tinggiKartu?: number
  /** Lajur yang disorot merah, mis. panitia yang terhitung lebih dari sekali (C19). */
  readonly lajurMencolok?: (g: number) => boolean
}

const JARAK = 6
const TINGGI_JUDUL = 40

export function KisiKelompok({
  kartu,
  kelompok,
  kumpul,
  kolomLepas,
  kolomKumpul,
  judulKelompok,
  tinggiKartu = 34,
  lajurMencolok,
}: KisiKelompokProps) {
  const kolom = kumpul ? kolomKumpul : kolomLepas
  const tata = kumpul ? tataKumpul(kelompok, kolomKumpul) : tataLepas(kartu.map((k) => k.kunci), kolomLepas)
  const judul = kumpul && judulKelompok ? TINGGI_JUDUL : 0
  const langkah = tinggiKartu + JARAK
  const awalBlok = tata.tinggiBlok.reduce<number[]>((acc, t, i) => [...acc, (acc[i] ?? 0) + judul + t * langkah], [0])
  const tinggi = awalBlok[awalBlok.length - 1] ?? 0
  const lebar = `calc(${100 / kolom}% - ${JARAK}px)`

  return (
    <div
      data-kisi-kelompok={kumpul ? 'kumpul' : 'lepas'}
      data-jumlah-lajur={kumpul ? kelompok.length : kartu.length}
      className="relative transition-[height] duration-700 ease-out motion-reduce:transition-none"
      style={{ height: tinggi }}
    >
      {kumpul &&
        kelompok.map((anggota, g) => {
          const blok = Math.floor(g / kolomKumpul)
          const kiri = `calc(${((g % kolomKumpul) * 100) / kolomKumpul}% - ${JARAK / 2}px)`
          const atas = (awalBlok[blok] ?? 0) - JARAK / 2
          return (
            <div key={`lajur-${g}`}>
              <div
                aria-hidden="true"
                data-lajur={anggota.length}
                {...(lajurMencolok?.(g) ? { 'data-lajur-mencolok': '' } : {})}
                className={`absolute rounded-lg ${lajurMencolok?.(g) ? 'bg-rose-200/80 ring-2 ring-rose-400 dark:bg-rose-900/40 dark:ring-rose-700' : 'bg-indigo-100/70 dark:bg-indigo-900/30'} transition-opacity delay-300 duration-500 starting:opacity-0 motion-reduce:transition-none`}
                style={{ width: `calc(${100 / kolom}% - ${JARAK / 2}px)`, left: kiri, top: atas, height: judul + anggota.length * langkah + JARAK / 2 }}
              />
              {judulKelompok && (
                <div
                  data-judul-lajur={anggota.length}
                  className="absolute flex flex-col items-center justify-center gap-0.5 text-center text-xs font-semibold text-slate-700 transition-opacity delay-500 duration-500 starting:opacity-0 motion-reduce:transition-none dark:text-slate-200"
                  style={{ width: lebar, height: TINGGI_JUDUL - JARAK, left: `${((g % kolomKumpul) * 100) / kolomKumpul}%`, top: awalBlok[blok] ?? 0 }}
                >
                  {judulKelompok(g)}
                </div>
              )}
            </div>
          )
        })}
      {kartu.map((k, i) => {
        const p = tata.petak.get(k.kunci)
        if (!p) return null
        return (
          <div
            key={k.kunci}
            data-kartu-susunan={k.kunci}
            className="absolute flex items-center justify-center rounded-md border border-slate-200 bg-white shadow-sm transition-[left,top] duration-700 ease-in-out motion-reduce:transition-none dark:border-slate-700 dark:bg-slate-800"
            style={{
              width: lebar,
              height: tinggiKartu,
              left: `${(p.kolom * 100) / kolom}%`,
              top: (awalBlok[p.blok] ?? 0) + judul + p.baris * langkah,
              transitionDelay: `${(i % 12) * 25}ms`,
            }}
          >
            {k.isi}
          </div>
        )
      })}
    </div>
  )
}
