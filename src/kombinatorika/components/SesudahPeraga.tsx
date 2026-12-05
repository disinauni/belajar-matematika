/**
 * Prosa yang dulu menjadi pembuka lesson, dipindah ke sesudah peraga
 * (#80). Audit daya tarik menemukan pembuka ±200 kata menjelaskan konsep
 * sebelum pelajar sempat menebak; urutan panggung (tebak, coba, lihat)
 * kehilangan taruhannya. Lesson kini dibuka dengan satu pengait, dan
 * penjelasannya muncul di sini, setelah peraga selesai, ditulis sebagai
 * cerita tentang apa yang barusan terjadi.
 */
export function SesudahPeraga({ paragraf, lang = 'id' }: { readonly paragraf: readonly string[]; readonly lang?: 'id' | 'en' }) {
  return (
    <section
      data-sesudah-peraga
      className="mt-4 space-y-2 rounded-lg border-l-4 border-indigo-300 bg-white py-1 pl-4 pr-2 transition duration-500 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none dark:border-indigo-700 dark:bg-transparent"
    >
      <h4 className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
        {lang === 'id' ? 'Yang barusan terjadi' : 'What just happened'}
      </h4>
      {paragraf.map((p, i) => (
        <p key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {p}
        </p>
      ))}
    </section>
  )
}
