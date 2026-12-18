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
    await expect(page.locator('[data-testid^="piece-card-"]')).toHaveCount(12);

    await page.getByTestId('filter-gemstones').click();
    await expect(page.locator('[data-testid^="piece-card-"]')).toHaveCount(5);

    await page.getByTestId('filter-all').click();
    await expect(page.locator('[data-testid^="piece-card-"]')).toHaveCount(12);

    await page.getByTestId('piece-card-white-pear-trilogy').click();
    await expect(page.getByTestId('piece-modal')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByTestId('piece-modal')).toBeHidden();
  });

  test('4C interactive guide tabs and hero sound toggle work cleanly', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('panel-4c-color')).toBeVisible();
    await page.getByTestId('tab-4c-carat').click();
    await expect(page.getByTestId('panel-4c-carat')).toBeVisible();
    await page.getByTestId('tab-4c-cut').click();
    await expect(page.getByTestId('panel-4c-cut')).toBeVisible();

    const soundBtn = page.getByTestId('hero-sound-toggle');
    await expect(soundBtn).toContainText('Включить звук');
    await soundBtn.click();
    await expect(soundBtn).toContainText('Звук включён');
  });

  test('FAQ accordion toggles and concierge form validates and includes engraving', async ({ page }) => {
    await page.goto('/');

    const trigger = page.getByTestId('faq-trigger-custom-photo');
    await trigger.click();
    await expect(page.getByTestId('faq-content-custom-photo')).toBeVisible();

    await page.getByTestId('concierge-submit').click();
    await expect(page.getByTestId('concierge-error')).toBeVisible();

    await page.getByTestId('concierge-engraving').fill('A & D 17.12');
    await page.getByTestId('concierge-notes').fill('Размер 16.5, ориентир 3 ct');
    await page.getByTestId('concierge-submit').click();
    await expect(page.getByTestId('concierge-error')).toBeHidden();
    await expect(page.getByTestId('concierge-result')).toContainText('Размер 16.5, ориентир 3 ct');
    await expect(page.getByTestId('concierge-result')).toContainText('A & D 17.12');
  });

  test('mobile drawer opens and closes on 390x844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByTestId('mobile-menu-button').click();
    await expect(page.getByTestId('mobile-menu')).toBeVisible();

    await page.getByTestId('mobile-menu-button').click();
    await expect(page.getByTestId('mobile-menu')).toBeHidden();
  });

  test('prefers-reduced-motion loads static fallbacks cleanly', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByText('Статичный режим')).toBeVisible();
    await expect(page.getByTestId('crystal-3d-fallback')).toBeVisible();
  });
});
