import { EDUCATION, SKILL_GROUPS } from '../data/portfolio';

export function SkillsEducationSection() {
  return (
    <>
      {/* Skills Section */}
      <section
        id="skills"
        className="border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                Capabilities
              </p>
              <h2
                className="mt-1.5 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
                style={{ color: 'var(--ink)' }}
              >
                Tools &amp; Foundations
              </h2>
            </div>
            <p className="max-w-sm text-sm" style={{ color: 'var(--ink-muted)' }}>
              Languages, AI tooling, backend systems, and computer science coursework I work with
              day to day.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="border-t pt-4"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <h3 className="font-serif text-lg font-medium" style={{ color: 'var(--ink)' }}>
                  {group.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {group.subtitle}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
              Education
            </p>
            <h2
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Academic Background
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="paper-card rounded-xl p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {edu.period}
                  </span>
                  <span
                    className="font-mono text-xs font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    {edu.score}
                  </span>
                </div>

                <h3
                  className="mt-3 font-serif text-2xl font-medium tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {edu.institution}
                </h3>

                <p className="mt-2 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {edu.degree}
                </p>

                <p className="mt-1 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {edu.location}
                </p>

                <ul className="mt-4 space-y-1.5 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                  {edu.highlights.map((note) => (
                    <li
                      key={note}
                      className="text-xs leading-relaxed sm:text-sm"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
