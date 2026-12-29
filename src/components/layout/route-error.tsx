import { useEffect, useState } from 'react';
import { useRouteError } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SITE } from '@/constants/site';
import {
  canReloadNow,
  isStaleChunkError,
  reloadForStaleChunk,
} from '@/lib/stale-chunk';
import { RouteFallback } from './route-fallback';

/**
 * Route-level error element. Replaces React Router's developer error screen.
 *
 * When a page's chunk failed to load (usually a tab left open across a
 * deploy), it reloads once to pick up the current build and shows the
 * loading state meanwhile. Any other error, or a chunk that still fails
 * after that reload, gets a friendly page with a way out.
 */
export function RouteError() {
  const error = useRouteError();
  // Decided once per mount, so the loop guard the reload writes can't flip
  // this render to the error page while the reload is under way.
  const [reloading] = useState(
    () => isStaleChunkError(error) && canReloadNow(),
  );

  useEffect(() => {
    if (reloading) void reloadForStaleChunk(error);
    else console.error('Route error:', error);
  }, [error, reloading]);

  if (reloading) return <RouteFallback />;

  return (
    <main
      id="main"
      role="alert"
      className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <title>{`Something went wrong — ${SITE.name}`}</title>
      <h1 className="text-2xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        This page didn&rsquo;t load. Reload to try again, or head back to the
        homepage.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => window.location.reload()}>
          <RotateCcw className="size-4" />
          Reload
        </Button>
        {/* A full page load, not a client-side link: the homepage's chunk
            may be just as stale as the one that failed. */}
        <Button variant="outline" asChild>
          <a href="/">Go home</a>
        </Button>
      </div>
    </main>
  );
}
