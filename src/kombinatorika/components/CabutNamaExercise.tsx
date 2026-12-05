import { useEffect, useMemo, useState } from 'react'
import { generateSemuaKombinasi } from '../lib/generate-kombinasi.js'
import { hitungBarisEfektif, labelEfektif } from '../lib/identitas.js'
import { barisTerpakai, kunciKombinasi, tataPanggung } from '../lib/panggung-identitas.js'
import { isBatasTuntasTerlampaui, type Kategori, type Kombinasi } from '../lib/types.js'
import { Saklar } from './Saklar.js'

const TARGET_BARIS = 10

const KATEGORI_EN: readonly Kategori[] = [
  { label: 'Box Colour', options: ['Red', 'Blue'] },
  { label: 'Ribbon Pattern', options: ['Polka Dot', 'Striped', 'Floral', 'Plain', 'Starry'] },
  { label: 'Tag Shape', options: ['Round', 'Square'] },
]

const KATEGORI: readonly Kategori[] = [
  { label: 'Warna Kotak', options: ['Merah', 'Biru'] },
  { label: 'Motif Pita', options: ['Polkadot', 'Garis', 'Bunga', 'Polos', 'Bintang'] },
  { label: 'Jenis Label', options: ['Bulat', 'Persegi'] },
]

/**
 * Panggung disusun [warna, label, motif], bukan urutan KATEGORI
 * [warna, motif, label]: dengan motif sebagai kategori yang berubah paling
 * cepat, setiap baris kisi berisi lima motif, dan baris-barisnya adalah
 * merah-bulat, merah-persegi, biru-bulat, biru-persegi. Saklar dan
 * hitungan tetap memakai urutan KATEGORI.
 */
const URUTAN_TAMPIL = [0, 2, 1] as const
const KOLOM = 5
const TINGGI_PETAK = 64
const GESER_LAPIS = 4
const WARNA_KOTAK = ['#ef4444', '#3b82f6'] as const
const POLOS = '#f1f5f9'
const PITA = '#facc15'

function MotifPita({ motif }: { motif: number }) {
  // Pita tegak di tengah kotak (x 17..23, y 12..38).
  if (motif === 0)
    return (
      <g fill="#7c2d12">
        {[16, 22, 28, 34].map((y) => (
          <circle key={y} cx="20" cy={y} r="1.4" />
        ))}
      </g>
    )
  if (motif === 1)
    return (
      <g stroke="#7c2d12" strokeWidth="1.2">
        {[15, 20, 25, 30, 35].map((y) => (
          <line key={y} x1="17" y1={y} x2="23" y2={y - 2} />
        ))}
      </g>
    )
  if (motif === 2)
    return (
      <g fill="#be185d">
        {[18, 30].map((y) => (
          <g key={y}>
            <circle cx="20" cy={y - 2} r="1.3" />
            <circle cx="20" cy={y + 2} r="1.3" />
            <circle cx="18" cy={y} r="1.3" />
            <circle cx="22" cy={y} r="1.3" />
          </g>
        ))}
      </g>
    )
  if (motif === 4)
    return (
      <g fill="#7c2d12">
        {[18, 30].map((y) => (
          <path key={y} d={`M20 ${y - 3} L21 ${y - 1} L23 ${y - 1} L21.5 ${y + 0.5} L22 ${y + 3} L20 ${y + 1.5} L18 ${y + 3} L18.5 ${y + 0.5} L17 ${y - 1} L19 ${y - 1} Z`} />
        ))}
      </g>
    )
  return null
}

/** k dalam urutan KATEGORI: [warna, motif, label]; bernama juga. */
function Kado({ k, bernama }: { k: Kombinasi; bernama: readonly boolean[] }) {
  const [warna, motif, label] = [k[0] ?? 0, k[1] ?? 0, k[2] ?? 0]
  const [warnaB, motifB, labelB] = [bernama[0] ?? true, bernama[1] ?? true, bernama[2] ?? true]
  const garis = 'stroke-slate-700 dark:stroke-slate-300'
  return (
    <svg viewBox="0 0 44 42" className="h-11 w-11" aria-hidden="true">
      <rect
        x="4"
        y="12"
        width="32"
        height="26"
        rx="2"
        strokeWidth="1.2"
        strokeDasharray={warnaB ? undefined : '3 2'}
        className={garis}
        style={{ fill: warnaB ? WARNA_KOTAK[warna] : POLOS, transition: 'fill 500ms ease' }}
      />
      <rect x="17" y="12" width="6" height="26" strokeWidth="0.8" className={garis} style={{ fill: motifB ? PITA : '#e2e8f0' }} />
      {motifB && <MotifPita motif={motif} />}
      <path d="M20 12 C14 4 10 8 14 12 M20 12 C26 4 30 8 26 12" fill="none" strokeWidth="1.4" className={garis} />
      {/* Label tergantung di kanan atas: bulat/persegi; tanpa nama = bentuk netral abu-abu. */}
      <line x1="34" y1="14" x2="38" y2="6" strokeWidth="0.8" className={garis} />
      {!labelB ? (
        <rect x="34.5" y="1" width="8" height="8" rx="2.5" fill="#cbd5e1" strokeWidth="0.8" strokeDasharray="2 1" className={garis} />
      ) : label === 0 ? (
        <circle cx="38.5" cy="5" r="4" fill="#fff" strokeWidth="1" className={garis} />
      ) : (
        <rect x="34.5" y="1" width="8" height="8" fill="#fff" strokeWidth="1" className={garis} />
      )}
    </svg>
  )
}

