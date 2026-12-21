import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * The homepage's compact, square-cornered buttons. Kept apart from the
 * site-wide `Button` so the rest of the site keeps its own shape.
 */
const cmButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[3px] px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-(--cm-indigo) text-white hover:bg-(--cm-indigo-hover)',
        outline: 'border border-white/80 text-white hover:bg-white/10',
        ink: 'bg-(--cm-paper-ink) text-white hover:bg-black focus-visible:ring-(--cm-indigo)',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);

interface CmButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof cmButtonVariants> {
  asChild?: boolean;
}

export function CmButton({
  className,
  variant,
  asChild = false,
  ...props
}: CmButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp className={cn(cmButtonVariants({ variant }), className)} {...props} />
  );
}
