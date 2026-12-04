import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

interface ContactFooterProps {
  onNotify: (message: string) => void;
}

export function ContactFooter({ onNotify }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(`Copied ${value} to clipboard`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(value);
    }
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim() || `Hello from ${senderName.trim() || 'your portfolio'}`;
    const bodyLines = [
      senderName.trim() ? `Hi Asra,\n\nI'm ${senderName.trim()}.` : 'Hi Asra,',
      '',
      message.trim() || 'I would love to connect regarding an opportunity.',
    ];
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
    onNotify('Opening your default email client…');
  };

  return (
    <footer
      id="contact"
      className="border-t pt-16 pb-12 sm:pt-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
              Get in touch
            </p>
            <h2
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Say Hello
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Always happy to chat about software engineering roles, AI/ML internships, or building
              something new together.
            </p>

            <div className="mt-8 space-y-5 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    EMAIL
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block text-sm font-medium underline underline-offset-4"
                    style={{ color: 'var(--ink)' }}
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3 w-3" style={{ color: 'var(--link)' }} />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    PHONE
                  </div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="mt-0.5 block font-mono text-sm underline underline-offset-4"
                    style={{ color: 'var(--ink)' }}
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3 w-3" style={{ color: 'var(--link)' }} />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Stationery-style Note Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleComposeMailto} className="paper-card rounded-xl p-6 sm:p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-xl font-medium" style={{ color: 'var(--ink)' }}>
                  Send a quick note
                </h3>
                <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  Opens your mail app
                </span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="ruled-input mt-1 w-full py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="SWE Intern / AI Role"
                    className="ruled-input mt-1 w-full py-2 text-sm"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a quick message..."
                  className="ruled-input mt-1 w-full resize-none py-2 text-sm"
                />
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Send className="h-3.5 w-3.5" />
                  Draft email
                </button>

                <div className="flex flex-wrap items-center gap-4">
                  {SOCIAL_LINKS.filter((s) => Boolean(s.url)).map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4"
                      style={{ color: 'var(--link)' }}
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div
          className="mt-14 flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <span>© 2026 {PROFILE.name}</span>
          <span className="font-mono">BIT Mesra · Computer Science &amp; Engineering</span>
        </div>
      </div>
    </footer>
  );
}