/**
 * Instrumen MANIP kom.C09: "cabut nama benda sampai daftarnya tinggal 10
 * baris" (verbatim korpus). Dataset SENDIRI (bukan reuse C01) -- kategori
 * C01 (2x3=6) tak mungkin mencapai 10 lewat toggle apapun (maksimum 6).
 * Baseline 2x5x2=20; TEPAT dua jalur tunggal mencapai 10 (matikan Warna
 * Kotak SAJA, atau Jenis Label SAJA) -- diverifikasi eksplisit di
 * identitas.test.ts atas seluruh 8 kombinasi toggle.
 *
 * Pilot panggung (#76): baris teks diganti 20 kado bergambar. Mencabut
 * nama satu kategori membuat ciri itu polos pada semua kado, dan kado yang
 * kini kembar menumpuk di petak yang sama (tataPanggung, transisi CSS).
 * Pelajar melihat bahwa mencabut kategori berbeda menghasilkan tumpukan
 * berbeda: warna dan label masing-masing menumpuk berdua (20 -> 10),
 * motif menumpuk berlima (20 -> 4).
 */
export interface CabutNamaExerciseProps {
  readonly onBenar?: () => void
  readonly lang?: 'id' | 'en'
}

export function CabutNamaExercise({ onBenar, lang = 'id' }: CabutNamaExerciseProps) {
  const kategori = lang === 'en' ? KATEGORI_EN : KATEGORI
  const [bernama, setBernama] = useState<readonly boolean[]>([true, true, true])

  const jumlahBaris = useMemo(() => hitungBarisEfektif(kategori, bernama), [kategori, bernama])
  const benar = jumlahBaris === TARGET_BARIS

  useEffect(() => {
    if (benar) onBenar?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [benar])

  const kategoriTampil = useMemo(() => URUTAN_TAMPIL.map((i) => kategori[i]!), [kategori])
  const semuaTampil = useMemo(() => {
    const hasil = generateSemuaKombinasi(kategoriTampil)
    return isBatasTuntasTerlampaui(hasil) ? [] : hasil
  }, [kategoriTampil])
  const tata = useMemo(
    () => tataPanggung(semuaTampil, kategoriTampil, URUTAN_TAMPIL.map((i) => bernama[i] ?? true), KOLOM),
    [semuaTampil, kategoriTampil, bernama],
  )
  /** Kombinasi tampil [warna, label, motif] -> urutan KATEGORI [warna, motif, label]. */
  const keAsli = (t: Kombinasi): Kombinasi => [t[0] ?? 0, t[2] ?? 0, t[1] ?? 0]

  function toggle(i: number) {
    setBernama((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
  }

  const tinggi = barisTerpakai(tata) * TINGGI_PETAK + GESER_LAPIS * 4

  return (
    <div data-manip-jumlah-baris={jumlahBaris} data-manip-status={benar ? 'benar' : 'belum'}>
      <p className="mb-3 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Ada 20 kado yang semuanya berbeda. Cabut nama satu ciri sampai yang tersisa tepat ${TARGET_BARIS} kado berbeda.`
          : `There are 20 gifts, all different. Strip the name from one feature until exactly ${TARGET_BARIS} different gifts remain.`}
      </p>

      <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
        <div className="relative transition-[height] duration-500 ease-out motion-reduce:transition-none" style={{ height: tinggi }}>
          {semuaTampil.map((t) => {
            const p = tata.get(kunciKombinasi(t))
            if (!p) return null
            const asli = keAsli(t)
            return (
              <div
                key={kunciKombinasi(t)}
                data-kartu-kado={kunciKombinasi(asli)}
                {...(p.lapis === 0 ? { 'data-tumpukan-kado': p.tumpukan, title: labelEfektif(asli, kategori, bernama) } : {})}
                className="absolute flex items-center justify-center rounded-md border border-slate-200 bg-white transition-[left,top] duration-700 ease-in-out motion-reduce:transition-none dark:border-slate-700 dark:bg-slate-800"
                style={{
                  width: `calc(${100 / KOLOM}% - 8px)`,
                  height: TINGGI_PETAK - 8,
                  left: `calc(${(p.kolom * 100) / KOLOM}% + ${p.lapis * GESER_LAPIS}px)`,
                  top: p.baris * TINGGI_PETAK + p.lapis * GESER_LAPIS,
                  zIndex: 20 - p.lapis,
                }}
              >
                <Kado k={asli} bernama={bernama} />
                {p.lapis === 0 && p.tumpukan > 1 && (
                  <span className="absolute -right-1.5 -top-1.5 rounded-full bg-indigo-600 px-1 text-[10px] font-bold leading-4 text-white shadow">
                    ×{p.tumpukan}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {kategori.map((kat, i) => (
          <Saklar
            key={kat.label}
            nyala={bernama[i] ?? true}
            onUbah={() => toggle(i)}
            nonaktif={benar}
            label={lang === 'id' ? `${kat.label} dibedakan` : `${kat.label} counts`}
          />
        ))}
      </div>

      <div
        className={
          benar
            ? 'mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
            : 'mt-3 rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
        }
      >
        <span className="text-lg font-bold tabular-nums">{jumlahBaris}</span>
        {lang === 'id' ? ` kado berbeda · target ${TARGET_BARIS}` : ` different gifts · target ${TARGET_BARIS}`}
        {benar && (lang === 'id' ? ' — tepat!' : ' — exactly right!')}
        {!benar && jumlahBaris < TARGET_BARIS && (
          <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Terlalu banyak yang melebur. Nyalakan lagi salah satu ciri.' : 'Too much has merged. Switch one feature back on.'}
          </span>
        )}
      </div>
    </div>
  )
}
