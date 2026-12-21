import { useState } from 'react';
import { ArrowUpRight, FileSearch, Network, ShieldCheck, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, type Skill, type SkillCategory } from '../data/portfolio';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_META: Record<
  SkillCategory,
  { code: string; summary: string; icon: typeof Terminal }
> = {
  'Forensics & Security Tools': {
    code: 'CAP 01',
    summary:
      'Hands-on inspection, endpoint scanning, and API security testing tools used across investigations and vulnerability assessments.',
    icon: FileSearch,
  },
  'Networking & Protocols': {
    code: 'CAP 02',
    summary:
      'Packet-level traffic inspection, access control analysis, and flow diagnostics for identifying probes and protocol anomalies.',
    icon: Network,
  },
  'Integrity & Incident Concepts': {
    code: 'CAP 03',
    summary:
      'Cryptographic verification, canonical payload validation, vulnerability identification, and structured incident triage.',
    icon: ShieldCheck,
  },
  'Systems & Documentation': {
    code: 'CAP 04',
    summary:
      'Cross-OS operational grounding paired with audit-trail logging and remediation reporting ready for security teams.',
    icon: Terminal,
  },
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>(
    SKILL_CATEGORIES[0]
  );

  if (skills.length === 0) return null;

  const grouped = SKILL_CATEGORIES.map((category) => ({
    category,
    items: skills.filter((skill) => skill.category === category),
  })).filter((group) => group.items.length > 0);

  const activeGroup =
    grouped.find((g) => g.category === selectedCategory) ?? grouped[0];
  const activeMeta = CATEGORY_META[activeGroup.category];
  const ActiveIcon = activeMeta.icon;

  return (
    <section
      id="skills"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-label="Technical Skills"
    >
      <Container>
        <Reveal>
          <SectionHeader
            index="05"
            label="What I Work With"
            title="Forensics tooling & core capabilities"
            description="Select any domain card to inspect the exact tools, protocols, and documentation workflows."
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
            {/* Left 2x2 Interactive Capability Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {grouped.map((group) => {
                const isActive = group.category === activeGroup.category;
                const meta = CATEGORY_META[group.category];
                const Icon = meta.icon;

                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setSelectedCategory(group.category)}
                    aria-pressed={isActive}
                    className={`group text-left rounded-[var(--radius-lg)] p-6 border transition-all duration-200 flex flex-col justify-between min-h-[175px] cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                        : 'bg-[var(--bg-card)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border ${
                          isActive
                            ? 'border-black/20 bg-black/10 text-[var(--accent-ink)]'
                            : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--accent-text)]'
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-muted)]'
                        }`}
                      />
                    </div>

                    <div className="mt-6">
                      <span
                        className={`font-mono-meta text-[10.5px] uppercase tracking-[0.12em] block mb-1.5 ${
                          isActive ? 'text-black/70' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {meta.code} · {group.items.length} skills
                      </span>
                      <span className="font-display text-[19px] font-semibold tracking-[-0.02em] leading-[1.2] block">
                        {group.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right High-Contrast Detail Panel (echoing JAB.DEV stone/light detail card) */}
            <div className="lg:col-span-6 rounded-[var(--radius-lg)] bg-[var(--bg-contrast-panel)] text-[var(--ink-contrast-panel)] p-7 sm:p-9 flex flex-col justify-between gap-8 border border-[var(--border)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-contrast-muted)] mb-2">
                    {activeMeta.code}
                  </p>
                  <h3 className="font-display text-[28px] sm:text-[34px] font-bold uppercase tracking-[-0.03em] leading-[1.05]">
                    {activeGroup.category}
                  </h3>
                </div>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-current/15 bg-black/5">
                  <ActiveIcon size={22} strokeWidth={1.7} />
                </span>
              </div>

              <p className="text-[15.5px] leading-[1.65] opacity-85 max-w-xl">
                {activeMeta.summary}
              </p>

              <ul className="flex flex-wrap gap-2.5">
                {activeGroup.items.map((skill) => (
                  <li
                    key={`${activeGroup.category}-${skill.name}`}
                    className="rounded-full bg-[var(--ink-contrast-panel)] text-[var(--bg-contrast-panel)] px-4 py-2 font-mono-meta text-[12px] tracking-[0.02em]"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
