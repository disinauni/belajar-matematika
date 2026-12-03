import { mulberry32 } from './rng.js'

/**
 * Domain kom.C11 -- "permutasi n objek berbeda = n!". Fungsi n! MANDIRI
 * PERTAMA di repo ini -- sebelumnya cuma ada helper privat tak-diekspor
 * di pembatasan.ts (dipakai internal untuk hitungTotalBerbatasan). n!
 * di sini adalah HASIL PENCACAHAN (pilihan yang menyusut tiap kursi
 * terisi), bukan operasi terpisah yang butuh alasan sendiri -- lihat
 * miskonsepsi #4 korpus.
 */

/** n! -- n<0 degenerate->0 (mirror hitungTanpaPengembalian), n=0->1 (konvensi dipakai TANPA dibuktikan; pembuktian rekursif 0!=1 domain C12). */
export function hitungFaktorial(n: number): number {
  if (n < 0) return 0
  let hasil = 1
  for (let i = 2; i <= n; i++) hasil *= i
  return hasil
}

/** [n, n-1, ..., 1] -- cacah pilihan tersisa tiap kursi, dipakai peraga (tampilan) dan STRUK (target derivasi). n<=0 -> []. */
export function urutanPilihanTersisa(n: number): readonly number[] {
  if (n <= 0) return []
  const hasil: number[] = []
  for (let i = n; i >= 1; i--) hasil.push(i)
  return hasil
}

/**
 * Instrumen STRUK kom.C11: menurunkan sendiri n! dari aturan perkalian
 * (klik cacah pilihan tersisa dalam urutan menurun yang benar), bukan
 * sekadar menyebutkan rumusnya. Duplikasi sengaja pola struk-langkah.ts
 * (presedan StrukUrutanKursiExercise kom.C07 menduplikasi, bukan reuse
 * langsung, demi nol risiko regresi ke modul yang sudah shipped).
 */
export interface LangkahFaktorial {
  readonly id: string
  readonly label: string
}

export function acakLangkahFaktorial(langkah: readonly LangkahFaktorial[], seed: number): readonly LangkahFaktorial[] {
  const rand = mulberry32(seed)
  const hasil = [...langkah]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as LangkahFaktorial
    hasil[i] = hasil[j] as LangkahFaktorial
    hasil[j] = tmp
  }
  return hasil
}

/** Exact match posisi-demi-posisi terhadap urutan id yang benar. */
export function periksaUrutanFaktorial(urutanKlik: readonly string[], langkahBenar: readonly LangkahFaktorial[]): boolean {
  if (urutanKlik.length !== langkahBenar.length) return false
  return urutanKlik.every((id, i) => id === langkahBenar[i]?.id)
}

/**
 * Domain kom.C12 -- "faktorial sebagai definisi rekursif; 0!=1 sebagai
 * konsekuensi". Rekursi GENUINE (base case eksplisit, bukan emergent dari
 * loop) -- pertama kali rekursi jadi POIN PEDAGOGIS TERLIHAT siswa di repo
 * ini (BUKAN klaim "rekursi pertama di repo": repo sudah punya rekursi
 * internal di bangunLevel/pohon.ts, anakUrutan/anakLengkap di pembatasan.ts,
 * anakDengan/anakTanpa di pengambilan.ts, rekursi() di susunan.ts -- semua
 * itu trik implementasi enumerasi/pohon, tak pernah disurfacekan sebagai
 * konsep ke siswa). Base case n=0->1 EKSPLISIT adalah "pemberhentian" yang
 * miskonsepsi #3 korpus bilang tak terlihat siswa -- di sini ia terlihat,
 * baris kode nyata, bukan cuma emergent dari hitungFaktorial's loop kosong.
 */
export function hitungFaktorialRekursif(n: number): number {
  if (n < 0) return 0
  if (n === 0) return 1
  return n * hitungFaktorialRekursif(n - 1)
}

/**
 * DRAG kom.C12 (cakupan: tuntas): uji relasi n! = n*(n-1)! untuk n=1..batasN,
 * MEMAKAI hitungFaktorial (bukan versi rekursif) di kedua sisi -- ini
 * MENGONFIRMASI relasi berlaku luas, BEDA dari STRUK yang genuinely
 * MENDERIVASI 0!=1 dari fakta independen 1!=1. Bahasa "diuji"/"dikonfirmasi",
 * bukan "membuktikan" -- hitungFaktorial(0) sudah =1 secara emergent dari
 * loop yang tak pernah jalan di n=0, bukan hasil derivasi fungsi ini.
 *
 * Catatan: relasi ini TAK PERNAH gagal untuk hitungFaktorial manapun -- ini
 * klaim teorema, bukan pencarian-kebetulan seperti ujiKesetaraanTuntas
 * (pengambilan.ts, kom.C06). Nol jalur contohGagal tereksekusi dalam
 * praktik; tetap dipertahankan strukturnya untuk transparansi hasil.
 */
export interface HasilUjiRekursif {
  readonly semuaBenar: boolean
  readonly diuji: number
  readonly contohGagal?: number
}

