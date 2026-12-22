import { expect, test } from '@playwright/test';

test.describe('pietrobondioli.com.br smoke suite', () => {
  test('core routes and an article load with zero errors and loaded images', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Local preview does not run Cloudflare Pages Functions for /api/claps
        if (text.includes('/api/claps/')) return;
        errors.push(`console.error: ${text}`);
      }
    });

    await page.goto('/en/');
    await expect(page.getByRole('heading', { level: 1, name: 'Pietro Bondioli' })).toBeVisible();

    await page.goto('/en/projects');
    await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
    await expect(page.getByRole('link', { name: /quati\.cc/i })).toBeVisible();

    await page.goto('/en/about');
    await expect(page.getByRole('heading', { level: 1, name: 'About' })).toBeVisible();
    const aboutImages = page.locator('main img');
    const aboutImgCount = await aboutImages.count();
    expect(aboutImgCount).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < aboutImgCount; i += 1) {
      const img = aboutImages.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveJSProperty('complete', true);
      const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);
    }

    await page.goto('/en/articles');
    await expect(page.getByRole('heading', { level: 1, name: 'Articles' })).toBeVisible();
    const firstArticleLink = page.locator('main ul a[href^="/en/articles/"]').first();
    await expect(firstArticleLink).toBeVisible();
    await firstArticleLink.click();

    await expect(page).toHaveURL(/\/en\/articles\/.+/);
    await expect(page.locator('article header h1')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('language switching EN -> PT -> ES updates routes and copy', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.getByRole('heading', { level: 2, name: 'Selected Projects' })).toBeVisible();

    const langGroup = page.locator('aside [role="group"][aria-label="Language switcher"]');
    await langGroup.getByRole('link', { name: 'PT' }).click();
    await expect(page).toHaveURL(/\/pt\/$/);
    await expect(
      page.getByRole('heading', { level: 2, name: 'Projetos Selecionados' })
    ).toBeVisible();

    await langGroup.getByRole('link', { name: 'ES' }).click();
    await expect(page).toHaveURL(/\/es\/$/);
    await expect(
      page.getByRole('heading', { level: 2, name: 'Proyectos Seleccionados' })
    ).toBeVisible();
  });

  test('theme toggle flips html theme class and persists across reload', async ({ page }) => {
    await page.goto('/en/');
    const html = page.locator('html');
    const wasDark = await html.evaluate((el) => el.classList.contains('dark'));

    await page.locator('aside button[data-theme-toggle]').click();
    await expect.poll(() => html.evaluate((el) => el.classList.contains('dark'))).toBe(!wasDark);

    await page.reload();
    await expect.poll(() => html.evaluate((el) => el.classList.contains('dark'))).toBe(!wasDark);
  });

  test('Cmd/Ctrl+K command palette opens, filters articles, and closes on Escape', async ({
    page,
  }) => {
    await page.goto('/en/');
    await page.waitForLoadState('networkidle');
    await page.keyboard.press('ControlOrMeta+k');

    const dialog = page.getByRole('dialog', { name: 'Command palette' });
    await expect(dialog).toBeVisible();

    const input = dialog.locator('input');
    await input.fill('CORS');
    await expect(dialog.getByText(/CORS/i).first()).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('interactive tech-stack filter highlights matching entries', async ({ page }) => {
    await page.goto('/en/');
    const goButton = page.getByRole('button', { name: 'Go', exact: true });
    await goButton.scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    await goButton.click();
    await expect(goButton).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('Randonamer').first()).toBeVisible();

    const dockerButton = page.getByRole('button', { name: 'Docker', exact: true });
    await dockerButton.click();
    await expect(dockerButton).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('link', { name: /docker/i }).first()).toBeVisible();
  });
});
