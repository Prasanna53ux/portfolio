import { CrosshairRule } from './CrosshairRule';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
        <div className="inline-flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full bg-[var(--accent-text)]"
            aria-hidden="true"
          />
          <span className="font-mono-meta text-[12px] tracking-[0.08em] text-[var(--accent-text)]">
            {index}
          </span>
          <span className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {label}
          </span>
        </div>
        {description ? (
          <p className="max-w-md text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>

      <CrosshairRule className="mb-8" />

      <h2
        className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[var(--ink)] max-w-4xl"
        style={{ fontSize: 'var(--text-3xl)' }}
      >
        {title}
        <span className="text-[var(--accent-text)] ml-1.5" aria-hidden="true">
          .
        </span>
      </h2>
    </div>
  );
}