export function ujiRelasiRekursifTuntas(batasN: number): HasilUjiRekursif {
  for (let n = 1; n <= batasN; n++) {
    if (hitungFaktorial(n) !== n * hitungFaktorial(n - 1)) {
      return { semuaBenar: false, diuji: n, contohGagal: n }
    }
  }
  return { semuaBenar: true, diuji: batasN }
}

/**
 * Instrumen STRUK kom.C12: menurunkan 0!=1 dari aturan rekursifnya (4
 * langkah, lihat c12-definisi-rekursif.ts). DUPLIKASI SENGAJA dari
 * LangkahFaktorial/acakLangkahFaktorial/periksaUrutanFaktorial (kom.C11
 * di atas) -- BUKAN reuse langsung. Presedan repo (cocok-daun.ts ->
 * struk-langkah.ts -> pembatasan.ts's acakKursi -> faktorial.ts's
 * acakLangkahFaktorial, diulang 4x) mengharuskan duplikasi utilitas
 * shuffle-STRUK meski tipenya sudah generik {id,label} -- genericity BUKAN
 * alasan reuse di repo ini, "nol risiko regresi ke modul yang sudah
 * shipped" yang jadi alasan konsisten tiap kali.
 */
export interface LangkahDerivasi {
  readonly id: string
  readonly label: string
}

export function acakLangkahDerivasi(langkah: readonly LangkahDerivasi[], seed: number): readonly LangkahDerivasi[] {
  const rand = mulberry32(seed)
  const hasil = [...langkah]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as LangkahDerivasi
    hasil[i] = hasil[j] as LangkahDerivasi
    hasil[j] = tmp
  }
  return hasil
}

/** Exact match posisi-demi-posisi terhadap urutan id yang benar. */
export function periksaUrutanDerivasi(urutanKlik: readonly string[], langkahBenar: readonly LangkahDerivasi[]): boolean {
  if (urutanKlik.length !== langkahBenar.length) return false
  return urutanKlik.every((id, i) => id === langkahBenar[i]?.id)
}

/**
 * Domain kom.C13 -- "permutasi r dari n". P(n,r) di sini adalah aturan
 * perkalian C11 yang BERHENTI setelah r kursi: n(n-1)...(n-r+1), tepat r
 * faktor. Bentuk n!/(n-r)! cuma cara ringkas menulis hasil kali yang sama
 * (miskonsepsi #1 korpus: rumus dihafal tanpa dilihat bahwa faktornya ada
 * r buah). r=n BUKAN kasus khusus: (n-n)! = 0! = 1 dari C12.
 */

/** [n, n-1, ..., n-r+1] -- tepat r faktor. r<=0 atau r>n -> [] (degenerate, tak pernah throw). */
export function faktorTurun(n: number, r: number): readonly number[] {
  if (r <= 0 || r > n) return []
  const hasil: number[] = []
  for (let i = 0; i < r; i++) hasil.push(n - i)
  return hasil
}

/** P(n,r) lewat hasil kali faktorTurun. r=0 -> 1 (satu cara: tak menempatkan apa pun), r<0 atau r>n -> 0. */
export function hitungPermutasiR(n: number, r: number): number {
  if (r < 0 || r > n) return 0
  return faktorTurun(n, r).reduce((acc, v) => acc * v, 1)
}

/**
 * STRUK fase 1 kom.C13: siswa mengklik faktor dari bank n..1 dan berhenti
 * sendiri. Status dibedakan karena "cacah faktor bukan r" adalah persis
 * miskonsepsi yang ingin ditangkap -- umpan baliknya boleh menyebut
 * cacahnya tanpa membocorkan faktor mana yang benar.
 */
export type StatusFaktorTurun = 'benar' | 'cacah-salah' | 'urutan-salah'

export function periksaFaktorTurun(klik: readonly number[], n: number, r: number): StatusFaktorTurun {
  if (klik.length !== r) return 'cacah-salah'
  const benar = faktorTurun(n, r)
  return klik.every((v, i) => v === benar[i]) ? 'benar' : 'urutan-salah'
}

/**
 * STRUK fase 2 kom.C13: memilih bentuk faktorial pembilang/penyebut. Penyebut
 * dimodelkan sebagai daftar faktorial yang dikalikan supaya distraktor
 * kontaminasi C14 (n!/(r!(n-r)!)) bisa diekspresikan, bukan cuma satu angka.
 */
export interface BentukFaktorial {
  readonly pembilang: number
  readonly penyebut: readonly number[]
}

export function periksaBentukFaktorial(bentuk: BentukFaktorial, n: number, r: number): boolean {
  return bentuk.pembilang === n && bentuk.penyebut.length === 1 && bentuk.penyebut[0] === n - r
}

/** Nilai sebuah BentukFaktorial -- dipakai test untuk memastikan tiap distraktor memang menghasilkan angka berbeda. */
export function nilaiBentukFaktorial(bentuk: BentukFaktorial): number {
  const penyebut = bentuk.penyebut.reduce((acc, k) => acc * hitungFaktorial(k), 1)
  return hitungFaktorial(bentuk.pembilang) / penyebut
}
