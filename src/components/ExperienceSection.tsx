import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
              Experience
            </p>
            <h2
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Where I&apos;ve Worked
            </h2>
          </div>
          <p className="max-w-sm text-sm" style={{ color: 'var(--ink-muted)' }}>
            Hands-on engineering across AI evaluation systems and full-stack reporting automation.
          </p>
        </div>

        <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border)' }}>
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="grid gap-4 py-8 md:grid-cols-12 md:gap-8"
              style={{ borderColor: 'var(--border)' }}
            >
              {/* Left Column: Company & Dates */}
              <div className="md:col-span-4">
                <h3
                  className="font-serif text-2xl font-medium tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {exp.company}
                </h3>
                <p className="mt-1 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {exp.period}
                </p>
                <p className="mt-2 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  {exp.domain}
                </p>
              </div>

              {/* Right Column: Role, Narrative & Stack */}
              <div className="md:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    {exp.role}
                  </h4>
                  {exp.repoUrl && (
                    <a
                      href={exp.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-75"
                      style={{ color: 'var(--link)' }}
                    >
                      Related repo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {exp.summary}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {exp.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span style={{ color: 'var(--accent)' }}>—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {exp.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
