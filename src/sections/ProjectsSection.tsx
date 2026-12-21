import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

interface ProjectsSectionProps {
  projects: Project[];
  onOpenCaseStudy: (slug: string) => void;
}

export function ProjectsSection({ projects, onOpenCaseStudy }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  if (projects.length === 0) return null;

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      style={{ paddingTop: 'var(--section-space)', paddingBottom: 'var(--section-space)' }}
      aria-label="Key Projects"
    >
      <Container>
        <Reveal>
          <SectionHeader
            index="02"
            label="My Work"
            title="Key projects & case studies"
            description="Selected final-year, capstone, and academic engineering systems. Click any entry to open the full case study."
          />
        </Reveal>

        {/* Visual Showcase Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-14">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delayMs={index * 60}>
              <article className="group h-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden transition-colors duration-200 hover:border-[var(--border-strong)]">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(project.slug);
                  }}
                  aria-label={`Open case study for ${project.title}`}
                  className="block p-3 pb-0 bg-micro-grid focus-visible:outline-none"
                >
                  <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </a>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[10.5px] uppercase tracking-[0.06em] mb-3 min-h-[18px]">
                      <span className="inline-flex items-center gap-1.5 text-[var(--accent-text)] whitespace-nowrap">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]" />
                        {project.category}
                      </span>
                      <span className="text-[var(--ink-muted)] whitespace-nowrap">{project.year}</span>
                    </div>

                    <h3 className="font-display text-[20px] font-semibold tracking-[-0.025em] leading-[1.2] text-[var(--ink)]">
                      <a
                        href={`/projects/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenCaseStudy(project.slug);
                        }}
                        className="no-underline transition-colors group-hover:text-[var(--accent-text)]"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 rule-t">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.slug)}
                      className="inline-flex items-center gap-1.5 font-mono-meta text-[12px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-text)] cursor-pointer"
                    >
                      Case study
                      <ArrowUpRight size={14} strokeWidth={2} />
                    </button>

                    <div className="flex items-center gap-4">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-meta text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] no-underline"
                        >
                          <Github size={13} strokeWidth={1.8} />
                          GitHub
                        </a>
                      ) : null}
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-meta text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] no-underline"
                        >
                          Live demo
                          <ArrowUpRight size={13} strokeWidth={1.8} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Filterable Tabular Index (inspired by JAB.DEV My Works index) */}
        <Reveal delayMs={80}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <span className="font-mono-meta text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Project Index
            </span>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {categories.map((category) => {
                const count =
                  category === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                const isSelected = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-meta text-[11.5px] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-medium'
                        : 'bg-[var(--bg-card)] text-[var(--ink-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className={isSelected ? 'opacity-75' : 'text-[var(--ink-muted)]'}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rule-t">
            {filteredProjects.map((project) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => onOpenCaseStudy(project.slug)}
                className="group w-full text-left py-5 px-2 rule-b grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center transition-colors hover:bg-[var(--bg-card)] cursor-pointer"
              >
                <div className="md:col-span-5 flex items-center gap-3">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-text)] opacity-80 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="font-display text-[18px] md:text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors">
                    {project.title}
                  </span>
                </div>
                <div className="md:col-span-4 font-mono-meta text-[12px] text-[var(--ink-muted)]">
                  {project.techStack.slice(0, 4).join(' · ')}
                </div>
                <div className="md:col-span-2 font-mono-meta text-[12px] text-[var(--ink-secondary)]">
                  {project.year}
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight
                    size={18}
                    strokeWidth={2}
                    className="text-[var(--accent-text)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
