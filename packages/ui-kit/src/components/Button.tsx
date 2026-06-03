import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ComponentPropsWithRef<typeof BaseButton> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'secondary', size = 'md', ...props }, ref) => {
    return (
      <BaseButton
        ref={ref}
        className={(state) =>
          twMerge(
            'inline-flex items-center justify-center font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
            variant === 'primary' &&
              'bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200',
            variant === 'secondary' &&
              'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700',
            variant === 'outline' &&
              'border border-zinc-200 bg-transparent hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800',
            variant === 'ghost' && 'hover:bg-zinc-100 dark:hover:bg-zinc-800',
            size === 'sm' && 'h-9 px-3 text-sm',
            size === 'md' && 'h-10 px-4 py-2 text-base',
            size === 'lg' && 'h-11 px-8 text-lg',
            typeof className === 'function' ? className(state) : className,
          )
        }
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
