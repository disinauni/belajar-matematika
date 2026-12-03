import type { PohonAkar, PohonCabang, PohonDaun, PohonNode } from './pohon.js'
import type { Kombinasi } from './types.js'
import { mulberry32 } from './rng.js'

/**
 * Domain kom.C07: skenario "1 orang dilarang dari 1 kursi", n orang/n
 * kursi. Seperti percabangan.ts (C05) & pengambilan.ts (C06), pohon
 * dikarang LANGSUNG -- bangunPohon() hard-wired ke opsi TETAP per level,
 * tak bisa mengekspresikan "opsi level berikutnya tergantung jalur DAN
 * kursi yang sedang diisi", apalagi cabang yang sengaja disimpan meski
 * terlarang (lihat bangunPohonUrutan).
 */
export interface Pembatasan {
  readonly orang: readonly string[]
  readonly kursi: readonly string[]
  readonly orangTerlarang: string
  readonly kursiTerlarang: string
}

const KOMBINASI_KOSONG: Kombinasi = []

function faktorial(n: number): number {
  let hasil = 1
  for (let i = 2; i <= n; i++) hasil *= i
  return hasil
}

/** n! - (n-1)! -- generalisasi formula "satu orang dikecualikan dari satu kursi tertentu". */
export function hitungTotalBerbatasan(p: Pembatasan): number {
  const n = p.orang.length
  return faktorial(n) - faktorial(n - 1)
}

function jumlahDaunAnak(anak: readonly PohonNode[]): number {
  return anak.reduce((acc, a) => {
    if (a.kind === 'daun') return acc + (a.terlarang ? 0 : 1)
    return acc + a.jumlahDaun
  }, 0)
}

function labelJejak(urutanKursi: readonly string[], jejak: readonly string[]): string {
  return jejak.map((nama, i) => `${urutanKursi[i]}: ${nama}`).join(', ')
}

/**
 * Dipakai PERAGA: pohon MENAMPILKAN cabang/daun terlarang (dashed,
 * jumlahDaun:0) di level kursiTerlarang, kapan pun orangTerlarang masih
 * ada di pool tersisa -- BUKAN cuma saat dia satu-satunya kandidat. Kalau
 * level kursiTerlarang adalah level TERAKHIR (kehabisan kursi), simpul
 * terlarangnya DAUN (konsisten konvensi "level terakhir selalu daun
 * langsung" -- lihat pengambilan.ts); kalau bukan level terakhir, simpul
 * terlarangnya CABANG dengan anak kosong.
 */
export function bangunPohonUrutan(p: Pembatasan, urutanKursi: readonly string[]): PohonAkar {
  const anak = anakUrutan(p, urutanKursi, 0, [])
  return { kind: 'akar', anak, jumlahDaun: jumlahDaunAnak(anak) }
}

function anakUrutan(p: Pembatasan, urutanKursi: readonly string[], level: number, jejak: readonly string[]): PohonNode[] {
  const n = p.orang.length
  if (level >= urutanKursi.length) return []
  const kursiIni = urutanKursi[level] as string
  const isLast = level === n - 1
  const isTerlarangStep = kursiIni === p.kursiTerlarang
  const sisaOrang = p.orang.filter((o) => !jejak.includes(o))

  const hasil: PohonNode[] = []
  for (const orang of sisaOrang) {
    const jejakBaru = [...jejak, orang]
    const terlarangDiSini = isTerlarangStep && orang === p.orangTerlarang

    if (isLast) {
      const daun: PohonDaun = {
        kind: 'daun',
        kombinasi: KOMBINASI_KOSONG,
        label: labelJejak(urutanKursi, jejakBaru),
        ...(terlarangDiSini ? { terlarang: true } : {}),
      }
      hasil.push(daun)
    } else if (terlarangDiSini) {
      const cabang: PohonCabang = {
        kind: 'cabang',
        level,
        labelKategori: kursiIni,
        labelOpsi: orang,
        anak: [],
        jumlahDaun: 0,
        terlarang: true,
      }
      hasil.push(cabang)
    } else {
      const anakLevel = anakUrutan(p, urutanKursi, level + 1, jejakBaru)
      const cabang: PohonCabang = {
        kind: 'cabang',
        level,
        labelKategori: kursiIni,
        labelOpsi: orang,
        anak: anakLevel,
        jumlahDaun: jumlahDaunAnak(anakLevel),
      }
      hasil.push(cabang)
    }
  }
  return hasil
}

/**
 * Dipakai MANIP: pohon permutasi PENUH n!, NOL kesadaran larangan (setiap
 * orang tersisa selalu ditawarkan, tidak ada yang ditandai). urutanKursi
 * SEBAIKNYA menempatkan kursiTerlarang di posisi BUKAN TERAKHIR -- kalau
 * di posisi terakhir, level terakhir jadi daun langsung (lihat
 * pengambilan.ts anakDengan), dan tidak ada cabang antara untuk dipotong
 * ("memotong cabang" korpus jadi cuma "menandai daun"). Tidak divalidasi
 * runtime (tak pernah throw, disiplin repo) -- salah pakai cuma
 * melemahkan instrumen, tidak merusak korektnesnya.
 */
export function bangunPohonLengkap(p: Pembatasan, urutanKursi: readonly string[]): PohonAkar {
  const anak = anakLengkap(p, urutanKursi, 0, [])
  return { kind: 'akar', anak, jumlahDaun: jumlahDaunAnak(anak) }
}

