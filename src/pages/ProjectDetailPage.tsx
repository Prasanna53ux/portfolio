import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { Button } from '../components/Button';
import { Container } from '../components/Container';

interface ProjectDetailPageProps {
  project: Project;
  allProjects: Project[];
  onBackHome: () => void;
  onOpenCaseStudy: (slug: string) => void;
}

export function ProjectDetailPage({
  project,
  allProjects,
  onBackHome,
  onOpenCaseStudy,
}: ProjectDetailPageProps) {
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : undefined;
  const prevProject =
    currentIndex >= 0
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : undefined;

  const hasGithub = Boolean(project.githubUrl);
  const hasDemo = Boolean(project.liveDemoUrl);

  return (
    <main id="main-content">
      <article>
        <Container className="pt-10 pb-16 md:pt-14 md:pb-24">
          {/* Back Navigation */}
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-2 font-mono-meta text-[12px] uppercase tracking-[0.1em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
          >
            <ArrowLeft size={14} strokeWidth={1.75} />
            Back to portfolio
          </button>

          {/* Header */}
          <header className="mt-8 pb-10 rule-b">
            <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[12px] text-[var(--ink-muted)] mb-5">
              <span className="text-[var(--accent-text)]">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="uppercase tracking-[0.1em]">{project.category}</span>
              <span>/</span>
              <span>{project.year}</span>
            </div>

            <h1
              className="max-w-4xl font-display font-bold tracking-[-0.035em] leading-[1.02] text-[var(--ink)]"
              style={{ fontSize: 'var(--text-3xl)' }}
            >
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--ink-secondary)]">
              {project.shortDescription}
            </p>

            {/* Action Links — hidden when URL is missing */}
            {(hasGithub || hasDemo) ? (
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {hasDemo ? (
                  <Button
                    href={project.liveDemoUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    Live Demo
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </Button>
                ) : null}
                {hasGithub ? (
                  <Button
                    href={project.githubUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                  >
                    <Github size={15} strokeWidth={1.75} />
                    Source on GitHub
                  </Button>
                ) : null}
              </div>
            ) : null}
          </header>

          {/* Metadata Strip */}
          <dl className="grid grid-cols-2 gap-6 py-7 rule-b md:grid-cols-3">
            <div>
              <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
                Type
              </dt>
              <dd className="text-[14.5px] text-[var(--ink)]">
                {project.roleLabel ?? project.year}
              </dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
                Context
              </dt>
              <dd className="text-[14.5px] text-[var(--ink)]">
                {project.timeline ?? '—'}
              </dd>
            </div>
            <div>
              <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-1.5">
                Category
              </dt>
              <dd className="text-[14.5px] text-[var(--ink)]">{project.category}</dd>
            </div>
          </dl>

          {/* Cover Image */}
          <div className="mt-10 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-subtle)]">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="eager"
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* Case Study Body */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8 space-y-12">
              <section>
                <h2 className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-4">
                  Problem Solved
                </h2>
                <p className="text-[17px] leading-[1.7] text-[var(--ink-secondary)]">
                  {project.problemSolved}
                </p>
              </section>

              <section className="pt-8 rule-t">
                <h2 className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-5">
                  Key Features
                </h2>
                <ul className="space-y-4">
                  {project.keyFeatures.map((feature, idx) => (
                    <li
                      key={feature}
                      className="flex gap-4 pb-4 rule-b text-[15.5px] leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span className="font-mono-meta text-[12px] text-[var(--ink-muted)] pt-1">
                        0{idx + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {project.architectureNotes ? (
                <section className="pt-4">
                  <h2 className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-4">
                    Architecture Notes
                  </h2>
                  <p className="text-[16px] leading-[1.7] text-[var(--ink-secondary)]">
                    {project.architectureNotes}
                  </p>
                </section>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <div className="pt-6 rule-t lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
                <h2 className="font-mono-meta text-[11.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-4">
                  Tech Stack
                </h2>
                <ul className="space-y-2.5 pb-2 text-[14.5px] text-[var(--ink)]">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="font-mono-meta text-[13px]">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Previous / Next Navigation */}
          {allProjects.length > 1 ? (
            <nav
              aria-label="Adjacent projects"
              className="mt-20 pt-8 rule-t grid grid-cols-1 gap-6 sm:grid-cols-2"
            >
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(prevProject.slug)}
                  className="text-left group cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <ArrowLeft size={13} strokeWidth={1.75} />
                    Previous Project
                  </span>
                  <p className="mt-2 font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent-text)]">
                    {prevProject.title}
                  </p>
                </button>
              ) : null}

              {nextProject ? (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(nextProject.slug)}
                  className="sm:text-right group cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Next Project
                    <ArrowRight size={13} strokeWidth={1.75} />
                  </span>
                  <p className="mt-2 font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent-text)]">
                    {nextProject.title}
                  </p>
                </button>
              ) : null}
            </nav>
          ) : null}
        </Container>
      </article>
    </main>
  );
}
