/**
 * Fondasi dua bahasa (id/en) untuk situs belajar-matematika. Konten
 * Indonesia tetap sumber kebenaran; terjemahan Inggris ditulis di
 * src/content/en/ dan WAJIB `satisfies Terjemahan<typeof lessonCNN>`:
 *  - setiap string boleh berbeda (itu yang diterjemahkan);
 *  - bilangan, boolean, dan panjang setiap tuple (paragraf, petunjuk,
 *    opsi) HARUS sama persis -- angka jawaban dan banyaknya petunjuk
 *    tidak boleh berubah diam-diam saat menerjemahkan;
 *  - kunci objek harus sama, tidak boleh kurang atau lebih.
 */
export type Lang = 'id' | 'en'

export const SEMUA_LANG: readonly Lang[] = ['id', 'en']

export type Terjemahan<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Terjemahan<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: Terjemahan<T[K]> }
      : T

export const bacaLang = (nilai: string | null | undefined): Lang => (nilai === 'en' ? 'en' : 'id')
