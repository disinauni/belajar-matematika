import type { Language } from '@/types/lesson'

// ============================================================
// UI STRINGS — semua text statis di UI
// ============================================================

export const uiStrings = {
  id: {
    meta: {
      siteTitle: 'Belajar Matematika',
      siteDescription: 'Belajar matematika dari nol prasyarat, lewat peraga interaktif yang bisa kamu sentuh. Gratis, tanpa akun, dalam Bahasa Indonesia dan Inggris.',
      ogTitle: 'Belajar Matematika — Dari Nol Prasyarat',
    },
    nav: {
      home: 'Beranda',
      curriculum: 'Kurikulum',
      progress: 'Progres',
      about: 'Tentang',
      toggleMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
    },
    lesson: {
      next: 'Selanjutnya',
      previous: 'Sebelumnya',
      backToCurriculum: 'Kembali ke Kurikulum',
      backToUnit: 'Kembali ke Unit',
      estimatedTime: '{time} menit',
      objectives: 'Tujuan Pembelajaran',
      tableOfContents: 'Daftar Isi',
      markComplete: 'Tandai Selesai',
      completed: 'Selesai',
      startLesson: 'Mulai Pelajaran',
    },
    progress: {
      overall: 'Progres Keseluruhan',
      lessonsCompleted: '{count} dari {total} pelajaran selesai',
      unitProgress: 'Unit {unit}',
      unitComplete: '🏆 Unit {unit} selesai!',
      allComplete: '🎓 Selamat! Kamu sudah menyelesaikan semua unit yang tersedia!',
      continueLearning: 'Lanjutkan Belajar',
      startLearning: 'Mulai Belajar',
    },
    curriculum: {
      title: 'Kurikulum Kombinatorika',
      subtitle: 'Satu rantai utuh: dari mendaftar satu per satu sampai C(n, 2)',
      totalTime: 'Total ~{hours} jam',
      unitN: 'Unit {n}',
      lessons: '{n} pelajaran',
      startUnit: 'Mulai Unit',
      continueUnit: 'Lanjutkan',
      reviewUnit: 'Ulangi',
      comingSoon: 'Segera Hadir',
      project: 'Penutup Unit',
      prerequisites: 'Prasyarat:',
    },
    home: {
      hero: {
        title: 'Belajar Matematika',
        subtitle: 'Mulai dari nol prasyarat, untuk siapa saja',
        description: 'Belajar matematika lewat peraga yang bisa kamu sentuh: susun daftar, tumbuhkan pohon pilihan, geser saklar, lalu periksa sendiri apakah jawabanmu benar. Gratis, tanpa akun, tanpa syarat usia.',
        cta: 'Mulai Belajar',
        ctaSecondary: 'Lihat Kurikulum',
      },
      features: {
        interactive: {
          title: 'Peraga Interaktif',
          description: 'Setiap konsep dibangun lewat peraga yang kamu ubah sendiri, bukan rumus yang dihafal.',
        },
        bilingual: {
          title: 'Dua Bahasa',
          description: 'Seluruh pelajaran tersedia dalam Bahasa Indonesia dan Bahasa Inggris.',
        },
        progressive: {
          title: 'Bertahap',
          description: 'Mengikuti graf prasyarat: setiap pelajaran hanya memakai apa yang sudah kamu bangun sebelumnya.',
        },
        free: {
          title: 'Gratis',
          description: 'Semua konten gratis. Tidak perlu akun. Progres tersimpan di browsermu.',
        },
      },
    },
    about: {
      title: 'Tentang Belajar Matematika',
      description: 'Platform belajar matematika gratis, mulai dari nol prasyarat, untuk siapa saja yang mau belajar.',
    },
    errors: {
      lessonNotFound: 'Pelajaran tidak ditemukan.',
      unitNotFound: 'Unit tidak ditemukan.',
      translationMissing: 'Pelajaran ini belum tersedia dalam Bahasa Inggris.',
      tryInIndonesian: 'Coba dalam Bahasa Indonesia',
      pageNotFound: 'Halaman tidak ditemukan.',
      backToHome: 'Kembali ke Beranda',
    },
    footer: {
      madeWith: 'Dibuat dengan ❤️ untuk pelajar Indonesia',
      openSource: 'Open Source',
      reportIssue: 'Laporkan Masalah',
    },
    language: {
      switch: 'English',
      current: 'Indonesia',
    },
    theme: {
      toggleLight: 'Mode Terang',
      toggleDark: 'Mode Gelap',
    },
    infoBox: {
      tip: 'Tips',
      warning: 'Perhatian',
      error: 'Error',
      fun: 'Fun Fact',
      note: 'Catatan',
    },
  },
  en: {
    meta: {
      siteTitle: 'Learn Mathematics',
      siteDescription: 'Learn mathematics from zero prerequisites, through interactive displays you can touch. Free, no account, in English and Indonesian.',
      ogTitle: 'Learn Mathematics — From Zero Prerequisites',
    },
    nav: {
      home: 'Home',
      curriculum: 'Curriculum',
      progress: 'Progress',
      about: 'About',
      toggleMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    lesson: {
      next: 'Next',
      previous: 'Previous',
      backToCurriculum: 'Back to Curriculum',
      backToUnit: 'Back to Unit',
      estimatedTime: '{time} minutes',
      objectives: 'Learning Objectives',
      tableOfContents: 'Table of Contents',
      markComplete: 'Mark Complete',
      completed: '✓ Completed',
      startLesson: 'Start Lesson',
    },
    progress: {
      overall: 'Overall Progress',
      lessonsCompleted: '{count} of {total} lessons completed',
      unitProgress: 'Unit {unit}',
      unitComplete: '🏆 Unit {unit} complete!',
      allComplete: '🎓 Congratulations! You have completed all available units!',
      continueLearning: 'Continue Learning',
      startLearning: 'Start Learning',
    },
    curriculum: {
      title: 'Combinatorics Curriculum',
      subtitle: 'One complete chain: from listing one by one to C(n, 2)',
      totalTime: 'Total ~{hours} hours',
      unitN: 'Unit {n}',
      lessons: '{n} lessons',
      startUnit: 'Start Unit',
      continueUnit: 'Continue',
      reviewUnit: 'Review',
      comingSoon: 'Coming Soon',
      project: 'Unit Closer',
      prerequisites: 'Prerequisites:',
    },
    home: {
      hero: {
        title: 'Learn Mathematics',
        subtitle: 'From zero prerequisites, for anyone',
        description: 'Learn mathematics through displays you can touch: build lists, grow trees of choices, flip switches, then check for yourself whether your answer is right. Free, no account, no age requirement.',
        cta: 'Start Learning',
        ctaSecondary: 'View Curriculum',
      },
      features: {
        interactive: {
          title: 'Interactive Displays',
          description: 'Every concept is built through a display you change yourself, not a formula to memorise.',
        },
        bilingual: {
          title: 'Two Languages',
          description: 'Every lesson is available in English and Indonesian.',
        },
        progressive: {
          title: 'Step by Step',
          description: 'Follows a prerequisite graph: each lesson only uses what you have already built.',
        },
        free: {
          title: 'Free',
          description: 'All content is free. No account needed. Your progress is saved in your browser.',
        },
      },
    },
    about: {
      title: 'About Learn Mathematics',
      description: 'A free mathematics learning platform, starting from zero prerequisites, for anyone who wants to learn.',
    },
    errors: {
      lessonNotFound: 'Lesson not found.',
      unitNotFound: 'Unit not found.',
      translationMissing: 'This lesson is not yet available in English.',
      tryInIndonesian: 'Try in Indonesian',
      pageNotFound: 'Page not found.',
      backToHome: 'Back to Home',
    },
    footer: {
      madeWith: 'Made with ❤️ for Indonesian learners',
      openSource: 'Open Source',
      reportIssue: 'Report an Issue',
    },
    language: {
      switch: 'Indonesia',
      current: 'English',
    },
    theme: {
      toggleLight: 'Light Mode',
      toggleDark: 'Dark Mode',
    },
    infoBox: {
      tip: 'Tip',
      warning: 'Warning',
      error: 'Error',
      fun: 'Fun Fact',
      note: 'Note',
    },
  },
} as const

export type UIStrings = typeof uiStrings.id

// ============================================================
// HELPER FUNCTIONS
// ============================================================

export function t(lang: Language, path: string): string {
  const keys = path.split('.')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let value: any = uiStrings[lang]
  for (const key of keys) {
    value = value?.[key]
    if (value === undefined) {
      // fallback to id
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let fallback: any = uiStrings.id
      for (const k of path.split('.')) fallback = fallback?.[k]
      return fallback ?? path
    }
  }
  return typeof value === 'string' ? value : path
}

/**
 * Replace template variables in string
 * e.g. interpolate('{count} dari {total}', { count: 5, total: 10 })
 */
export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`))
}

/**
 * Get the opposite language
 */
export function getOtherLang(lang: Language): Language {
  return lang === 'id' ? 'en' : 'id'
}

/**
 * Get display name of language
 */
export function getLangName(lang: Language): string {
  return lang === 'id' ? 'Indonesia' : 'English'
}

/**
 * Detect preferred language from browser headers
 */
export function detectLanguage(acceptLanguage?: string): Language {
  if (!acceptLanguage) return 'id'
  const preferred = (acceptLanguage.split(',')[0] ?? '').trim().toLowerCase()
  if (preferred.startsWith('en')) return 'en'
  return 'id'
}
