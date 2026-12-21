import { Sparkles } from 'lucide-react';

interface ToolsTickerProps {
  items: string[];
}

/**
 * Full-bleed acid-lime horizontal marquee ticker inspired by the reference site's
 * high-contrast tools ribbon. Pauses on hover and respects prefers-reduced-motion.
 */
export function ToolsTicker({ items }: ToolsTickerProps) {
  if (items.length === 0) return null;

  const trackItems = [...items, ...items];

  return (
    <div
      className="marquee-wrapper relative w-full overflow-hidden bg-[var(--accent)] text-[var(--accent-ink)] py-4 border-y border-black/10"
      aria-label="Core tools and security technologies"
    >
      <div className="marquee-track items-center gap-8 pr-8">
        {trackItems.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 shrink-0"
            aria-hidden={idx >= items.length}
          >
            <span className="font-display text-[17px] md:text-[20px] font-semibold uppercase tracking-[-0.02em] whitespace-nowrap">
              {item}
            </span>
            <Sparkles size={15} strokeWidth={2.2} className="shrink-0 opacity-75" />
          </div>
        ))}
      </div>
    </div>
  );
}
