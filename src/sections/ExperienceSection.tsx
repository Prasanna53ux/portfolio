import type { Experience } from '../data/portfolio';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

interface ExperienceSectionProps {
  experience: Experience[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  if (experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="rule-b"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-label="Experience"
    >
      <Container>
        <Reveal>
          <SectionHeader
            index="03"
            label="Experience"
            title="Hands-on security & forensic internship."
          />
        </Reveal>

        <div className="space-y-4">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 transition-colors hover:border-[var(--border-strong)]">
                {/* Date & Organization Meta */}
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3.5">
                    {item.organizationLogo ? (
                      <img
                        src={item.organizationLogo}
                        alt={`${item.organization} logo`}
                        loading="lazy"
                        className="h-10 w-10 rounded-[var(--radius-sm)] border border-[var(--border)] object-contain bg-[var(--bg-elevated)] p-1.5"
                      />
                    ) : (
                      <span
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-display text-[13px] font-bold"
                        aria-hidden="true"
                      >
                        {item.organizationMonogram}
                      </span>
                    )}
                    <div>
                      <p className="text-[15.5px] font-medium text-[var(--ink)]">
                        {item.organization}
                      </p>
                      {item.location ? (
                        <p className="font-mono-meta text-[11.5px] text-[var(--ink-muted)]">
                          {item.location}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="font-mono-meta text-[12px] tracking-[0.04em] text-[var(--ink-muted)]">
                    {item.startDate} — {item.endDate}
                  </p>
                </div>

                {/* Role, Responsibilities & Verified Outcomes */}
                <div className="lg:col-span-8">
                  <h3 className="font-display text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
                    {item.role}
                  </h3>

                  {item.responsibilities.length > 0 ? (
                    <div className="mt-5">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2.5">
                        Responsibilities
                      </p>
                      <ul className="space-y-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                        {item.responsibilities.map((resp) => (
                          <li key={resp} className="flex gap-3">
                            <span className="text-[var(--border-strong)] select-none" aria-hidden="true">
                              —
                            </span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {item.verifiedOutcomes.length > 0 ? (
                    <div className="mt-6 pt-4 rule-t">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-2">
                        Verified Outcomes
                      </p>
                      <ul className="space-y-2 text-[14.5px] leading-relaxed text-[var(--ink)]">
                        {item.verifiedOutcomes.map((outcome) => (
                          <li key={outcome} className="flex gap-3">
                            <span className="text-[var(--accent-text)] select-none" aria-hidden="true">
                              +
                            </span>
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
