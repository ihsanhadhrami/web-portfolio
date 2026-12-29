/**
 * Recovery for stale code-split chunks after a deploy.
 *
 * Every route is a lazy chunk with a content hash in its file name. A tab
 * opened before a deploy still runs the old bundle, so the next route it
 * visits asks for a chunk name the new deploy no longer serves (or one that
 * an edge server has not picked up yet). The SPA fallback answers with
 * index.html, the browser rejects it as a script, and the route fails.
 *
 * The fix is a single full reload, which fetches the current index.html and
 * its matching chunks. A short time guard in sessionStorage makes sure a
 * chunk that is genuinely missing shows the error page instead of looping.
 */

const RELOAD_KEY = 'portfolio-stale-chunk-reload-at';
const RELOAD_GUARD_MS = 10_000;

let preloadFailed = false;

/** Vite fires `vite:preloadError` when a lazy chunk or its CSS fails to load. */
export function watchForStaleChunks(): void {
  window.addEventListener('vite:preloadError', () => {
    preloadFailed = true;
  });
}

const CHUNK_ERROR_PATTERN =
  /dynamically imported module|importing a module script failed|not a valid javascript mime type|unable to preload css/i;

/** True when a route error came from a chunk that failed to load. */
export function isStaleChunkError(error: unknown): boolean {
  if (preloadFailed) return true;
  return error instanceof Error && CHUNK_ERROR_PATTERN.test(error.message);
}

/**
 * Whether a recovery reload is allowed: none happened in the last few
 * seconds. Without storage there is no loop guard, so it says no.
 */
export function canReloadNow(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
    return Date.now() - last >= RELOAD_GUARD_MS;
  } catch {
    return false;
  }
}

/** Records the reload for the loop guard, then reloads the page. */
export function reloadForStaleChunk(): void {
  try {
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return;
  }
  window.location.reload();
}
