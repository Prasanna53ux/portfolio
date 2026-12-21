import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { Profile } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { Container } from './Container';
import { ThemeToggle } from './ThemeToggle';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  profile: Profile;
  theme: Theme;
  activeSection: string;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  isSubPage?: boolean;
}

export function Navbar({
  profile,
  theme,
  activeSection,
  onToggleTheme,
  onNavigateSection,
  isSubPage = false,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const activeSocials = profile.socials.filter((social) => Boolean(social.url));

  return (
    <>
      <header className="sticky top-0 z-[60] w-full pt-3 pb-2 pointer-events-none">
        <Container>
          <div
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-full px-3 sm:px-4 transition-all duration-300 ${
              scrolled || menuOpen
                ? 'bg-[var(--bg-nav)] backdrop-blur-xl border border-[var(--border-strong)] shadow-[0_8px_30px_rgba(0,0,0,0.22)]'
                : 'bg-[var(--bg-elevated)]/80 backdrop-blur-md border border-[var(--border)]'
            }`}
            style={{ height: '3.75rem' }}
          >
            {/* Wordmark Badge */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className="inline-flex items-center gap-2.5 pl-1 pr-2 text-[var(--ink)] no-underline group"
              aria-label={`${profile.fullName} — Home`}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-display text-[12px] font-bold tracking-[-0.04em]">
                {profile.wordmark.replace('.', '')}
              </span>
              <span className="font-mono-meta text-[12px] font-medium tracking-[0.04em] text-[var(--ink)] hidden sm:inline">
                {profile.fullName}
              </span>
            </a>

            {/* Desktop Pill Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => {
                const isActive = !isSubPage && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-full px-3.5 py-2 text-[13px] no-underline transition-colors duration-200 ${
                      isActive
                        ? 'bg-[var(--bg-subtle)] text-[var(--ink)] font-medium'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 text-[12.5px] font-medium text-[var(--ink)] no-underline transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  Resume
                  <ArrowUpRight size={13} strokeWidth={1.8} />
                </a>
              ) : null}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contact');
                }}
                className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-[12.5px] font-semibold text-[var(--accent-ink)] no-underline transition-colors hover:bg-[var(--accent-hover)]"
              >
                Get in touch
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </a>

              <ThemeToggle theme={theme} onToggle={onToggleTheme} />

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                {menuOpen ? <X size={17} strokeWidth={1.9} /> : <Menu size={17} strokeWidth={1.9} />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Full-screen Split Overlay Navigation Drawer */}
      {menuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-[55] overflow-y-auto bg-[var(--bg)]"
          style={{ paddingTop: 'calc(var(--nav-height) + 1rem)' }}
        >
          <Container className="py-8 flex flex-col justify-between min-h-[calc(100vh-5.75rem)]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <nav aria-label="Full navigation" className="lg:col-span-8 flex flex-col">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = !isSubPage && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`group flex items-baseline justify-between py-3.5 md:py-4 rule-b no-underline transition-colors ${
                        isActive ? 'text-[var(--accent-text)]' : 'text-[var(--ink)] hover:text-[var(--accent-text)]'
                      }`}
                    >
                      <span className="font-display font-bold uppercase tracking-[-0.035em] text-[clamp(2rem,6vw,4.25rem)] leading-[1.02]">
                        {item.label}
                      </span>
                      <span className="font-mono-meta text-[12px] text-[var(--ink-muted)] group-hover:text-[var(--accent-text)]">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </nav>

              <div className="lg:col-span-4 flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-card)] p-6">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                  Status
                </p>
                {profile.availability?.enabled ? (
                  <p className="inline-flex items-center gap-2.5 text-[15px] text-[var(--ink)]">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-text)]" />
                    {profile.availability.label}
                  </p>
                ) : null}
                <p className="font-mono-meta text-[12px] text-[var(--ink-muted)]">
                  {profile.location}
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono-meta text-[13px] text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-text)]"
                >
                  {profile.email}
                </a>
                {profile.resumeUrl ? (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-[13.5px] font-semibold text-[var(--accent-ink)] no-underline mt-2"
                  >
                    Open Resume
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="pt-8 mt-8 rule-t flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 text-[13px] text-[var(--ink)] no-underline hover:bg-[var(--bg-subtle)]"
                  >
                    {social.label}
                    <ArrowUpRight size={13} strokeWidth={1.8} />
                  </a>
                ))}
              </div>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Press ESC to close
              </span>
            </div>
          </Container>
        </div>
      ) : null}
    </>
  );
}
