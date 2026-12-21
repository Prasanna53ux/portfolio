import { ArrowUpRight, Asterisk, Plus } from 'lucide-react';
import type { Profile } from '../data/portfolio';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { CrosshairRule } from '../components/CrosshairRule';

interface HeroSectionProps {
  profile: Profile;
  onViewProjects: () => void;
  onContact: () => void;
  templateNotice: string;
}

export function HeroSection({
  profile,
  onViewProjects,
  onContact,
  templateNotice,
}: HeroSectionProps) {
  const github = profile.socials.find((s) => s.id === 'github' && s.url);
  const linkedin = profile.socials.find((s) => s.id === 'linkedin' && s.url);

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-4 pb-14 md:pt-8 md:pb-20 lg:pb-24"
      aria-label="Introduction"
    >
      <Container>
        {/* Top Metadata Eyebrow Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px]">
            <span className="font-medium text-[var(--ink)]">{profile.fullName}</span>
            <span className="text-[var(--ink-muted)] hidden sm:inline">/</span>
            <span className="text-[var(--ink-muted)]">{profile.role}</span>
          </div>

          {profile.availability?.enabled ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--ink-secondary)]">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-text)]"
                aria-hidden="true"
              />
              <span>{profile.availability.label}</span>
            </div>
          ) : null}
        </div>

        <CrosshairRule className="mb-10 md:mb-14" />

        {/* Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 items-center">
          {/* Left Bold Display Typography */}
          <div className="lg:col-span-7 flex flex-col">
            <h1
              className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.94] text-[var(--ink)]"
              style={{ fontSize: 'var(--text-display)' }}
            >
              <span className="inline-flex items-center gap-2 sm:gap-3">
                VERIFY
                <Asterisk
                  className="text-[var(--accent-text)] shrink-0 h-[0.65em] w-[0.65em]"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </span>
              <br />
              <span className="inline-flex items-center gap-2 sm:gap-3">
                ANALYZE
                <Plus
                  className="text-[var(--accent-text)] shrink-0 h-[0.55em] w-[0.55em]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              </span>
              <br />
              <span className="text-[var(--ink)]">
                DEFEND<span className="text-[var(--accent-text)]">.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[16px] md:text-[17.5px] leading-[1.6] text-[var(--ink-secondary)]">
              {profile.shortIntro}
            </p>

            {/* Dual Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="accent" onClick={onViewProjects}>
                View selected work
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </Button>
              <Button variant="secondary" onClick={onContact}>
                Contact {profile.fullName.split(' ')[0]}
              </Button>
            </div>

            {/* Social Strip */}
            {(github || linkedin) ? (
              <div className="mt-8 pt-6 rule-t flex flex-wrap items-center gap-x-6 gap-y-3">
                {github ? (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial min-h-[38px] font-mono-meta text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--accent-text)]"
                  >
                    GitHub ({github.handle})
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </a>
                ) : null}
                {linkedin ? (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial min-h-[38px] font-mono-meta text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--accent-text)]"
                  >
                    LinkedIn
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </a>
                ) : null}
                {templateNotice ? (
                  <span className="font-mono-meta text-[11px] text-[var(--ink-muted)] w-full lg:w-auto lg:ml-auto">
                    {templateNotice}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Right Forensic 3D Stage + Rotating Circular Stamp */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end">
            <div className="relative w-full max-w-[460px] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[#0E0E0D] overflow-hidden p-3 sm:p-4">
              <div className="flex items-center justify-between font-mono-meta text-[10.5px] uppercase tracking-[0.1em] text-[#94938C] pb-3">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#BAFF29]" />
                  {profile.wordmark} DFIR
                </span>
                <span>{profile.location}</span>
              </div>

              <div className="overflow-hidden rounded-[var(--radius-md)] bg-[#0E0E0D]">
                <img
                  src="/images/hero-artifact.jpg"
                  alt="Minimalist obsidian geometric prism symbolizing cryptographic verification and digital forensics"
                  loading="eager"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              </div>

              {/* Rotating Availability Stamp */}
              <button
                type="button"
                onClick={onContact}
                aria-label="Contact Prasanna Tayade"
                className="hidden sm:flex absolute bottom-7 right-7 h-24 w-24 items-center justify-center rounded-full bg-[#0E0E0D]/85 backdrop-blur-md border border-white/15 cursor-pointer group transition-transform duration-300 hover:scale-105"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full animate-slow-spin"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="availability-ring"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    fill="#F3F1EC"
                    fontSize="8.8"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="2.1"
                  >
                    <textPath href="#availability-ring">
                      PUNE, IN • DFIR • INTERN • OPEN •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-[#BAFF29] text-[#0E0E0D] transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight size={17} strokeWidth={2.3} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
