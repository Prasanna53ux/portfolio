import type { Education } from '../data/portfolio';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) return null;

  return (
    <section
      id="education"
      className="rule-b"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-label="Education"
    >
      <Container>
        <Reveal>
          <SectionHeader
            index="04"
            label="Education"
            title="Academic background."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {education.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-card)] p-6 flex flex-col justify-between gap-6 transition-colors hover:border-[var(--border-strong)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-meta text-[12px] font-medium text-[var(--accent-text)]">
                    {item.years}
                  </span>
                  {item.location ? (
                    <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
                      {item.location}
                    </span>
                  ) : null}
                </div>

                <div>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] leading-[1.25] text-[var(--ink)]">
                    {item.institution}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
                    {item.degree}
                  </p>

                  {item.coursework.length > 0 ? (
                    <div className="mt-5">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-2.5">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                        {item.coursework.map((course) => (
                          <span key={course} className="inline-flex items-center gap-2">
                            <span
                              className="h-1 w-1 rounded-full bg-[var(--accent-text)]"
                              aria-hidden="true"
                            />
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {item.achievements && item.achievements.length > 0 ? (
                    <div className="mt-5 pt-4 rule-t flex flex-wrap gap-2">
                      {item.achievements.map((note) => (
                        <span
                          key={note}
                          className="rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] px-3 py-1 font-mono-meta text-[12px] text-[var(--ink)]"
                        >
                          {note}
                        </span>
                      ))}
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
