import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * Automated accessibility checks with axe-core (WCAG 2.1 A/AA rules).
 *
 * We fail the build on any `serious` or `critical` violation. (Automated tools
 * catch ~30–40% of issues; these specs complement, not replace, manual review.)
 */
function seriousViolations(results: Awaited<ReturnType<AxeBuilder['analyze']>>) {
  return results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
}

test.describe('accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('grid', { name: /guess grid/i })).toBeVisible();
  });

  test('main game screen has no serious axe violations', async ({ page }) => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(seriousViolations(results)).toEqual([]);
  });

  test('settings dialog has no serious axe violations', async ({ page }) => {
    await page.getByRole('button', { name: /settings/i }).click();
    await expect(page.getByRole('dialog', { name: /settings/i })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(seriousViolations(results)).toEqual([]);
  });

  test('high-contrast mode still passes', async ({ page }) => {
    await page.getByRole('button', { name: /settings/i }).click();
    await page.getByRole('button', { name: /high contrast/i }).click();
    await page.keyboard.press('Escape');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(seriousViolations(results)).toEqual([]);
  });
});
