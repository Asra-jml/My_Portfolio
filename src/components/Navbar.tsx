import { useState } from 'react';
import { Check, Copy, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNotify: (message: string) => void;
}

const NAV_ITEMS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Contribution', href: '#contribution' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onNotify }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`Copied ${PROFILE.email} to clipboard`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: theme === 'light' ? 'rgba(247, 244, 237, 0.88)' : 'rgba(21, 20, 18, 0.88)',
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-tight transition-opacity hover:opacity-80"
          style={{ color: 'var(--ink)' }}
        >
          {PROFILE.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm transition-colors hover:underline hover:underline-offset-4"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85 sm:inline-flex"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
            title="Copy email address"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" style={{ color: 'var(--link)' }} />
            ) : (
              <Copy className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            )}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:opacity-80"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
              color: 'var(--ink-secondary)',
            }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border md:hidden"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-5 py-4 md:hidden"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                handleCopyEmail();
                setMobileOpen(false);
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink)',
              }}
            >
              <Copy className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              {PROFILE.email}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
