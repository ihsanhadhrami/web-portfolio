import { Badge } from '@/components/ui/badge';

/**
 * The "still being built" label, shared by the project card, the homepage
 * project page, and anywhere else a card needs it, so it reads the same.
 * Renders nothing for shipped projects.
 */
export function ProjectStatus({ status }: { status?: string }) {
  if (!status) return null;

  return (
    <Badge variant="outline">
      <span className="size-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      {status}
    </Badge>
  );
}
