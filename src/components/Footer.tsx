import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { Profile } from '../data/portfolio';
import { Container } from './Container';

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();
  const activeSocials = profile.socials.filter((social) => Boolean(social.url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="rule-t bg-[var(--bg)]">
      <Container className="py-8 md:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[12px] text-[var(--ink-muted)]">
            <span className="text-[var(--ink)] font-medium">
              © {year} {profile.wordmark}
            </span>
            <span aria-hidden="true">/</span>
            <span>{profile.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {activeSocials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                {social.label}
                <ArrowUpRight size={13} strokeWidth={1.7} />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] hover:border-[var(--accent)] cursor-pointer"
              aria-label="Back to top"
            >
              Top
              <ArrowUp size={13} strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
