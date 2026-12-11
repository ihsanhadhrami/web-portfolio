import { test, expect } from '@playwright/test';

test.describe('Background page', () => {
  test('"More about me" in the home About section leads here', async ({
    page,
  }) => {
    await page.goto('/#about');
    await page
      .locator('#about')
      .getByRole('link', { name: /More about me/ })
      .click();
    await expect(page).toHaveURL(/\/about\/background$/);
    await expect(
      page.getByRole('heading', { name: 'Certifications', exact: true }),
    ).toBeVisible();
  });

  test('"Back to About" returns to the home About section', async ({
    page,
  }) => {
    await page.goto('/about/background');
    await page.getByRole('link', { name: 'Back to About' }).click();
    await expect(page).toHaveURL(/\/#about$/);
    await expect(
      page.getByRole('heading', { name: 'Automations that do the work.' }),
    ).toBeInViewport();
  });

  test('the old /about URL redirects to the home About section', async ({
    page,
  }) => {
    await page.goto('/about');
    await expect(page).toHaveURL(/\/#about$/);
    await expect(
      page.getByRole('heading', { name: 'Automations that do the work.' }),
    ).toBeInViewport();
  });

  test('every certificate opens full size and closes again', async ({
    page,
  }) => {
    await page.goto('/about/background');
    const buttons = page.getByRole('button', { name: /^View certificate:/ });
    await expect(buttons).toHaveCount(6);

    await buttons.first().click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('img', { name: /certificate, issued by/ }),
    ).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);

    await buttons.nth(1).click();
    await page
      .locator('dialog[open]')
      .getByRole('button', { name: 'Close' })
      .click();
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('certificates with a public record link to their verification pages', async ({
    page,
  }) => {
    await page.goto('/about/background');
    const verifyLinks = page.getByRole('link', { name: 'Verify' });
    await expect(verifyLinks).toHaveCount(3);
    for (const link of await verifyLinks.all()) {
      await expect(link).toHaveAttribute(
        'href',
        /^https:\/\/(coursera\.org\/verify\/|www\.credly\.com\/badges\/)/,
      );
    }
  });
});
