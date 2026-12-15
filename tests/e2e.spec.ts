import { expect, test } from '@playwright/test';

test.describe('E2E Flows', () => {
  test('theme toggle persists across reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.getByTestId('theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  test('collection filters and piece modal open/close cleanly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-testid^="piece-card-"]')).toHaveCount(8);

    await page.getByTestId('filter-gemstones').click();
    await expect(page.locator('[data-testid^="piece-card-"]')).toHaveCount(2);

    await page.getByTestId('filter-all').click();
    await expect(page.locator('[data-testid^="piece-card-"]')).toHaveCount(8);

    await page.getByTestId('piece-card-solitaire-emerald-wg').click();
    await expect(page.getByTestId('piece-modal')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByTestId('piece-modal')).toBeHidden();
  });

  test('FAQ accordion toggles and concierge form validates and creates brief', async ({ page }) => {
    await page.goto('/');

    const trigger = page.getByTestId('faq-trigger-custom-photo');
    await trigger.click();
    await expect(page.getByTestId('faq-content-custom-photo')).toBeVisible();

    await page.getByTestId('concierge-submit').click();
    await expect(page.getByTestId('concierge-error')).toBeVisible();

    await page.getByTestId('concierge-notes').fill('Размер 16.5, ориентир 2 ct');
    await page.getByTestId('concierge-submit').click();
    await expect(page.getByTestId('concierge-error')).toBeHidden();
    await expect(page.getByTestId('concierge-result')).toContainText('Размер 16.5, ориентир 2 ct');
  });

  test('mobile drawer opens and closes on 390x844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByTestId('mobile-menu-button').click();
    await expect(page.getByTestId('mobile-menu')).toBeVisible();

    await page.getByTestId('mobile-menu-button').click();
    await expect(page.getByTestId('mobile-menu')).toBeHidden();
  });

  test('prefers-reduced-motion loads static crest fallback cleanly', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByText('Статичный режим')).toBeVisible();
  });
});
