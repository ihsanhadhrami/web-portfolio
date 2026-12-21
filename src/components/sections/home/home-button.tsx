import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * The homepage's compact, square-cornered buttons. Kept apart from the
 * site-wide `Button` so the rest of the site keeps its own shape.
 */
const homeButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[3px] px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline:
          'border border-foreground/60 text-foreground hover:bg-foreground/5',
        ink: 'bg-foreground text-background hover:bg-foreground/85',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);

interface HomeButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof homeButtonVariants> {
  asChild?: boolean;
}

export function HomeButton({
  className,
  variant,
  asChild = false,
  ...props
}: HomeButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(homeButtonVariants({ variant }), className)}
      {...props}
    />
  );
}
