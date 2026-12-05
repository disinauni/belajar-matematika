import { test, expect } from '@playwright/test'

// ── Smoke tests — verify the main pages are reachable and render content ──

test.describe('Home page', () => {
  test('loads and shows hero section', async ({ page }) => {
    await page.goto('/id')
    // judul persis nama situs, bukan "Belajar Matematika | Belajar Matematika"
    await expect(page).toHaveTitle('Belajar Matematika')
    await expect(page.locator('main h1').first()).toBeVisible()
  })

  test('EN version loads', async ({ page }) => {
    await page.goto('/en')
    await expect(page).toHaveTitle(/Learn Mathematics/)
  })

  test('skip-to-content link is present', async ({ page }) => {
    await page.goto('/id')
    const skipLink = page.locator('a[href="#main-content"]')
    await expect(skipLink).toHaveCount(1)
  })
})

test.describe('Curriculum page', () => {
  test('shows all 5 units', async ({ page }) => {
    await page.goto('/id/curriculum')
    await expect(page.locator('main h1').first()).toBeVisible()
    // unit-1 sampai unit-5 tercantum; baru unit-1 dan unit-2 yang terbuka
    const unitCards = page.locator('[data-unit-card]')
    await expect(unitCards).toHaveCount(5)
  })
})

test.describe('Lesson page', () => {
  test('first lesson loads with its exercise', async ({ page }) => {
    await page.goto('/id/learn/unit-1/01-mencacah-sistematis')
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('[data-exercise-id="c01-kemeja-celana"]')).toBeVisible()
  })

  test('breadcrumb navigation is present', async ({ page }) => {
    await page.goto('/id/learn/unit-1/01-mencacah-sistematis')
    await expect(page.locator('nav').filter({ hasText: 'Kurikulum' }).first()).toBeVisible()
  })

  test('mark complete button exists', async ({ page }) => {
    await page.goto('/id/learn/unit-1/01-mencacah-sistematis')
    await expect(page.getByRole('button', { name: /Tandai Selesai/i })).toBeVisible()
  })

  test('exercise is interactive after hydration (list grows)', async ({ page }) => {
    await page.goto('/id/learn/unit-1/01-mencacah-sistematis', { waitUntil: 'networkidle' })
    const ex = page.locator('[data-exercise-id="c01-kemeja-celana"]')
    // Panggung: lemari terkunci sampai pelajar menebak.
    const tambah = ex.getByRole('button', { name: 'Tambah ke Daftar' })
    await expect(tambah).toBeDisabled()
    await ex.locator('[data-tebak="6"]').click()
    await tambah.click()
    await ex.getByRole('button', { name: 'Aku Yakin Sudah Lengkap!' }).click()
    await expect(ex.getByRole('alert')).toContainText('1 percobaan')
  })

  test('EN lesson renders the English exercise', async ({ page }) => {
    await page.goto('/en/learn/unit-1/08-komplemen', { waitUntil: 'networkidle' })
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('[data-exercise-id="c08-komplemen"]')).toContainText('at least one')
  })

  test('every open lesson exists in both languages', async ({ page }) => {
    const slugs = [
      'unit-1/01-mencacah-sistematis', 'unit-1/02-diagram-pohon', 'unit-1/03-aturan-perkalian', 'unit-1/04-aturan-penjumlahan',
      'unit-1/05-kali-atau-tambah', 'unit-1/06-dengan-tanpa-pengembalian', 'unit-1/07-batasan', 'unit-1/08-komplemen',
      'unit-2/09-objek-identitas', 'unit-2/10-urutan-penting', 'unit-2/11-permutasi', 'unit-2/12-faktorial-rekursif',
      'unit-2/13-permutasi-r', 'unit-2/14-kombinasi', 'unit-2/15-simetri', 'unit-2/16-objek-identik',
      'unit-3/17-dua-cara', 'unit-3/18-bijeksi', 'unit-3/19-cacah-berlebih', 'unit-3/20-pascal',
      'unit-3/21-dua-bukti', 'unit-3/22-binomial', 'unit-3/23-inklusi-eksklusi', 'unit-3/24-sarang-merpati',
      'unit-4/25-bintang-sekat', 'unit-4/26-empat-kasus', 'unit-4/27-melingkar', 'unit-4/28-strategi',
      'unit-4/29-tangga', 'unit-4/30-grid', 'unit-4/31-ledakan', 'unit-4/32-ruang-cari',
      'unit-5/33-berpeluang-sama', 'unit-5/34-rasio', 'unit-5/35-objek-sama', 'unit-5/36-sebaran-binomial',
      'unit-5/37-orde-besaran', 'unit-5/38-himpunan-bagian', 'unit-5/39-binomial-luar', 'unit-5/40-satu-bilangan',
    ]
    for (const lang of ['id', 'en']) {
      for (const slug of slugs) {
        const res = await page.goto(`/${lang}/learn/${slug}`)
        expect(res?.status(), `${lang}/${slug}`).toBe(200)
      }
    }
  })
})

test.describe('Progress page', () => {
  test('loads correctly', async ({ page }) => {
    await page.goto('/id/progress')
    await expect(page).not.toHaveTitle(/404/)
    await expect(page.locator('main h1').first()).toBeVisible()
  })
})

test.describe('Navigation', () => {
  test('header nav links are present', async ({ page }) => {
    await page.goto('/id')
    await expect(page.locator('header').getByRole('link', { name: 'Kurikulum' })).toBeVisible()
    await expect(page.locator('header').getByRole('link', { name: 'Progres' })).toBeVisible()
  })

  test('language toggle switches to EN', async ({ page }) => {
    await page.goto('/id')
    await page.getByRole('link', { name: /Switch to English/i }).click()
    await expect(page).toHaveURL(/\/en/)
  })

  test('404 page for unknown route', async ({ page }) => {
    const response = await page.goto('/id/halaman-tidak-ada-sama-sekali')
    expect(response?.status()).toBe(404)
  })
})

test.describe('SEO', () => {
  test('canonical link is present', async ({ page }) => {
    await page.goto('/id/curriculum')
    const canonical = page.locator('link[rel="canonical"]')
    await expect(canonical).toHaveCount(1)
    const href = await canonical.getAttribute('href')
    expect(href).toContain('/id/curriculum')
  })

  test('og:title meta is present', async ({ page }) => {
    await page.goto('/id')
    const ogTitle = page.locator('meta[property="og:title"]')
    await expect(ogTitle).toHaveCount(1)
  })

  test('manifest link is present', async ({ page }) => {
    await page.goto('/id')
    const manifest = page.locator('link[rel="manifest"]')
    await expect(manifest).toHaveCount(1)
  })
})
