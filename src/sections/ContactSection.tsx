import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import type { Profile } from '../data/portfolio';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { CrosshairRule } from '../components/CrosshairRule';
import { Reveal } from '../components/Reveal';

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const activeSocials = profile.socials.filter((social) => Boolean(social.url));
  const [emailUser, emailDomain] = profile.email.includes('@')
    ? profile.email.split('@')
    : [profile.email, ''];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="bg-[var(--bg-elevated)]"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-label="Contact"
    >
      <Container>
        <Reveal>
          <div className="flex items-center gap-2.5 pb-4">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-text)]" aria-hidden="true" />
            <span className="font-mono-meta text-[12px] tracking-[0.08em] text-[var(--accent-text)]">
              07
            </span>
            <span className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Let’s talk
            </span>
          </div>

          <CrosshairRule className="mb-10 md:mb-14" />

          {/* Oversized Stacked Email Display */}
          <a
            href={`mailto:${profile.email}`}
            className="group block no-underline focus-visible:outline-none break-all"
            aria-label={`Send email to ${profile.email}`}
          >
            <span
              className="font-display font-bold tracking-[-0.045em] leading-[0.98] text-[var(--ink)] transition-colors group-hover:text-[var(--accent-text)] block"
              style={{ fontSize: 'clamp(1.75rem, 1.05rem + 4.3vw, 4.75rem)' }}
            >
              {emailUser}
              {emailDomain ? (
                <>
                  <span className="text-[var(--accent-text)]">@</span>
                  <br className="sm:hidden" />
                  <span className="text-[var(--ink)] group-hover:text-[var(--accent-text)]">
                    {emailDomain}
                  </span>
                </>
              ) : null}
            </span>
          </a>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="max-w-xl text-[16px] leading-relaxed text-[var(--ink-secondary)]">
                Seeking a Cyber Forensics Internship focused on evidence-driven
                investigation, network traffic analysis, and structured incident
                documentation. Reach out directly by email, phone, or LinkedIn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button type="button" variant="accent" onClick={copyEmail}>
                  {copied ? (
                    <>
                      <Check size={15} strokeWidth={2.2} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={15} strokeWidth={2} />
                      Copy email
                    </>
                  )}
                </Button>

                <Button href={`mailto:${profile.email}`} variant="secondary">
                  <Mail size={15} strokeWidth={1.8} />
                  Send email
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </Button>

                {profile.phone ? (
                  <Button
                    href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                    variant="secondary"
                  >
                    <Phone size={15} strokeWidth={1.8} />
                    {profile.phone}
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
              {profile.availability?.enabled ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 font-mono-meta text-[11.5px] text-[var(--ink)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-text)]" />
                  <span>{profile.availability.label}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-3">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-[13.5px] font-medium text-[var(--ink)] no-underline transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] hover:border-[var(--accent)]"
                  >
                    {social.label}
                    <ArrowUpRight size={14} strokeWidth={1.8} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
