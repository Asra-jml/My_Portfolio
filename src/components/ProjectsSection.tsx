import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'AI & RAG', 'Full-Stack', 'AI & FinTech'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featuredProjects = useMemo(() => {
    if (activeCategory !== 'All') return filteredProjects;
    return filteredProjects.filter((p) => p.featured);
  }, [activeCategory, filteredProjects]);

  const archiveProjects = useMemo(() => {
    if (activeCategory !== 'All') return [];
    return filteredProjects.filter((p) => !p.featured);
  }, [activeCategory, filteredProjects]);

  const categoryCounts = useMemo(() => {
    return CATEGORIES.reduce<Record<ProjectCategory, number>>(
      (acc, cat) => {
        acc[cat] = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
        return acc;
      },
      { All: PROJECTS.length, 'AI & RAG': 0, 'Full-Stack': 0, 'AI & FinTech': 0 }
    );
  }, []);

  return (
    <section
      id="projects"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
              Selected Work
            </p>
            <h2
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Projects &amp; Things I&apos;ve Built
            </h2>
          </div>

          {/* Underlined Editorial Filter Tabs */}
          <div
            className="flex flex-wrap gap-5 border-b"
            style={{ borderColor: 'var(--border)' }}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className="-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors"
                  style={{
                    borderColor: isActive ? 'var(--accent)' : 'transparent',
                    color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                  }}
                >
                  {category}{' '}
                  <span className="font-mono text-xs opacity-75">({categoryCounts[category]})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Editorial Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className="paper-card flex flex-col justify-between rounded-xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className="font-serif text-lg italic"
                    style={{ color: 'var(--accent)' }}
                  >
                    0{index + 1}.
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {project.category} · {project.metricBadge}
                  </span>
                </div>

                <h3
                  className="mt-3 font-serif text-2xl font-medium tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {project.subtitle}
                </p>

                <p
                  className="mt-4 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.slice(0, 2).map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed sm:text-[13px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <span style={{ color: 'var(--accent)' }}>—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                <p className="font-mono text-[11px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {project.stack.join(' · ')}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-75"
                        style={{ color: 'var(--accent)' }}
                      >
                        {project.liveLabel || 'Live site'}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-75"
                        style={{ color: 'var(--ink)' }}
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      project.visibilityNote && (
                        <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {project.visibilityNote}
                        </span>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-75"
                    style={{ color: 'var(--link)' }}
                  >
                    Architecture notes
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Index List for Additional Projects */}
        {archiveProjects.length > 0 && (
          <div className="mt-12">
            <h3
              className="mb-4 font-serif text-xl font-medium"
              style={{ color: 'var(--ink)' }}
            >
              More Builds
            </h3>
            <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border)' }}>
              {archiveProjects.map((project) => (
                <div
                  key={project.id}
                  className="grid gap-3 py-5 md:grid-cols-12 md:items-center md:gap-6"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="md:col-span-4">
                    <h3
                      className="font-serif text-lg font-medium"
                      style={{ color: 'var(--ink)' }}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {project.metricBadge}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {project.summary}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {project.stack.slice(0, 5).join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium md:col-span-3 md:justify-end">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 underline underline-offset-4"
                        style={{ color: 'var(--accent)' }}
                      >
                        {project.liveLabel || 'Live'}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 underline underline-offset-4"
                        style={{ color: 'var(--ink)' }}
                      >
                        Code
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1"
                      style={{ color: 'var(--link)' }}
                    >
                      Notes
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
