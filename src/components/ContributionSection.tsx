import { ArrowRight } from 'lucide-react';
import { CIVIC_CONTRIBUTION } from '../data/portfolio';

export function ContributionSection() {
  return (
    <section
      id="contribution"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
              Civic &amp; Platform Contribution
            </p>
            <h2
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Pratibimbh — Cybercrime Location System
            </h2>
          </div>
          <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
            {CIVIC_CONTRIBUTION.roleLabel}
          </span>
        </div>

        <article className="paper-card rounded-xl p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span
              className="font-mono text-xs font-medium"
              style={{ color: 'var(--accent)' }}
            >
              {CIVIC_CONTRIBUTION.platformType}
            </span>
          </div>

          <h3
            className="mt-2 font-serif text-2xl font-medium tracking-tight sm:text-3xl"
            style={{ color: 'var(--ink)' }}
          >
            {CIVIC_CONTRIBUTION.title}
          </h3>

          <p className="mt-2 font-mono text-xs leading-relaxed" style={{ color: 'var(--link)' }}>
            {CIVIC_CONTRIBUTION.organizations.join(' · ')}
          </p>

          <p
            className="mt-4 text-sm leading-relaxed sm:text-[15px]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {CIVIC_CONTRIBUTION.summary}
          </p>

          <ul className="mt-5 space-y-3">
            {CIVIC_CONTRIBUTION.bullets.map((bullet, idx) => (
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

          {/* Pipeline Flow */}
          <div
            className="mt-6 rounded-lg border p-4"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="mb-2.5 font-mono text-[11px] uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              Server-Side Pipeline Architecture
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CIVIC_CONTRIBUTION.architectureFlow.map((step, idx) => (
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
                  {idx < CIVIC_CONTRIBUTION.architectureFlow.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: 'var(--accent)' }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <p
            className="mt-5 border-t pt-4 font-mono text-xs"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            {CIVIC_CONTRIBUTION.stack.join(' · ')}
          </p>
        </article>
      </div>
    </section>
  );
}
