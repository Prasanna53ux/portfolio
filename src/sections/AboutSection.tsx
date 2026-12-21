import type { Profile } from '../data/portfolio';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

interface AboutSectionProps {
  profile: Profile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const { about } = profile;

  const pillars = [
    { label: 'Focus & Hands-On', body: about.professionalBackground },
    { label: 'Education', body: about.educationSummary },
    { label: 'Technical Interests', body: about.technicalInterests },
    { label: 'Approach & Goals', body: about.careerGoals },
  ].filter((item) => Boolean(item.body));

  return (
    <section
      id="about"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-labelledby="about-heading"
    >
      <Container>
        <Reveal>
          <SectionHeader
            index="01"
            label="About"
            title="Evidence first, clarity always"
            description="Cybersecurity, IoT & Blockchain undergraduate focused on DFIR, traffic analysis, and audit-ready documentation."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Lead Card */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col justify-between gap-8">
              <p
                id="about-heading"
                className="font-display text-[22px] md:text-[25px] font-medium leading-[1.3] tracking-[-0.025em] text-[var(--ink)]"
              >
                {about.personalIntro}
              </p>

              {about.facts.length > 0 ? (
                <dl className="rule-t">
                  {about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-3 gap-4 py-3.5 rule-b text-[13.5px]"
                    >
                      <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                        {fact.label}
                      </dt>
                      <dd className="col-span-2 text-[var(--ink)] font-medium">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </Reveal>

          {/* Right Bento Grid of Pillars */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 h-full">
              {pillars.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 flex flex-col justify-start gap-4 transition-colors duration-200 hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[var(--accent-text)]">{pillar.label}</span>
                    <span className="text-[var(--ink-muted)]">0{idx + 1}</span>
                  </div>
                  <p className="text-[14.5px] leading-[1.68] text-[var(--ink-secondary)]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
