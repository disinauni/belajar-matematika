import type { PohonAkar, PohonCabang, PohonDaun, PohonNode } from './pohon.js'
import type { Kombinasi } from './types.js'

/**
 * Domain kom.C06: seperti percabangan.ts (C05), pohon di sini dikarang
 * LANGSUNG (bukan lewat bangunPohon) -- bangunPohon mengasumsikan opsi per
 * level TETAP terlepas dari jalur yang sudah ditempuh; domain "tanpa
 * pengembalian" justru butuh sebaliknya: opsi level L+1 bergantung PERSIS
 * pada apa yang sudah terpilih di jalur ini sampai level L.
 */
export interface Pengambilan {
  readonly n: number
  readonly k: number
}

const KOMBINASI_KOSONG: Kombinasi = []

function labelBola(i: number): string {
  return `Bola ${i}`
}

function jumlahDaunAnak(anak: readonly PohonNode[]): number {
  return anak.reduce((acc, a) => acc + (a.kind === 'daun' ? 1 : a.jumlahDaun), 0)
}

/** n^k -- setiap pengambilan independen, pool selalu penuh kembali. */
export function hitungDenganPengembalian(p: Pengambilan): number {
  return Math.pow(p.n, p.k)
}

/**
 * n*(n-1)*...*(n-k+1). 0 kalau k > n (tak mungkin mengambil lebih banyak
 * dari yang tersedia tanpa pengembalian) -- TIDAK melempar exception,
 * konsisten disiplin repo ini.
 */
export function hitungTanpaPengembalian(p: Pengambilan): number {
  if (p.k > p.n) return 0
  let hasil = 1
  for (let i = 0; i < p.k; i++) hasil *= p.n - i
  return hasil
}

/**
 * Setiap level punya PERSIS n cabang, apa pun jalur sebelumnya -- pool
 * selalu penuh. Label daun memuat SELURUH urutan pengambilan (mis.
 * "Bola 1, Bola 1"), bukan cuma pengambilan terakhir -- pelajaran sama
 * dari percabangan.ts (C05): label harus cukup informatif dibaca sendiri.
 */
export function bangunPohonDenganPengembalian(p: Pengambilan): PohonAkar {
  const anak = anakDengan(p.n, p.k, 0, [])
  return { kind: 'akar', anak, jumlahDaun: jumlahDaunAnak(anak) }
}

function anakDengan(n: number, k: number, level: number, jejak: readonly number[]): PohonNode[] {
  if (k <= 0) return []
  const isLast = level === k - 1
  const hasil: PohonNode[] = []
  for (let i = 1; i <= n; i++) {
    const jejakBaru = [...jejak, i]
    if (isLast) {
      const daun: PohonDaun = { kind: 'daun', kombinasi: KOMBINASI_KOSONG, label: jejakBaru.map(labelBola).join(', ') }
      hasil.push(daun)
    } else {
      const anakLevel = anakDengan(n, k, level + 1, jejakBaru)
      const cabang: PohonCabang = {
        kind: 'cabang',
        level,
        labelKategori: `Ambil ke-${level + 1}`,
        labelOpsi: labelBola(i),
        anak: anakLevel,
        jumlahDaun: jumlahDaunAnak(anakLevel),
      }
      hasil.push(cabang)
    }
  }
  return hasil
}

/**
 * Level L+1 mengecualikan seluruh angka yang sudah muncul di JALUR ini
 * sampai level L (bukan pengurang global) -- inilah alasan bangunPohon()
 * tak terpakai (lihat komentar modul). Kalau k > n, seluruh jalur mati
 * sebelum mencapai kedalaman k -- akarnya kembali { anak: [], jumlahDaun: 0 },
 * bukan crash atau daun setengah-jadi.
 */
export function bangunPohonTanpaPengembalian(p: Pengambilan): PohonAkar {
  const anak = anakTanpa(p.n, p.k, 0, [])
  return { kind: 'akar', anak, jumlahDaun: jumlahDaunAnak(anak) }
}

function anakTanpa(n: number, k: number, level: number, jejak: readonly number[]): PohonNode[] {
  if (k <= 0) return []
  const isLast = level === k - 1
  const hasil: PohonNode[] = []
  for (let i = 1; i <= n; i++) {
    if (jejak.includes(i)) continue
    const jejakBaru = [...jejak, i]
    if (isLast) {
      const daun: PohonDaun = { kind: 'daun', kombinasi: KOMBINASI_KOSONG, label: jejakBaru.map(labelBola).join(', ') }
      hasil.push(daun)
    } else {
      const anakLevel = anakTanpa(n, k, level + 1, jejakBaru)
      // Jalur mati (pool habis sebelum kedalaman k tercapai, k > n) --
      // pangkas cabang ini sepenuhnya, bukan simpan cabang ber-anak kosong.
      if (anakLevel.length === 0) continue
      const cabang: PohonCabang = {
        kind: 'cabang',
        level,
        labelKategori: `Ambil ke-${level + 1}`,
        labelOpsi: labelBola(i),
        anak: anakLevel,
        jumlahDaun: jumlahDaunAnak(anakLevel),
      }
      hasil.push(cabang)
    }
  }
  return hasil
}

export interface HasilUjiTuntas {
  readonly semuaBerbeda: boolean
  readonly diuji: number
  readonly contohSama?: number
}

/**
 * Instrumen DRAG (cakupan: tuntas) yang diwajibkan V7 (lihat README) untuk
 * klaim "n^k dan n(n-1)...(n-k+1) selalu mencacah himpunan berbeda, untuk k
 * tetap dan n=1..batasN". TIDAK di-hardcode true -- k=1 adalah kasus
 * degenerate yang justru SELALU sama untuk semua n (n^1 = n, produk 1 suku
 * juga n), dipakai sebagai guard "fungsi ini benar-benar menguji, bukan
 * cuma mengklaim" (lihat test).
 */
export function ujiKesetaraanTuntas(k: number, batasN: number): HasilUjiTuntas {
  for (let n = 1; n <= batasN; n++) {
    const dengan = hitungDenganPengembalian({ n, k })
    const tanpa = hitungTanpaPengembalian({ n, k })
    if (dengan === tanpa) return { semuaBerbeda: false, diuji: n, contohSama: n }
  }
  return { semuaBerbeda: true, diuji: batasN }
}
