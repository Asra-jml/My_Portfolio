import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ContributionSection } from './components/ContributionSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { SkillsEducationSection } from './components/SkillsEducationSection';
import { ContactFooter } from './components/ContactFooter';
import type { ProjectItem } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleNotify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} onToggleTheme={toggleTheme} onNotify={handleNotify} />

      <main>
        <Hero onNotify={handleNotify} />
        <ExperienceSection />
        <ContributionSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsEducationSection />
      </main>

      <ContactFooter onNotify={handleNotify} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 rounded-full border px-4 py-2 text-xs font-medium shadow-md"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            color: 'var(--ink)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
