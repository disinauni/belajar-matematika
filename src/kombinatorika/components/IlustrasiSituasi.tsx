/**
 * Ilustrasi kecil situasi COCOK kom.C09 (pilot panggung #76). Yang
 * digambar hanya KEADAANNYA (siapa/apa, ke mana), tidak pernah susunan-
 * susunannya: menggambar keenam cara duduk sama dengan membocorkan
 * jawaban. Benda yang identik digambar persis sama; benda yang berbeda
 * diberi warna berbeda, karena keputusan "dapat dibedakan" adalah inti
 * soalnya. Tanpa teks di dalam gambar, jadi tak perlu diterjemahkan.
 */
const ORANG = ['#f97316', '#8b5cf6', '#10b981'] as const
const garis = 'stroke-slate-600 dark:stroke-slate-300'

function Orang({ x, warna }: { x: number; warna: string }) {
  return (
    <g>
      <circle cx={x} cy="8" r="4" fill={warna} />
      <path d={`M${x - 5} 20 Q${x} 10 ${x + 5} 20 Z`} fill={warna} />
    </g>
  )
}

function Kursi({ x }: { x: number }) {
  return <path d={`M${x - 5} 26 h10 M${x - 5} 26 v8 M${x + 5} 26 v8 M${x - 5} 26 v-6`} fill="none" strokeWidth="1.5" className={garis} />
}

function Kotak({ x, warna }: { x: number; warna: string }) {
  return <rect x={x - 6} y="24" width="12" height="10" rx="1.5" fill="none" stroke={warna} strokeWidth="2" />
}

function Kado({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 5} y="26" width="10" height="8" rx="1" fill="#ec4899" />
      <rect x={x - 1} y="26" width="2" height="8" fill="#fde68a" />
    </g>
  )
}

function Panah() {
  return <path d="M58 22 h6 m-2 -2 l2 2 l-2 2" fill="none" strokeWidth="1.2" className={garis} />
}

export function IlustrasiSituasi({ id }: { id: string }) {
  let isi: JSX.Element | null = null
  if (id === 'orang-kursi')
    isi = (
      <>
        {[12, 30, 48].map((x, i) => <Orang key={x} x={x} warna={ORANG[i]!} />)}
        <Panah />
        {[76, 94, 112].map((x) => <Kursi key={x} x={x} />)}
      </>
    )
  else if (id === 'bola-kotak')
    isi = (
      <>
        {[12, 30, 48].map((x) => <circle key={x} cx={x} cy="14" r="6" fill="#94a3b8" />)}
        <Panah />
        {[76, 94, 112].map((x, i) => <Kotak key={x} x={x} warna={ORANG[i]!} />)}
      </>
    )
  else if (id === 'kelereng-kantong')
    isi = (
      <>
        {['#ef4444', '#3b82f6', '#22c55e'].map((w, i) => <circle key={w} cx={12 + i * 18} cy="14" r="6" fill={w} />)}
        <Panah />
        {[80, 108].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 10} 16 v12 q0 6 10 6 q10 0 10 -6 v-12`} fill="none" strokeWidth="1.5" className={garis} />
            <path d={i === 0 ? `M${x + 3} 24 h-6 m2 -2 l-2 2 l2 2` : `M${x - 3} 24 h6 m-2 -2 l2 2 l-2 2`} fill="none" strokeWidth="1.2" className={garis} />
          </g>
        ))}
      </>
    )
  else if (id === 'kado-orang')
    isi = (
      <>
        {[18, 40].map((x) => <Kado key={x} x={x} />)}
        <Panah />
        {[76, 94, 112].map((x, i) => <Orang key={x} x={x} warna={ORANG[i]!} />)}
      </>
    )
  if (!isi) return null
  return (
    <svg viewBox="0 0 124 38" className="mb-1.5 h-11 w-auto max-w-full" aria-hidden="true">
      {isi}
    </svg>
  )
}
