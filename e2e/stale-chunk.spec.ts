import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Recovery from stale chunks after a deploy. A tab opened before a deploy
 * asks for chunk names the new deploy no longer serves, and the SPA
 * fallback answers with index.html. These tests reproduce that by serving
 * HTML for the projects data chunk, then navigating client-side the way a
 * visitor would.
 */

const PROJECTS_CHUNK = /\/assets\/projects-[\w-]+\.js$/;

/**
 * Answers the projects chunk with index.html, as the SPA fallback does for
 * a chunk name the deploy no longer serves, for as long as `stale()` says.
 */
async function serveHtmlForProjectsChunk(page: Page, stale: () => boolean) {
  await page.route(PROJECTS_CHUNK, (route) =>
    stale()
      ? route.fulfill({
          status: 200,
          contentType: 'text/html',
          body: '<!doctype html><html><body></body></html>',
        })
      : route.continue(),
  );
}

async function openProjectsFromServices(page: Page, origin = '') {
  await page.goto(`${origin}/services`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  // Navigate client-side, as a link click would, so the chunk is fetched
  // by the already-running bundle.
  await page.evaluate(() => {
    window.history.pushState({}, '', '/projects');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
}

test('a stale chunk triggers one reload and the page then loads', async ({
  page,
}) => {
  const loads: string[] = [];
  page.on('load', () => loads.push(page.url()));
  // Stale until the page reloads: the reloaded document is the "new deploy".
  await serveHtmlForProjectsChunk(page, () => loads.length < 2);

  await openProjectsFromServices(page);

  await expect(
    page.getByRole('heading', { level: 1, name: /projects/i }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/projects$/);
  // The initial /services load, then exactly one recovery reload.
  expect(loads.filter((url) => url.endsWith('/projects'))).toHaveLength(1);
  await expect(page.getByText('Unexpected Application Error')).toHaveCount(0);
});

test('a chunk that keeps failing shows the friendly error page, without looping', async ({
  page,
}) => {
  const loads: string[] = [];
  page.on('load', () => loads.push(page.url()));
  await serveHtmlForProjectsChunk(page, () => true);

  await openProjectsFromServices(page);

  const alert = page.getByRole('alert');
  await expect(
    alert.getByRole('heading', { name: 'Something went wrong' }),
  ).toBeVisible();
  await expect(alert.getByRole('button', { name: 'Reload' })).toBeVisible();
  await expect(alert.getByRole('link', { name: 'Go home' })).toHaveAttribute(
    'href',
    '/',
  );
  await expect(page.getByText('Unexpected Application Error')).toHaveCount(0);

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(violations).toEqual([]);

  // Give a would-be reload loop time to show itself.
  await page.waitForTimeout(1500);
  expect(loads.filter((url) => url.endsWith('/projects'))).toHaveLength(1);
});

test('a missing asset is an uncached 404, not the app shell', async ({
  request,
}) => {
  const missing = await request.get('/assets/projects-missing0.js');
  expect(missing.status()).toBe(404);
  expect(missing.headers()['cache-control']).toBe('no-store');
  expect(missing.headers()['content-type']).not.toContain('text/html');

  // Client-side routes must still get the app shell.
  const route = await request.get('/projects');
  expect(route.status()).toBe(200);
  expect(route.headers()['content-type']).toContain('text/html');
});

/**
 * page.route() turns off the browser's HTTP cache, so this case needs a
 * real server: one that proxies the site but answers the chunk's first
 * request with cacheable HTML, as the live site did.
 */
test('HTML cached under a chunk URL is replaced before the reload', async ({
  page,
  baseURL,
}) => {
  let chunkRequests = 0;
  const server = http.createServer((req, res) => {
    const path = req.url ?? '/';
    if (PROJECTS_CHUNK.test(path) && ++chunkRequests === 1) {
      res.writeHead(200, {
        'Content-Type': 'text/html',
        'Cache-Control': 'public, max-age=31536000, immutable',
      });
      res.end('<!doctype html><html><body></body></html>');
      return;
    }
    const upstream = http.request(
      new URL(path, baseURL),
      { method: req.method, headers: req.headers },
      (reply) => {
        res.writeHead(reply.statusCode ?? 502, reply.headers);
        reply.pipe(res);
      },
    );
    upstream.on('error', () => res.destroy());
    req.pipe(upstream);
  });
  await new Promise<void>((resolve) => server.listen(0, resolve));

  try {
    const { port } = server.address() as AddressInfo;
    await openProjectsFromServices(page, `http://localhost:${port}`);
    await expect(
      page.getByRole('heading', { level: 1, name: /projects/i }),
    ).toBeVisible();
    expect(chunkRequests).toBeGreaterThan(1);
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
