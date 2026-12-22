import type { Ref } from 'react';
import { X } from 'lucide-react';

interface CertificateDialogProps {
  ref: Ref<HTMLDialogElement>;
  image: string;
  title: string;
  issuer: string;
}

/**
 * A certificate shown full size in a native <dialog>. Open it with
 * showModal(), which gives focus trapping, Escape to close, and an inert
 * page behind it without any library; a click on the backdrop also closes.
 * It renders in the top layer, so transforms on its parent don't affect it.
 */
export function CertificateDialog({
  ref,
  image,
  title,
  issuer,
}: CertificateDialogProps) {
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[92svh] w-[min(64rem,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        <img
          src={image}
          alt={`${title} certificate, issued by ${issuer}`}
          className="max-h-[88svh] w-full rounded-xl object-contain shadow-2xl"
        />
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close"
            className="absolute -top-3 -right-3 grid size-9 place-items-center rounded-full border border-border bg-background text-foreground shadow-lg transition-colors hover:bg-secondary"
          >
            <X className="size-4" />
          </button>
        </form>
      </div>
    </dialog>
  );
}
