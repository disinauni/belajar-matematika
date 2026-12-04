import { useState } from 'react'
import { cacahKeputusan, labelHasil } from '../lib/kunci-identitas.js'
import { teksSyarat } from '../lib/peluang-rasio.js'
import type { Keputusan } from '../lib/kunci-identitas.js'
import { PeragaDaftarTersaring } from './PeragaDaftarTersaring.js'

/**
 * Peraga kom.C35 -- korpus: "peraga daftar tersaring C34 dengan saklar
 * identitas C09/C10 yang TERKUNCI BERSAMA -- mengubah keputusan untuk
 * penyebut mengubah penyaringan pembilang secara serentak. Kalau siswa
 * mencoba memisahkannya, komponen menolak dan menunjukkan alasannya."
 *
 * Satu state `Keputusan` untuk kedua bagian -- penguncian bukan aturan
 * tambahan, melainkan bentuk datanya: tidak ada tempat menyimpan dua
 * keputusan berbeda.
 */
export function PeragaKunciIdentitas({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const [k, setK] = useState<Keputusan>({ berurut: false, menurutNama: true })
  const [coba, setCoba] = useState<null | 'urutan' | 'identitas'>(null)
  const p = cacahKeputusan(k, 'pembilang')
  const q = cacahKeputusan(k, 'penyebut')
  const lain: Keputusan = coba === 'urutan' ? { ...k, berurut: !k.berurut } : { ...k, menurutNama: !k.menurutNama }
  const btn = (aktif: boolean) => `rounded border px-2 py-0.5 text-xs ${aktif ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300'}`
  const saklar = (bagian: string) => (
    <div className="rounded border border-slate-200 p-2 dark:border-slate-700" data-saklar-bagian={bagian}>
      <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">{bagian === 'pembilang' ? (lang === 'id' ? 'Pembilang' : 'Numerator') : lang === 'id' ? 'Penyebut' : 'Denominator'}</div>
      <div className="flex flex-wrap gap-1">
        <button type="button" data-saklar={`${bagian}-urutan`} className={btn(k.berurut)} onClick={() => { setK({ ...k, berurut: !k.berurut }); setCoba(null) }}>
          {lang === 'id' ? (k.berurut ? 'berurut' : 'tak berurut') : k.berurut ? 'ordered' : 'unordered'} (C10)
        </button>
        <button type="button" data-saklar={`${bagian}-identitas`} className={btn(!k.menurutNama)} onClick={() => { setK({ ...k, menurutNama: !k.menurutNama }); setCoba(null) }}>
          {lang === 'id' ? (k.menurutNama ? 'dibedakan menurut nama' : 'dibedakan menurut jenis') : k.menurutNama ? 'told apart by name' : 'told apart by kind'} (C09)
        </button>
      </div>
    </div>
  )
  return (
    <div data-peraga-kunci={`${k.berurut ? 'urut' : 'tak'}-${k.menurutNama ? 'nama' : 'jenis'}`} data-rasio-kunci={`${p}/${q}`}>
      <div className="mb-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {saklar('pembilang')}
        <div className="text-center text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300" data-kunci>{lang === 'id' ? '═ terkunci ═' : '═ locked ═'}</div>
        {saklar('penyebut')}
      </div>
      <div className="mb-2 flex flex-wrap gap-1 text-xs">
        <span className="text-slate-500">{lang === 'id' ? 'Coba pisahkan:' : 'Try to split:'}</span>
        <button type="button" data-coba-pisah="urutan" className={btn(false)} onClick={() => setCoba('urutan')}>{lang === 'id' ? 'ubah urutan pembilang saja' : 'change the numerator’s order only'}</button>
        <button type="button" data-coba-pisah="identitas" className={btn(false)} onClick={() => setCoba('identitas')}>{lang === 'id' ? 'ubah identitas pembilang saja' : 'change the numerator’s identity only'}</button>
      </div>
      {coba && (
        <div role="alert" data-tolak-pisah={coba} className="mb-2 rounded border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-200">
          {lang === 'id'
            ? `Ditolak. Pembilang adalah daftar penyebut yang disaring (C34) — ia tidak bisa mencacah jenis benda lain. Kalau dipaksa, hasilnya ${cacahKeputusan(lain, 'pembilang')}/${q}: ${cacahKeputusan(lain, 'pembilang')} ${lain.menurutNama ? (lain.berurut ? 'urutan' : 'pasangan') : 'kelompok jenis'} dibagi ${q} ${k.menurutNama ? (k.berurut ? 'urutan' : 'pasangan') : 'kelompok jenis'}. Dua cacah yang masing-masing benar, satu rasio yang tak bermakna.`
            : `Refused. The numerator is the denominator’s list, filtered (C34): it cannot count a different kind of object. Forced apart, the result would be ${cacahKeputusan(lain, 'pembilang')}/${q}: ${cacahKeputusan(lain, 'pembilang')} ${lain.menurutNama ? (lain.berurut ? 'orders' : 'pairs') : 'groups by kind'} divided by ${q} ${k.menurutNama ? (k.berurut ? 'orders' : 'pairs') : 'groups by kind'}. Two counts that are each correct, one ratio that means nothing.`}
        </div>
      )}
      {k.menurutNama ? (
        <PeragaDaftarTersaring key={String(k.berurut)} berurut={k.berurut} lang={lang} />
      ) : (
        <div className="rounded border border-slate-200 p-2 text-sm dark:border-slate-700" data-ruang-jenis={q}>
          <div className="mb-1 text-xs text-slate-500">{lang === 'id' ? `Semesta jika siswa hanya dibedakan menurut jenis: ${q}` : `The space if the students are told apart only by kind: ${q}`}</div>
          <div className="flex flex-wrap gap-1">
            {labelHasil(k, lang).map((l, i) => (
              <span key={l} className={`rounded border px-1.5 py-0.5 font-mono text-[11px] ${i === 0 ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200' : 'border-slate-200 text-slate-500 dark:border-slate-700'}`}>{l}</span>
            ))}
          </div>
          <p className="mt-2 text-sm text-slate-800 dark:text-slate-100">P({teksSyarat('dua-putri', lang)}) = <b>1</b> / <b>{q}</b>?</p>
          <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">
            {lang === 'id'
              ? `Konsisten — keputusannya sama di atas dan di bawah — tapi ruang ini tidak berpeluang sama (C33): {putri, putri} dicapai 3 pasangan nama, {putra, putra} hanya 1. Tandanya: berurut memberi 1/4, tak berurut 1/3 — dua keputusan yang konsisten tapi tidak saling sepakat. Bandingkan menurut nama: 3/10 dan 6/20 selalu sepakat.`
              : `Consistent, since the decision is the same on top and underneath, but this space is not equally likely (C33): {girl, girl} is reached by 3 pairs of names, {boy, boy} by only 1. The giveaway: ordered gives 1/4, unordered gives 1/3, two consistent decisions that do not agree with each other. Compare telling them apart by name: 3/10 and 6/20 always agree.`}
          </p>
        </div>
      )}
    </div>
  )
}
