import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'font-medium transition-all duration-fast',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-50',
    'active:scale-[0.98]',
  ],
  {
    variants: {
      variant: {
        primary: ['bg-accent text-white', 'hover:bg-accent-hover'],
        secondary: [
          'bg-background-surface text-foreground border border-border',
          'hover:bg-background-overlay hover:border-border-strong',
        ],
        ghost: [
          'text-foreground-secondary',
          'hover:bg-background-surface hover:text-foreground',
        ],
        danger: ['bg-negative text-white', 'hover:bg-negative/90'],
        success: ['bg-positive text-white', 'hover:bg-positive/90'],
        link: ['text-accent underline-offset-4', 'hover:underline'],
      },
      size: {
        xs: 'h-7 px-2.5 text-xs rounded-sm',
        sm: 'h-8 px-3 text-sm rounded-md',
        md: 'h-9 px-3.5 text-base rounded-md',
        lg: 'h-10 px-4 text-md rounded-md',
        icon: 'h-9 w-9 rounded-md',
        'icon-sm': 'h-8 w-8 rounded-md',
        'icon-xs': 'h-7 w-7 rounded-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

/**
 * Props for the Button component.
 */
export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Merge props onto the immediate child element instead of rendering a button.
   * Useful for wrapping custom components like Next.js Link.
   * @default false
   */
  asChild?: boolean;
  /**
   * Shows a loading spinner and disables the button.
   * @default false
   */
  loading?: boolean;
  /**
   * Icon element to display before the button text.
   * Not supported when `asChild` is true.
   */
  leftIcon?: React.ReactNode;
  /**
   * Icon element to display after the button text.
   * Not supported when `asChild` is true.
   */
  rightIcon?: React.ReactNode;
}

/**
 * A versatile button component with multiple variants and sizes.
 *
 * @example
 * ```tsx
 * <Button variant="primary">Click me</Button>
 * <Button variant="danger" size="sm" leftIcon={<Trash />}>Delete</Button>
 * <Button loading>Submitting...</Button>
 * ```
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    const isDisabled = disabled || loading;

    // When using asChild, we only pass children (Slot expects single child)
    // Icons are not supported with asChild
    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={isDisabled}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
