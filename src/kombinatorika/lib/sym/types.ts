/**
 * Tipe SYM multivariabel -- DITULIS ULANG (bukan disalin) dari
 * input-ekspresi/src/lib/types.ts. Di sana domain_uji milik satu peubah;
 * kombinatorika butuh beberapa peubah yang saling terkait (0 <= k <= n,
 * kom.C21) atau bebas (a, b real, kom.C22). Mode himpunan-berparameter
 * tidak disalin -- tak ada node kombinatorika yang memakainya.
 */

export type DomainUji =
  | { readonly kind: 'interval'; readonly min: number; readonly max: number }
  | { readonly kind: 'discrete'; readonly values: readonly number[] }

/** Kendala antar-peubah. Saat ini cukup satu bentuk: kiri <= kanan (mis. k <= n). */
export interface KendalaUrut {
  readonly kind: 'kurang-sama'
  readonly kiri: string
  readonly kanan: string
}

/**
 * Titik kritis: penetapan sebagian peubah; nilainya bilangan atau NAMA
 * peubah lain -- {k: 0} dan {k: 'n'} untuk korpus "titik_kritis: [k = 0, k = n]".
 */
export type TitikKritis = Readonly<Record<string, number | string>>

export interface ExpectedExpression {
  readonly mode: 'ekspresi'
  readonly answerKey: string
  /** WAJIB, per peubah. Peubah di jawaban yang tak punya domain = jawaban ditolak. */
  readonly domainUji: Readonly<Record<string, DomainUji>>
  readonly kendala?: readonly KendalaUrut[]
  readonly titikKritis?: readonly TitikKritis[]
  readonly sampleCount?: number
  readonly tolerance?: number
  readonly seed?: number
}

export type FailureReason =
  | 'parse-error-input'
  | 'parse-error-key'
  | 'form-mismatch'
  | 'invalid-domain'
  | 'peubah-asing'
  | 'not-equivalent-at-sample'
  | 'undefined-mismatch'
  | 'equation-not-equivalent'

export interface CheckResult {
  readonly correct: boolean
  readonly reason?: FailureReason
  readonly detail?: string
  /** Titik tempat jawaban gagal, untuk umpan balik ("pada n=4, k=0 ..."). */
  readonly titikGagal?: Readonly<Record<string, number>>
  readonly samplesChecked?: number
}
