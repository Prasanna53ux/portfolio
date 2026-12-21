import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost';
type ButtonSize = 'sm' | 'md';

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-[13px]',
  md: 'min-h-[46px] px-6 py-2.5 text-[14px]',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--ink)] text-[var(--ink-inverse)] border border-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] hover:border-[var(--accent)]',
  accent:
    'bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--accent)] hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] font-semibold',
  secondary:
    'bg-transparent text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--ink)] hover:bg-[var(--bg-subtle)]',
  ghost:
    'bg-transparent text-[var(--ink-secondary)] border border-transparent hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] rounded-[var(--radius-full)] transition-colors duration-200 cursor-pointer whitespace-nowrap select-none disabled:opacity-50 disabled:cursor-not-allowed';

  const combined = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    return (
      <a className={combined} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={combined} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
