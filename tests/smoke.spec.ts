import { expect, test } from '@playwright/test';

test.describe('Smoke QA', () => {
  test('renders cleanly, loads all images and videos, zero console errors and zero dashes', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    const res = await page.goto('/');
    expect(res?.status()).toBe(200);

    await expect(page).toHaveTitle(/DIAMOND PRIVÉ/);

    for (const id of ['#top', '#collection', '#guide-4c', '#spotlight', '#process', '#craft', '#faq', '#concierge']) {
      await expect(page.locator(id)).toBeVisible();
    }

    // Force eager loading check on all images
    const imgStates = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      imgs.forEach((img) => img.setAttribute('loading', 'eager'));
      await Promise.all(
        imgs.map(
          (img) =>
            new Promise<void>((resolve) => {
              if (img.complete) return resolve();
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
              setTimeout(resolve, 4000);
            })
        )
      );
      return imgs.map((i) => ({ src: i.getAttribute('src'), width: i.naturalWidth }));
    });
    expect(imgStates.length).toBeGreaterThanOrEqual(11);
    for (const st of imgStates) {
      expect(st.width, `Broken image: ${st.src}`).toBeGreaterThan(0);
    }

    // Check embedded videos, sound toggle, and HyperFrames player
    await expect(page.getByTestId('hero-video')).toBeVisible();
    await expect(page.getByTestId('hero-sound-toggle')).toBeVisible();
    await expect(page.getByTestId('showcase-video')).toBeVisible();
    await expect(page.getByTestId('hyperframes-crest')).toBeVisible();

    const bodyText = await page.evaluate(() => document.body.innerText);
    expect(bodyText).not.toMatch(/[—–]/);

    // Overflow check desktop 1440x900
    await page.setViewportSize({ width: 1440, height: 900 });
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(desktopOverflow).toBe(false);

    // Overflow check mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);

    expect(errors).toEqual([]);
  });
});
