import { ArrowUpRight } from 'lucide-react';
import type { Achievement } from '../data/portfolio';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

interface AchievementsSectionProps {
  achievements: Achievement[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  if (achievements.length === 0) return null;

  return (
    <section
      id="achievements"
      className="rule-b"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-label="Achievements"
    >
      <Container>
        <Reveal>
          <SectionHeader
            index="06"
            label="Research & Certifications"
            title="Publications, competitions & certifications."
          />
        </Reveal>

        <div className="rule-t">
          {achievements.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 40}>
              <article className="py-6 md:py-7 rule-b grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8 items-start">
                <div className="md:col-span-3 flex items-baseline justify-between md:flex-col md:gap-1">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                    {item.type}
                  </span>
                  {item.date ? (
                    <span className="font-mono-meta text-[12px] text-[var(--ink-muted)]">
                      {item.date}
                    </span>
                  ) : null}
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] leading-[1.25] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-[var(--ink-muted)]">
                    {item.issuer}
                  </p>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  {item.evidenceUrl ? (
                    <a
                      href={item.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial min-h-[38px] text-[13.5px] font-medium text-[var(--ink)] hover:text-[var(--accent-text)]"
                    >
                      {item.evidenceLabel ?? 'Evidence'}
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span className="font-mono-meta text-[11.5px] text-[var(--ink-muted)]">
                      —
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
