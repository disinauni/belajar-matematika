import { useEffect, useMemo, useState } from 'react'
import { buatSoalCocokIdentitas, semuaPasanganCocokIdentitas } from '../lib/identitas.js'
import type { PasanganIdentitas } from '../lib/identitas.js'
import { IlustrasiSituasi } from './IlustrasiSituasi.js'

/**
 * Instrumen COCOK kom.C09: situasi <-> verdict ("dibedakan/tidak" + cacah).
 * Klik-pasangkan, mirror mekanika CocokDaunExercise.tsx (C02) PERSIS --
 * duplikasi sengaja (presedan sama seperti StrukUrutanKursiExercise
 * menduplikasi StrukLangkahExercise), tipe pasangan beda (situasi/verdict,
 * bukan daun/deskripsi) jadi bukan reuse langsung.
 */
export interface CocokIdentitasExerciseProps {
  readonly pasangan: readonly PasanganIdentitas[]
  readonly seed?: number
  readonly onSelesai?: () => void
  readonly lang?: 'id' | 'en'
}

export function CocokIdentitasExercise({ pasangan, seed = 1, onSelesai, lang = 'id' }: CocokIdentitasExerciseProps) {
  const soal = useMemo(() => buatSoalCocokIdentitas(pasangan, seed), [pasangan, seed])

  const [pilihanSituasi, setPilihanSituasi] = useState<string | null>(null)
  const [pilihanVerdict, setPilihanVerdict] = useState<string | null>(null)
  const [terkunci, setTerkunci] = useState<Set<string>>(new Set())
  const [salah, setSalah] = useState<{ situasi: string; verdict: string } | null>(null)

  const selesai = semuaPasanganCocokIdentitas(pasangan, terkunci)

  useEffect(() => {
    if (selesai) onSelesai?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selesai])

  function pilihSituasi(id: string) {
    if (terkunci.has(id)) return
    setPilihanSituasi(id)
    if (pilihanVerdict !== null) cobaCocokkan(id, pilihanVerdict)
  }

  function pilihVerdict(id: string) {
    if (terkunci.has(id)) return
    setPilihanVerdict(id)
    if (pilihanSituasi !== null) cobaCocokkan(pilihanSituasi, id)
  }

  function cobaCocokkan(idSituasi: string, idVerdict: string) {
    if (idSituasi === idVerdict) {
      setTerkunci((prev) => new Set(prev).add(idSituasi))
      setPilihanSituasi(null)
      setPilihanVerdict(null)
    } else {
      setSalah({ situasi: idSituasi, verdict: idVerdict })
      setTimeout(() => {
        setSalah(null)
        setPilihanSituasi(null)
        setPilihanVerdict(null)
      }, 600)
    }
  }

  return (
    <div className="rounded border border-slate-200 p-3 dark:border-slate-700" data-cocok-identitas-status={selesai ? 'selesai' : 'berjalan'}>
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {lang === 'id' ? 'Cocokkan situasi dengan hasilnya' : 'Match each situation to its verdict'}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {soal.situasi.map((kartu) => {
            const kunci = terkunci.has(kartu.id)
            const aktif = pilihanSituasi === kartu.id
            const isSalah = salah?.situasi === kartu.id
            return (
              <button
                key={kartu.id}
                type="button"
                disabled={kunci}
                onClick={() => pilihSituasi(kartu.id)}
                data-situasi={kartu.id}
                className={cardClass(kunci, aktif, isSalah)}
              >
                <IlustrasiSituasi id={kartu.id} />
                <span className="block">{kartu.teks}</span>
                {kunci && (
                  // Pilot panggung #76: hasil yang cocok menempel ke situasinya.
                  <span className="-mx-1 mt-1.5 block hyphens-auto rounded bg-emerald-600 px-1.5 py-1 text-[11px] font-semibold leading-snug text-white transition-all duration-500 ease-out motion-reduce:transition-none starting:-translate-x-3 starting:opacity-0">
                    ✓ {soal.verdict.find((v) => v.id === kartu.id)?.teks}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="space-y-1">
          {soal.verdict.map((kartu) => {
            const kunci = terkunci.has(kartu.id)
            const aktif = pilihanVerdict === kartu.id
            const isSalah = salah?.verdict === kartu.id
            return (
              <button
                key={kartu.id}
                type="button"
                disabled={kunci}
                onClick={() => pilihVerdict(kartu.id)}
                className={`${cardClass(kunci, aktif, isSalah)} ${kunci ? 'opacity-40' : ''} hyphens-auto transition-opacity duration-500`}
              >
                {kartu.teks}
              </button>
            )
          })}
        </div>
      </div>
      {selesai && (
        <div role="status" className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? 'Semua pasangan cocok.' : 'All pairs matched.'}
        </div>
      )}
    </div>
  )
}

function cardClass(kunci: boolean, aktif: boolean, isSalah: boolean): string {
  if (kunci) return 'w-full rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-left text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300'
  if (isSalah) return 'w-full rounded border border-red-400 bg-red-50 px-2.5 py-1.5 text-left text-sm text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300'
  if (aktif) return 'w-full rounded border border-blue-600 bg-blue-600 px-2.5 py-1.5 text-left text-sm font-medium text-white'
  return 'w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
}
