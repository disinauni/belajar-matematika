import { useState } from 'react'
import { PanggungPeraga } from './PanggungPeraga.js'
import { Saklar } from './Saklar.js'

/**
 * Panggung C08 (#84). Audit daya tarik: C08 sudah satu-satunya lesson
 * Unit 1 yang dibuka dengan tebakan, tapi alasan komplemen "lebih gampang
 * dihitung" hanya diceritakan. Di sini SELURUH hasil lemparan digambar
 * sebagai satu persegi: baris = hasil separuh lemparan pertama, kolom =
 * separuh sisanya, sisi 1..5 diurutkan sebelum 6. Dengan urutan itu,
 * hasil tanpa angka 6 jatuh ke satu persegi panjang rapi di pojok
 * (satu perkalian), sedangkan "paling sedikit satu 6" adalah bentuk L di
 * tepinya, yang kalau dihitung langsung butuh banyak kasus.
 */
export interface PeragaPersegiDaduProps {
  readonly label: string
  readonly pemicu: string
  readonly sisiDadu: number
  readonly banyakLemparan: number
  readonly lang?: 'id' | 'en'
  /** Dipanggil sekali, saat persegi pertama kali diwarnai setelah menebak. */
  readonly onDicoba?: () => void
}

type Pilihan = 'ada' | 'tidak'

