import { useState } from 'react'
import { periksaStrukIdentitas } from '../lib/kunci-identitas.js'
import type { Cakupan, StatusStrukIdentitas } from '../lib/kunci-identitas.js'

/**
 * Instrumen STRUK kom.C35 -- korpus: "menyatakan SATU keputusan
 * identitas untuk keduanya sekaligus". Siswa melengkapi pernyataan tiga
 * bagian; urutan boleh mana saja (keduanya sah), tapi cakupan harus
 * "keduanya" dan identitas harus "menurut nama" (C33).
 */
const PESAN: Record<Exclude<StatusStrukIdentitas, 'benar'>, string> = {
  cakupan: 'Keputusan yang hanya berlaku untuk satu bagian adalah persis cara kesalahan ini terjadi: pembilang dan penyebut diputuskan terpisah, dan tidak ada yang memaksa keduanya sepakat.',
  jenis: 'Konsisten, tapi menurut jenis saja ruangnya tidak berpeluang sama (C33). Keputusan yang sah harus konsisten DAN berpeluang sama.',
}

const PESAN_EN: Record<Exclude<StatusStrukIdentitas, 'benar'>, string> = {
  cakupan: 'A decision that holds for only one part is exactly how this mistake happens: the numerator and the denominator are decided separately, and nothing forces them to agree.',
  jenis: 'Consistent, but by kind alone the space is not equally likely (C33). A valid decision has to be consistent AND equally likely.',
}

/** Teks opsi yang tampil; atribut data-struk-id tetap memakai teks Indonesia. */
const OPSI_EN: Record<string, string> = {
  nama: 'name',
  'jenis (putri/putra)': 'kind (girl/boy)',
  'tak berurut': 'unordered',
  berurut: 'ordered',
  pembilang: 'the numerator',
  penyebut: 'the denominator',
  'pembilang dan penyebut sekaligus': 'the numerator and the denominator together',
}

export function StrukIdentitasExercise({ onSelesai, lang = 'id' }: { onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [nama, setNama] = useState<boolean | null>(null)
  const [urut, setUrut] = useState<boolean | null>(null)
  const [cakupan, setCakupan] = useState<Cakupan | null>(null)
  const [status, setStatus] = useState<StatusStrukIdentitas | null>(null)
  const benar = status === 'benar'
  const pil = (aktif: boolean) => `rounded border px-2 py-0.5 text-sm ${aktif ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'}`
  const baris = <T,>(judul: string, data: string, opsi: readonly [T, string][], nilai: T | null, set: (v: T) => void) => (
    <div className="flex flex-wrap items-center gap-1">
      <span className="w-40 text-xs text-slate-500">{judul}</span>
      {opsi.map(([v, t]) => (
        <button key={t} type="button" data-struk-id={`${data}-${t}`} disabled={benar} className={pil(nilai === v)} onClick={() => { set(v); setStatus(null) }}>
          {lang === 'id' ? t : (OPSI_EN[t] ?? t)}
        </button>
      ))}
    </div>
  )
  return (
    <div data-struk-identitas-status={benar ? 'selesai' : 'belum'} data-struk-identitas-hasil={status ?? ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? 'Lengkapi pernyataan untuk P(keduanya putri): "Saya mencacah pilihan dua siswa, dibedakan menurut ___, secara ___, dan keputusan ini berlaku untuk ___."' : 'Complete the statement for P(both are girls): "I count the choices of two students, told apart by ___, in a way that is ___, and this decision applies to ___."'}
      </p>
      <div className="space-y-1">
        {baris(lang === 'id' ? 'siswa dibedakan menurut' : 'students told apart by', 'id', [[true, 'nama'], [false, 'jenis (putri/putra)']] as const, nama, setNama)}
        {baris(lang === 'id' ? 'pilihan dicacah secara' : 'choices counted as', 'urut', [[false, 'tak berurut'], [true, 'berurut']] as const, urut, setUrut)}
        {baris(lang === 'id' ? 'keputusan berlaku untuk' : 'decision applies to', 'cakupan', [['pembilang', 'pembilang'], ['penyebut', 'penyebut'], ['keduanya', 'pembilang dan penyebut sekaligus']] as const, cakupan, setCakupan)}
      </div>
      <button
        type="button"
        disabled={benar || nama === null || urut === null || cakupan === null}
        onClick={() => {
          if (nama === null || cakupan === null) return
          const s = periksaStrukIdentitas(nama, cakupan)
          setStatus(s)
          if (s === 'benar') onSelesai?.()
        }}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {lang === 'id' ? 'Periksa' : 'Check'}
      </button>
      {status && status !== 'benar' && (
        <div role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">{(lang === 'id' ? PESAN : PESAN_EN)[status]}</div>
      )}
      {benar && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
          {lang === 'id' ? `Tepat — ${urut ? '6/20' : '3/10'}. ${urut ? 'Tak berurut' : 'Berurut'} juga sah; yang tidak boleh adalah memutuskannya dua kali.` : `Right: ${urut ? '6/20' : '3/10'}. ${urut ? 'Unordered' : 'Ordered'} is valid too; what is not allowed is making the decision twice.`}
        </div>
      )}
    </div>
  )
}
