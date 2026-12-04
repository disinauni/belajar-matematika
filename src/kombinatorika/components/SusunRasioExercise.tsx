import { useState } from 'react'
import { cacahHimpunan, periksaRasio, teksSyarat } from '../lib/peluang-rasio.js'
import type { IdHimpunan, IdSyarat, StatusRasio } from '../lib/peluang-rasio.js'

/**
 * Instrumen STRUK kom.C34 -- korpus: "menyatakan pembilang dan penyebut
 * sebagai CACAH DUA HIMPUNAN YANG DINAMAI". Siswa memilih himpunan untuk
 * tiap slot (bukan angka). Dua susunan sah (tak berurut/tak berurut dan
 * berurut/berurut); setelah satu diterima, yang lain disebut -- benih C35.
 */
export const NAMA_HIMPUNAN: Record<IdHimpunan, (s: string) => string> = {
  'tak-syarat': (s) => `pasangan tak berurut yang ${s}`,
  'tak-semua': () => 'semua pasangan tak berurut',
  'urut-syarat': (s) => `urutan (pertama, kedua) yang ${s}`,
  'urut-semua': () => 'semua urutan (pertama, kedua)',
}

const NAMA_HIMPUNAN_EN: Record<IdHimpunan, (s: string) => string> = {
  'tak-syarat': (s) => `unordered pairs in which ${s}`,
  'tak-semua': () => 'all unordered pairs',
  'urut-syarat': (s) => `orders (first, second) in which ${s}`,
  'urut-semua': () => 'all orders (first, second)',
}
const URUT: readonly IdHimpunan[] = ['urut-syarat', 'tak-semua', 'tak-syarat', 'urut-semua']
const PESAN: Record<Exclude<StatusRasio, 'benar'>, string> = {
  'tak-sepadan': 'Pembilang dan penyebutmu mencacah dua jenis benda yang berbeda — satu urutan, satu pasangan. Masing-masing cacah benar, tapi rasionya tidak bermakna. Lihat: hasilnya tetap bilangan wajar, jadi tidak ada yang memperingatkanmu.',
  terbalik: 'Penyebut harus seluruh semesta, pembilang bagiannya. Kalau terbalik, peluangnya lebih dari 1 — dan itu bukan "hampir pasti", itu bukti salah cacah.',
  'bukan-semesta': 'Salah satu slot bukan himpunan yang tepat: pembilang = yang memenuhi, penyebut = SEMUA hasil berpeluang sama.',
}

const PESAN_EN: Record<Exclude<StatusRasio, 'benar'>, string> = {
  'tak-sepadan': 'Your numerator and denominator count two different kinds of object: one counts orders, the other pairs. Each count is right, but the ratio means nothing. Notice that the result is still a reasonable-looking number, so nothing warns you.',
  terbalik: 'The denominator has to be the whole space and the numerator a part of it. Flip them and the probability is more than 1, which is not "almost certain": it is proof of a miscount.',
  'bukan-semesta': 'One of the slots is not the right set: numerator = the outcomes that satisfy the event, denominator = ALL the equally likely outcomes.',
}

export function SusunRasioExercise({ syarat, onSelesai, lang = 'id' }: { syarat: IdSyarat; onSelesai?: () => void; lang?: 'id' | 'en' }) {
  const [atas, setAtas] = useState<IdHimpunan | null>(null)
  const [bawah, setBawah] = useState<IdHimpunan | null>(null)
  const [status, setStatus] = useState<StatusRasio | null>(null)
  const benar = status === 'benar'
  const teks = teksSyarat(syarat, lang)
  const nama = lang === 'id' ? NAMA_HIMPUNAN : NAMA_HIMPUNAN_EN
  const kolom = (judul: string, nilai: IdHimpunan | null, set: (h: IdHimpunan) => void, slot: string) => (
    <div className="space-y-1">
      <div className="text-xs text-slate-500">{judul}</div>
      {URUT.map((h) => (
        <button
          key={h}
          type="button"
          data-slot={`${slot}-${h}`}
          disabled={benar}
          onClick={() => { set(h); setStatus(null) }}
          className={`block w-full rounded border px-2 py-1 text-left text-sm ${nilai === h ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' : 'border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200'}`}
        >
          {nama[h](teks)}
        </button>
      ))}
    </div>
  )
  return (
    <div data-struk-rasio-status={benar ? 'selesai' : 'belum'} data-struk-rasio-hasil={status ?? ''}>
      <p className="mb-2 text-sm text-slate-700 dark:text-slate-300">
        {lang === 'id' ? `Tulis P(${teks}) sebagai banyak anggota satu himpunan dibagi banyak anggota himpunan lain. Pilih himpunannya dengan NAMA — angkanya menyusul.` : `Write P(${teks}) as the number of members of one set divided by the number of members of another. Choose the sets by NAME; the numbers come later.`}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {kolom(lang === 'id' ? 'Pembilang: banyak …' : 'Numerator: the number of …', atas, setAtas, 'atas')}
        {kolom(lang === 'id' ? 'Penyebut: banyak …' : 'Denominator: the number of …', bawah, setBawah, 'bawah')}
      </div>
      <button
        type="button"
        disabled={benar || !atas || !bawah}
        onClick={() => {
          if (!atas || !bawah) return
          const s = periksaRasio(atas, bawah)
          setStatus(s)
          if (s === 'benar') onSelesai?.()
        }}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {lang === 'id' ? 'Periksa' : 'Check'}
      </button>
      {status && status !== 'benar' && atas && bawah && (
        <div role="alert" className="mt-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {(lang === 'id' ? PESAN : PESAN_EN)[status]} ({cacahHimpunan(atas, syarat)} / {cacahHimpunan(bawah, syarat)})
        </div>
      )}
      {benar && atas && bawah && (
        <div role="status" className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300" data-rasio-struk={`${cacahHimpunan(atas, syarat)}/${cacahHimpunan(bawah, syarat)}`}>
          {lang === 'id'
            ? `Tepat: ${cacahHimpunan(atas, syarat)} / ${cacahHimpunan(bawah, syarat)}. Ada susunan sah lain — ${atas.startsWith('urut') ? 'dengan pasangan tak berurut di KEDUA slot: 3 / 10' : 'dengan urutan di KEDUA slot: 6 / 20'} — dan hasilnya sama. Yang wajib bukan "berurut" atau "tak berurut", melainkan SAMA di atas dan di bawah.`
            : `Right: ${cacahHimpunan(atas, syarat)} / ${cacahHimpunan(bawah, syarat)}. There is another valid arrangement, ${atas.startsWith('urut') ? 'with unordered pairs in BOTH slots: 3 / 10' : 'with orders in BOTH slots: 6 / 20'}, and it gives the same result. What is required is not "ordered" or "unordered" but the SAME choice on top and underneath.`}
        </div>
      )}
    </div>
  )
}