function anakLengkap(p: Pembatasan, urutanKursi: readonly string[], level: number, jejak: readonly string[]): PohonNode[] {
  const n = p.orang.length
  if (level >= urutanKursi.length) return []
  const kursiIni = urutanKursi[level] as string
  const isLast = level === n - 1
  const sisaOrang = p.orang.filter((o) => !jejak.includes(o))

  const hasil: PohonNode[] = []
  for (const orang of sisaOrang) {
    const jejakBaru = [...jejak, orang]
    if (isLast) {
      const daun: PohonDaun = { kind: 'daun', kombinasi: KOMBINASI_KOSONG, label: labelJejak(urutanKursi, jejakBaru) }
      hasil.push(daun)
    } else {
      const anakLevel = anakLengkap(p, urutanKursi, level + 1, jejakBaru)
      const cabang: PohonCabang = {
        kind: 'cabang',
        level,
        labelKategori: kursiIni,
        labelOpsi: orang,
        anak: anakLevel,
        jumlahDaun: jumlahDaunAnak(anakLevel),
      }
      hasil.push(cabang)
    }
  }
  return hasil
}

/** Satu instance cabang di level kursiTerlarang, hasil traversal bangunPohonLengkap. */
export interface TitikCabang {
  readonly pathKey: string
  readonly labelOpsi: string
  readonly terlarang: boolean
  readonly jumlahDaun: number
}

/**
 * Kumpulkan SEMUA cabang di level kursiTerlarang (via DFS atas pohon PENUH
 * bangunPohonLengkap), tandai mana yang terlarang. labelOpsi SENDIRIAN
 * cukup untuk menentukan terlarang (level sudah difilter) -- jejak
 * leluhur cuma untuk identitas klik UI (label yang sama bisa muncul >1
 * kali di jalur berbeda).
 */
export function kumpulkanCabangPadaLevel(pohon: PohonAkar, levelTerlarang: number, p: Pembatasan): readonly TitikCabang[] {
  const hasil: TitikCabang[] = []
  const jelajah = (nodes: readonly PohonNode[], jejakKey: string): void => {
    for (const node of nodes) {
      if (node.kind !== 'cabang') continue
      const pathKey = jejakKey === '' ? node.labelOpsi : `${jejakKey}>${node.labelOpsi}`
      if (node.level === levelTerlarang) {
        hasil.push({
          pathKey,
          labelOpsi: node.labelOpsi,
          terlarang: node.labelOpsi === p.orangTerlarang,
          jumlahDaun: node.jumlahDaun,
        })
      } else {
        jelajah(node.anak, pathKey)
      }
    }
  }
  jelajah(pohon.anak, '')
  return hasil
}

/**
 * "Benar" = tepat cabang terlarang yang ditandai, TIDAK LEBIH TIDAK KURANG
 * (menandai cabang sah sebagai terlarang juga salah, bukan cuma "boleh
 * kelebihan hati-hati"). Feedback CACAH SAJA (jumlahBenar/Total),
 * konsisten disiplin "jangan bocorkan yang mana" (checkKelengkapanTuntas,
 * periksaSortirHimpunan).
 */
export function periksaPemangkasan(
  titik: readonly TitikCabang[],
  ditandai: ReadonlySet<string>,
): { readonly jumlahBenar: number; readonly jumlahTotal: number; readonly semuaBenar: boolean } {
  let jumlahBenar = 0
  for (const t of titik) {
    if (ditandai.has(t.pathKey) === t.terlarang) jumlahBenar += 1
  }
  return { jumlahBenar, jumlahTotal: titik.length, semuaBenar: jumlahBenar === titik.length }
}

/** Instrumen STRUK: benar iff kursi pertama yang diisi == kursiTerlarang. */
export function periksaUrutanKursi(urutanKlik: readonly string[], p: Pembatasan): boolean {
  if (urutanKlik.length !== p.kursi.length) return false
  return urutanKlik[0] === p.kursiTerlarang
}

/**
 * Acak urutan TAMPIL kartu kursi, deterministik lewat seed -- pola
 * Fisher-Yates sama dengan acakLangkah() (struk-langkah.ts, C03) dan
 * acak() privat (cocok-daun.ts, C02) -- sengaja diduplikasi kecil di
 * sini (bukan diekstrak ke rng.ts bersama), demi nol risiko regresi ke
 * lesson lain yang sudah terverifikasi.
 */
export function acakKursi(kursi: readonly string[], seed: number): readonly string[] {
  const rand = mulberry32(seed)
  const hasil = [...kursi]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const tmp = hasil[i] as string
    hasil[i] = hasil[j] as string
    hasil[j] = tmp
  }
  return hasil
}

/** Jumlah simpul (cabang ATAU daun) bertanda terlarang:true di seluruh pohon -- dipakai peraga & test. */
export function hitungSimpulTerlarang(pohon: PohonAkar): number {
  const hitung = (nodes: readonly PohonNode[]): number =>
    nodes.reduce((acc, n) => {
      const diriTerlarang = n.terlarang ? 1 : 0
      return acc + diriTerlarang + (n.kind === 'cabang' ? hitung(n.anak) : 0)
    }, 0)
  return hitung(pohon.anak)
}
