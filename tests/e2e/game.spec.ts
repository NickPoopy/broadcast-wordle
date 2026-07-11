import { expect, test } from '@playwright/test';

/**
 * End-to-end happy paths, run against the production preview build so they
 * exercise exactly what ships.
 */
test.describe('Broadcast Wordle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait past the "Syncing…" hydration splash.
    await expect(page.getByRole('grid', { name: /guess grid/i })).toBeVisible();
  });

  test('loads with the expected title and controls', async ({ page }) => {
    await expect(page).toHaveTitle(/Broadcast Wordle/i);
    await expect(page.getByRole('button', { name: 'Enter' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Backspace' })).toBeVisible();
  });

  test('accepts a valid guess and scores the row', async ({ page }) => {
    for (const ch of 'CRANE') {
      await page.getByRole('button', { name: ch, exact: true }).click();
    }
    await page.getByRole('button', { name: 'Enter' }).click();

    // Every submitted tile is scored with one of the three outcomes.
    await expect(page.getByLabel(/(correct|wrong position|not in word)/).first()).toBeVisible();
  });

  test('rejects a non-word with a message', async ({ page }) => {
    for (const ch of 'ZZZZZ') {
      await page.getByRole('button', { name: ch, exact: true }).click();
    }
    await page.getByRole('button', { name: 'Enter' }).click();
    await expect(page.getByRole('status')).toContainText(/not in word list/i);
  });

  test('opens and closes the help dialog', async ({ page }) => {
    await page.getByRole('button', { name: /how to play/i }).click();
    await expect(page.getByRole('dialog', { name: /how to play/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: /how to play/i })).toBeHidden();
  });

  test('switches game mode', async ({ page }) => {
    await page.getByRole('button', { name: 'Practice', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Practice', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
