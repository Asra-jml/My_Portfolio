import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="paper-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border transition-opacity hover:opacity-75"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--border)',
            color: 'var(--ink-secondary)',
          }}
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-xs pr-10" style={{ color: 'var(--accent)' }}>
          {project.category} · {project.metricBadge}
        </p>

        <h3
          id="project-modal-title"
          className="mt-2 font-serif text-2xl font-medium tracking-tight sm:text-3xl"
          style={{ color: 'var(--ink)' }}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {project.summary}
        </p>

        {/* System Architecture Flow */}
        <div
          className="mt-6 rounded-lg border p-4"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--border)',
          }}
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            System Architecture Flow
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {project.architectureFlow.map((step, idx) => (
              <div key={step} className="flex items-center gap-2">
                <span
                  className="rounded-md border px-2.5 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  {step}
                </span>
                {idx < project.architectureFlow.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-6">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            What It Does
          </p>
          <ul className="space-y-2.5">
            {project.highlights.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <span style={{ color: 'var(--accent)' }}>—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Stack Used
          </p>
          <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {project.stack.join(' · ')}
          </p>
        </div>

        {/* Links */}
        <div
          className="mt-7 flex flex-wrap items-center gap-4 border-t pt-5"
          style={{ borderColor: 'var(--border)' }}
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {project.liveLabel ? `Open ${project.liveLabel}` : 'Open Live Deployment'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-opacity hover:opacity-80"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink)',
              }}
            >
              View GitHub Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            project.visibilityNote && (
              <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                {project.visibilityNote}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
