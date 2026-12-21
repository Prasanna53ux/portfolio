interface CrosshairRuleProps {
  className?: string;
}

/**
 * Architectural hairline divider anchored with subtle "+" registration marks,
 * echoing the technical editorial grammar of the reference site.
 */
export function CrosshairRule({ className = '' }: CrosshairRuleProps) {
  return (
    <div
      className={`relative flex items-center w-full select-none ${className}`}
      aria-hidden="true"
    >
      <span className="font-mono-meta text-[12px] leading-none text-[var(--ink-muted)] pr-2">
        +
      </span>
      <span className="h-[1px] flex-1 bg-[var(--border)]" />
      <span className="font-mono-meta text-[12px] leading-none text-[var(--ink-muted)] pl-2">
        +
      </span>
    </div>
  );
}
