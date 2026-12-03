import { useMemo } from 'react'
import katex from 'katex'

/**
 * Wrapper tipis di atas katex.renderToString -- dependency pertama di luar
 * React/Vite/Tailwind di repo ini, dipakai kom.C03 untuk menampilkan
 * ekspresi perkalian (mis. "2 \times 3 = 6") saat daftar "diringkas".
 * Cuma dukung ekspresi satu baris -- tidak perlu lebih untuk C03.
 */
export interface KatexExprProps {
  readonly expr: string
  readonly display?: boolean
}

export function KatexExpr({ expr, display = false }: KatexExprProps) {
  const html = useMemo(
    () => katex.renderToString(expr, { throwOnError: false, displayMode: display }),
    [expr, display],
  )
  // eslint-disable-next-line react/no-danger -- output berasal dari katex.renderToString, bukan input siswa
  return <span data-katex-expr dangerouslySetInnerHTML={{ __html: html }} />
}