export function PeragaPersegiDadu({ label, pemicu, sisiDadu, banyakLemparan, lang = 'id', onDicoba }: PeragaPersegiDaduProps) {
  const [tebakan, setTebakan] = useState<Pilihan | null>(null)
  const [warnai, setWarnai] = useState(false)
  const [dicoba, setDicoba] = useState(false)
  const angka = (n: number) => n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')

  const lemparanBaris = Math.ceil(banyakLemparan / 2)
  const lemparanKolom = banyakLemparan - lemparanBaris
  const baris = sisiDadu ** lemparanBaris
  const kolom = sisiDadu ** lemparanKolom
  const barisTanpa = (sisiDadu - 1) ** lemparanBaris
  const kolomTanpa = (sisiDadu - 1) ** lemparanKolom
  const semesta = baris * kolom
  const tanpa = barisTanpa * kolomTanpa
  const ada = semesta - tanpa
  const benar: Pilihan = ada > tanpa ? 'ada' : 'tidak'

  // Ukuran gambar dalam satuan petak; garis tebal setiap kelipatan sisiDadu.
  const garisTipis = Array.from({ length: Math.max(baris, kolom) + 1 }, (_, i) => i)
  const pangkat = (b: number, e: number) => Array.from({ length: e }, () => b).join(' × ')

  const opsi: { id: Pilihan; teks: string }[] = [
    { id: 'ada', teks: lang === 'id' ? 'Paling sedikit satu 6' : 'At least one 6' },
    { id: 'tidak', teks: lang === 'id' ? 'Tidak ada 6 sama sekali' : 'No 6 at all' },
  ]
  const tebakanUi = (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-slate-700 dark:text-slate-300">{lang === 'id' ? 'Lebih banyak:' : 'More common:'}</span>
      {opsi.map((o) => (
        <button
          key={o.id}
          type="button"
          data-tebak-pilihan={o.id}
          aria-pressed={tebakan === o.id}
          disabled={tebakan !== null}
          onClick={() => setTebakan(o.id)}
          className={`rounded-full border-2 px-3 py-1 text-sm font-medium transition ${
            tebakan === o.id
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-indigo-300 bg-white text-indigo-700 hover:border-indigo-500 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-300'
          }`}
        >
          {o.teks}
        </button>
      ))}
    </div>
  )

  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <Saklar
        nyala={warnai}
        onUbah={(v) => {
          setWarnai(v)
          if (v && !dicoba) {
            setDicoba(true)
            onDicoba?.()
          }
        }}
        nonaktif={tebakan === null}
        label={lang === 'id' ? 'Warnai hasil tanpa angka 6' : 'Colour the outcomes with no 6'}
      />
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
        data-hasil-tebakan={tebakan === benar ? 'tepat' : 'meleset'}
        className={`rounded-lg border px-3 py-2 text-sm ${
          tebakan === benar
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200'
            : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200'
        }`}
      >
        <p className="font-semibold">
          {tebakan === benar
            ? lang === 'id'
              ? `Tepat: ${angka(ada)} lawan ${angka(tanpa)}.`
              : `Spot on: ${angka(ada)} against ${angka(tanpa)}.`
            : lang === 'id'
              ? `Ternyata "paling sedikit satu 6" yang lebih banyak: ${angka(ada)} lawan ${angka(tanpa)}.`
              : `It is "at least one 6" that is more common: ${angka(ada)} against ${angka(tanpa)}.`}
        </p>
        <p className="mt-1">
          {lang === 'id'
            ? `Hasil tanpa angka 6 mengisi satu persegi rapi, karena setiap lemparan punya ${sisiDadu - 1} pilihan: ${pangkat(sisiDadu - 1, banyakLemparan)} = ${angka(tanpa)}. Bentuk L di tepinya adalah semua hasil yang memuat angka 6: ${angka(semesta)} − ${angka(tanpa)} = ${angka(ada)}.`
            : `The outcomes with no 6 fill one tidy square, because every roll has ${sisiDadu - 1} options: ${pangkat(sisiDadu - 1, banyakLemparan)} = ${angka(tanpa)}. The L-shape along the edges is every outcome that contains a 6: ${angka(semesta)} − ${angka(tanpa)} = ${angka(ada)}.`}
        </p>
      </div>
    ) : undefined

  const sisiPx = 100 / Math.max(baris, kolom)
  return (
    <div data-persegi-dadu={warnai ? 'warna' : 'polos'}>
      <PanggungPeraga label={label} pemicu={pemicu} tebakan={tebakanUi} kontrol={kontrol} hasil={hasil}>
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          {lang === 'id'
            ? `Setiap petak kecil satu hasil ${banyakLemparan} lemparan. Baris: lemparan ke-1 dan ke-2 (${pangkat(sisiDadu, lemparanBaris)} = ${baris}). Kolom: lemparan ke-3 dan ke-4 (${kolom}). Semuanya ${angka(semesta)} hasil, angka 6 selalu di urutan terakhir.`
            : `Each small cell is one outcome of ${banyakLemparan} rolls. Rows: rolls 1 and 2 (${pangkat(sisiDadu, lemparanBaris)} = ${baris}). Columns: rolls 3 and 4 (${kolom}). ${angka(semesta)} outcomes in all, with 6 always listed last.`}
        </p>
        <div className="mx-auto w-full max-w-[22rem]">
          <svg viewBox={`-1 -1 ${kolom + 2} ${baris + 2}`} className="block w-full" role="img" aria-label={lang === 'id' ? `Persegi ${baris} × ${kolom} berisi ${angka(semesta)} hasil` : `A ${baris} × ${kolom} square of ${angka(semesta)} outcomes`}>
            <rect
              x={0}
              y={0}
              width={kolom}
              height={baris}
              className={`transition-[fill] duration-700 motion-reduce:transition-none ${warnai ? 'fill-amber-200 dark:fill-amber-900/70' : 'fill-slate-100 dark:fill-slate-800'}`}
            />
            <rect
              data-persegi-tanpa={tanpa}
              x={0}
              y={0}
              width={kolomTanpa}
              height={barisTanpa}
              className="fill-emerald-400 transition-transform duration-700 ease-out motion-reduce:transition-none dark:fill-emerald-600"
              style={{ transformOrigin: '0 0', transform: warnai ? 'scale(1)' : 'scale(0)' }}
            />
            {garisTipis.map((i) => (
              <g key={i}>
                {i <= kolom && (
                  <line x1={i} y1={0} x2={i} y2={baris} strokeWidth={i % sisiDadu === 0 ? 0.12 : 0.04} className="stroke-slate-400 dark:stroke-slate-600" />
                )}
                {i <= baris && (
                  <line x1={0} y1={i} x2={kolom} y2={i} strokeWidth={i % sisiDadu === 0 ? 0.12 : 0.04} className="stroke-slate-400 dark:stroke-slate-600" />
                )}
              </g>
            ))}
            {warnai && (
              <>
                <text x={kolomTanpa / 2} y={barisTanpa / 2} textAnchor="middle" dominantBaseline="central" fontSize={sisiPx * 0.09 * kolom} className="fill-emerald-950 font-bold transition-opacity delay-500 duration-500 starting:opacity-0 dark:fill-white">
                  {angka(tanpa)}
                </text>
                <text
                  x={(kolomTanpa + kolom) / 2}
                  y={(barisTanpa + baris) / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={sisiPx * 0.05 * kolom}
                  className="fill-amber-950 font-bold transition-opacity delay-500 duration-500 starting:opacity-0 dark:fill-amber-100"
                >
                  {angka(ada)}
                </text>
              </>
            )}
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300" aria-live="polite">
          {warnai ? (
            <>
              <span className="flex items-center gap-1">
                <span className="inline-block h-3 w-3 rounded-sm bg-emerald-400 dark:bg-emerald-600" />
                {lang === 'id' ? 'tidak ada 6' : 'no 6'}: <b className="tabular-nums">{angka(tanpa)}</b>
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block h-3 w-3 rounded-sm bg-amber-200 dark:bg-amber-900" />
                {lang === 'id' ? 'paling sedikit satu 6' : 'at least one 6'}: <b className="tabular-nums">{angka(ada)}</b>
              </span>
            </>
          ) : (
            <span>
              <b className="tabular-nums">{angka(semesta)}</b> {lang === 'id' ? 'hasil' : 'outcomes'}
            </span>
          )}
        </div>
      </PanggungPeraga>
    </div>
  )
}
