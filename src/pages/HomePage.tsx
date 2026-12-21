import type { PortfolioData } from '../data/portfolio';
import { ToolsTicker } from '../components/ToolsTicker';
import { AboutSection } from '../sections/AboutSection';
import { AchievementsSection } from '../sections/AchievementsSection';
import { ContactSection } from '../sections/ContactSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';

interface HomePageProps {
  data: PortfolioData;
  onNavigateSection: (sectionId: string) => void;
  onOpenCaseStudy: (slug: string) => void;
}

export function HomePage({
  data,
  onNavigateSection,
  onOpenCaseStudy,
}: HomePageProps) {
  const tickerItems = Array.from(
    new Set([
      ...data.skills.map((s) => s.name),
      ...data.projects.flatMap((p) => p.techStack),
    ])
  ).slice(0, 14);

  return (
    <main id="main-content">
      <HeroSection
        profile={data.profile}
        onViewProjects={() => onNavigateSection('projects')}
        onContact={() => onNavigateSection('contact')}
        templateNotice={data.templateNotice}
      />
      <ToolsTicker items={tickerItems} />
      <AboutSection profile={data.profile} />
      <ProjectsSection
        projects={data.projects}
        onOpenCaseStudy={onOpenCaseStudy}
      />
      <ExperienceSection experience={data.experience} />
      <EducationSection education={data.education} />
      <SkillsSection skills={data.skills} />
      <AchievementsSection achievements={data.achievements} />
      <ContactSection profile={data.profile} />
    </main>
  );
}
