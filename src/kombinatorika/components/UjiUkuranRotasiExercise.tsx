import { useState } from 'react'
import { BATAS_MELINGKAR, ujiUkuranTuntas } from '../lib/melingkar.js'
import type { HasilUjiUkuran, KlaimUkuran } from '../lib/melingkar.js'

/**
 * Instrumen DRAG (cakupan: tuntas) kom.C27 -- korpus: klaim "tiap kelompok
 * rotasi berukuran n". Dua bagian: meja (rotasi) dan kalung (rotasi +
 * balik). Klaim "2" (miskonsepsi #2: "dibagi 2 selalu") dan "n-1"
 * (rumus (n-1)! dibaca sebagai ukuran kelompok) ditolak dengan contoh.
 */
const KLAIM: readonly KlaimUkuran[] = ['n-1', 'n', '2', '2n']
type Mode = 'meja' | 'kalung'

export function UjiUkuranRotasiExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [hasil, setHasil] = useState<Partial<Record<`${Mode}-${KlaimUkuran}`, HasilUjiUkuran>>>({})
  const lolos = (m: Mode) => KLAIM.some((k) => hasil[`${m}-${k}`]?.lolos)
  const selesai = lolos('meja') && lolos('kalung')
  const jalankan = (m: Mode, k: KlaimUkuran) => {
    const h = ujiUkuranTuntas(k, m === 'kalung')
    const baru = { ...hasil, [`${m}-${k}`]: h }
    setHasil(baru)
    const lolosBaru = (x: Mode) => KLAIM.some((kk) => baru[`${x}-${kk}`]?.lolos)
    if (!selesai && lolosBaru('meja') && lolosBaru('kalung')) onSelesai?.()
  }
  const bagian = (m: Mode, judul: string) => (
    <div data-uji-mode={m} data-lolos={String(lolos(m))} className="rounded border border-slate-200 p-2 dark:border-slate-700">
      <div className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">{judul}</div>
      <div className="flex flex-wrap gap-1">
        {KLAIM.map((k) => (
          <button key={k} type="button" data-uji-klaim={`${m}-${k}`} onClick={() => jalankan(m, k)} className="rounded border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200">
            {lang === 'id' ? `ukuran ${k}` : `size ${k}`}
          </button>
        ))}
      </div>
      {KLAIM.map((k) => {
        const h = hasil[`${m}-${k}`]
        if (!h) return null
        return (
          <p key={k} data-hasil-klaim={`${m}-${k}`} className={`mt-1 text-xs ${h.lolos ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
            {h.lolos
              ? lang === 'id'
                ? `"ukuran ${k}" lolos: ${h.susunanDiuji.toLocaleString('id-ID')} susunan (n = 3…${BATAS_MELINGKAR}) diperiksa, setiap kelompok tepat sebesar itu.`
                : `"size ${k}" passes: ${h.susunanDiuji.toLocaleString('en-US')} arrangements (n = 3…${BATAS_MELINGKAR}) checked, and every group is exactly that size.`
              : h.contoh &&
                (lang === 'id'
                  ? `"ukuran ${k}" gagal di n = ${h.contoh.n}: ada kelompok berisi ${h.contoh.ukuranAsli} susunan, bukan ${h.contoh.klaim}.`
                  : `"size ${k}" fails at n = ${h.contoh.n}: there is a group of ${h.contoh.ukuranAsli} arrangements, not ${h.contoh.klaim}.`)}
          </p>
        )
      })}
    </div>
  )
  return (
    <div data-drag-rotasi-status={selesai ? 'selesai' : 'belum'}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id'
          ? `Berapa susunan berderet dalam SATU kelompok? Pilih klaim untuk meja dan untuk kalung; mesin memeriksa setiap susunan untuk n = 3 sampai ${BATAS_MELINGKAR}.`
          : `How many row arrangements are in ONE group? Pick a claim for the table and one for the necklace; the machine checks every arrangement for n = 3 to ${BATAS_MELINGKAR}.`}
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {bagian('meja', lang === 'id' ? 'Meja (hanya diputar)' : 'Table (rotate only)')}
        {bagian('kalung', lang === 'id' ? 'Kalung (diputar dan dibalik)' : 'Necklace (rotate and flip)')}
      </div>
    </div>
  )
}
