/**
 * Gambar kemeja dan celana bersama untuk lesson yang memakai daftar C01
 * (kemeja Merah/Biru x celana Hitam/Coklat/Abu-abu): C01-C03 dan peraga
 * C09. Urutan warna sama dengan urutan opsi kategori di content/c01;
 * kemeja indeks 2 (Hijau) adalah kemeja tambahan C03.
 */
export const WARNA_KEMEJA = ['#ef4444', '#3b82f6', '#22c55e'] as const
export const WARNA_CELANA = ['#1f2937', '#92400e', '#9ca3af'] as const
export const KEMEJA_POLOS = '#f1f5f9'

const GARIS = 'stroke-slate-700 dark:stroke-slate-300'
const JALUR_KEMEJA = 'M18 6 L24 4 Q30 9 36 4 L42 6 L54 14 L49 22 L44 19 L44 36 L16 36 L16 19 L11 22 L6 14 Z'
const JALUR_CELANA = 'M17 37 L43 37 L45 68 L33 68 L30 47 L27 68 L15 68 Z'

function IsiKemeja({ kemeja, polos }: { kemeja: number; polos: boolean }) {
  return (
    <path
      d={JALUR_KEMEJA}
      style={{ fill: polos ? KEMEJA_POLOS : WARNA_KEMEJA[kemeja], transition: 'fill 500ms ease' }}
      strokeWidth="1.2"
      strokeDasharray={polos ? '3 2' : undefined}
      className={`${GARIS} motion-reduce:[transition:none]`}
    />
  )
}

/** Satu pasang pakaian: kemeja di atas celana. */
export function Pakaian({ kemeja, celana, polos = false, className = 'h-16 w-14' }: { kemeja: number; celana: number; polos?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 60 70" className={className} aria-hidden="true">
      <IsiKemeja kemeja={kemeja} polos={polos} />
      <path d={JALUR_CELANA} fill={WARNA_CELANA[celana]} strokeWidth="1.2" className={GARIS} />
    </svg>
  )
}

/** Kemeja saja, untuk lemari. */
export function Kemeja({ kemeja, className = 'h-10 w-12' }: { kemeja: number; className?: string }) {
  return (
    <svg viewBox="4 2 52 36" className={className} aria-hidden="true">
      <IsiKemeja kemeja={kemeja} polos={false} />
    </svg>
  )
}

/** Celana saja, untuk lemari. */
export function Celana({ celana, className = 'h-10 w-8' }: { celana: number; className?: string }) {
  return (
    <svg viewBox="13 35 34 35" className={className} aria-hidden="true">
      <path d={JALUR_CELANA} fill={WARNA_CELANA[celana]} strokeWidth="1.2" className={GARIS} />
    </svg>
  )
}
