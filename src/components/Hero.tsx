import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';

interface HeroProps {
  onNotify: (message: string) => void;
}

export function Hero({ onNotify }: HeroProps) {
  const handleSocialClick = (link: SocialLink, event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!link.url) {
      event.preventDefault();
      onNotify(`${link.label} URL isn't set yet — add your handle in src/data/portfolio.ts`);
    }
  };

  return (
    <section id="top" className="pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Personal Editorial Intro */}
          <div className="lg:col-span-8">
            <p
              className="font-mono text-xs tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              B.Tech Computer Science &apos;27 · Birla Institute of Technology, Mesra
            </p>

            <h1
              className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight sm:text-6xl"
              style={{ color: 'var(--ink)' }}
            >
              {PROFILE.name}
            </h1>

            <p
              className="mt-4 font-serif text-2xl leading-snug italic sm:text-3xl"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Building{' '}
              <span className="relative inline-block not-italic" style={{ color: 'var(--accent)' }}>
                thoughtful AI systems
                <svg
                  viewBox="0 0 220 10"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 w-full"
                >
                  <path
                    d="M2 7.5C58 2.5 148 1.5 218 6.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              &amp; resilient full-stack software.
            </p>

            <p
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-[17px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              I enjoy turning messy real-world problems into dependable software — from RAG
              copilots grounded in industrial documents to automated ML evaluation labs and
              real-time web platforms.
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                See selected work
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Mail className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                {PROFILE.email}
              </a>

              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phone}
              </a>
            </div>

            {/* Quiet Inline Profile Links */}
            <div
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-5 text-sm"
              style={{ borderColor: 'var(--border)' }}
            >
              <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                Elsewhere:
              </span>
              {SOCIAL_LINKS.map((link) => {
                const isConfigured = Boolean(link.url);
                return (
                  <a
                    key={link.id}
                    href={link.url || '#'}
                    target={isConfigured ? '_blank' : undefined}
                    rel={isConfigured ? 'noreferrer noopener' : undefined}
                    onClick={(e) => handleSocialClick(link, e)}
                    className="inline-flex items-center gap-1 font-medium underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75"
                    style={{ color: isConfigured ? 'var(--link)' : 'var(--ink-muted)' }}
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Handcrafted Index Card */}
          <aside className="lg:col-span-4">
            <div
              className="paper-card rounded-xl p-6 shadow-sm"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              <div
                className="flex items-center justify-between border-b pb-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="font-serif text-base font-medium" style={{ color: 'var(--ink)' }}>
                  At a glance
                </span>
                <span className="font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                  Jamshedpur / Mesra
                </span>
              </div>

              <dl className="mt-4 space-y-4 text-sm">
                <div className="border-b pb-3" style={{ borderColor: 'var(--border)' }}>
                  <dt className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    EDUCATION
                  </dt>
                  <dd className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                    BIT Mesra · B.Tech CSE (8.2 CGPA)
                  </dd>
                </div>

                <div className="border-b pb-3" style={{ borderColor: 'var(--border)' }}>
                  <dt className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    INTERNSHIPS
                  </dt>
                  <dd className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                    Tata Steel (Trainee) &amp; Cactus.ai (SDE Intern)
                  </dd>
                </div>

                <div className="border-b pb-3" style={{ borderColor: 'var(--border)' }}>
                  <dt className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    RECENT FOCUS
                  </dt>
                  <dd className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    RAG pipelines (FAISS), Agentic AI (LangGraph), and full-stack TypeScript &amp;
                    Python.
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    SHIPPED WORK
                  </dt>
                  <dd className="mt-1 font-medium" style={{ color: 'var(--ink)' }}>
                    8 open-source builds · 5 live · Pratibimbh fix
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
