import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function getProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const activeSlug = getProjectSlugFromPath(pathname);
  const selectedProject = activeSlug
    ? portfolioData.projects.find((p) => p.slug === activeSlug) ?? null
    : null;

  const isSubPage = Boolean(selectedProject);
  const activeSection = useActiveSection(SECTION_IDS, !isSubPage);

  // Sync browser back/forward history
  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep document title in sync with route
  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} — ${portfolioData.profile.fullName}`;
    } else {
      document.title = `${portfolioData.profile.fullName} — ${portfolioData.profile.role}`;
    }
  }, [selectedProject]);

  const openCaseStudy = (slug: string) => {
    const target = `/projects/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
      setPathname(target);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToSection = (sectionId: string) => {
    const scrollToTarget = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (isSubPage) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToTarget);
      });
    } else {
      scrollToTarget();
    }
  };

  const backHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.requestAnimationFrame(() => {
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        profile={portfolioData.profile}
        theme={theme}
        activeSection={activeSection}
        onToggleTheme={toggleTheme}
        onNavigateSection={navigateToSection}
        isSubPage={isSubPage}
      />

      <div className="flex-1">
        {selectedProject ? (
          <ProjectDetailPage
            project={selectedProject}
            allProjects={portfolioData.projects}
            onBackHome={backHome}
            onOpenCaseStudy={openCaseStudy}
          />
        ) : (
          <HomePage
            data={portfolioData}
            onNavigateSection={navigateToSection}
            onOpenCaseStudy={openCaseStudy}
          />
        )}
      </div>

      <Footer profile={portfolioData.profile} />
    </div>
  );
}

export default App;
