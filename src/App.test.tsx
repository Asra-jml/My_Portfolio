import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { EDUCATION, EXPERIENCES, PROJECTS, PROFILE } from './data/portfolio';

describe('Asra Jamal Ashraf Portfolio', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = '';
  });

  it('renders profile identity, contact info, experience, education, and all 8 projects across featured and More Builds', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: PROFILE.name })).toBeInTheDocument();
    expect(screen.getAllByText(PROFILE.email).length).toBeGreaterThan(0);
    expect(screen.getAllByText(PROFILE.phone).length).toBeGreaterThan(0);

    for (const exp of EXPERIENCES) {
      expect(screen.getByText(exp.company)).toBeInTheDocument();
    }

    for (const edu of EDUCATION) {
      expect(screen.getByText(edu.institution)).toBeInTheDocument();
    }

    expect(PROJECTS).toHaveLength(8);
    expect(screen.getByRole('heading', { level: 3, name: 'More Builds' })).toBeInTheDocument();
    for (const project of PROJECTS) {
      expect(screen.getByRole('heading', { level: 3, name: project.title })).toBeInTheDocument();
    }
  });

  it('filters projects accurately by category tab', () => {
    render(<App />);

    const aiRagTab = screen.getByRole('tab', { name: /AI & RAG/i });
    fireEvent.click(aiRagTab);

    expect(
      screen.getByRole('heading', { level: 3, name: 'Industrial Knowledge Intelligence' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'SkillLab AI — Virtual ML/DL Lab' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 3, name: 'EcoLoop (Repack GreenChain)' })
    ).not.toBeInTheDocument();

    const allTab = screen.getByRole('tab', { name: /All/i });
    fireEvent.click(allTab);
    expect(
      screen.getByRole('heading', { level: 3, name: 'EcoLoop (Repack GreenChain)' })
    ).toBeInTheDocument();
  });

  it('opens and closes the project architecture modal', () => {
    render(<App />);

    const noteButtons = screen.getAllByRole('button', { name: /Architecture notes/i });
    fireEvent.click(noteButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('System Architecture Flow')).toBeInTheDocument();
    expect(within(dialog).getByText('Document Ingestion')).toBeInTheDocument();

    const closeBtn = within(dialog).getByRole('button', { name: /Close project details/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles between warm light and charcoal dark theme and persists preference', () => {
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    const toggleBtn = screen.getByRole('button', { name: /Switch to dark mode/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');

    const backToLightBtn = screen.getByRole('button', { name: /Switch to light mode/i });
    fireEvent.click(backToLightBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('copies email to clipboard and displays toast notification', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(<App />);
    const copyButtons = screen.getAllByRole('button', { name: /Copy Email/i });
    fireEvent.click(copyButtons[0]);

    expect(writeText).toHaveBeenCalledWith(PROFILE.email);
    expect(await screen.findByRole('status')).toHaveTextContent(`Copied ${PROFILE.email}`);
  });

  it('omits any photo section or portrait image', () => {
    render(<App />);

    expect(document.querySelector('img')).toBeNull();
    expect(document.getElementById('multi-photo-upload')).toBeNull();
    expect(screen.queryByText(/Photos & Moments/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Photos' })).not.toBeInTheDocument();
  });

  it('renders verified GitHub, LinkedIn, LeetCode, and Codeforces links', () => {
    render(<App />);

    expect(screen.getAllByRole('link', { name: /LinkedIn/i })[0]).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/asra-jamal-b5b221276/'
    );
    expect(screen.getAllByRole('link', { name: /LeetCode/i })[0]).toHaveAttribute(
      'href',
      'https://leetcode.com/u/Slayerth/'
    );
    expect(screen.getAllByRole('link', { name: /Codeforces/i })[0]).toHaveAttribute(
      'href',
      'https://codeforces.com/profile/agentrico09_09'
    );
  });

  it('displays Pratibimbh in its own separate contribution section with verified metrics', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 2, name: /Pratibimbh — Cybercrime Location System/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Pratibimbh — Location Intelligence Platform \(Live\)/i,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Bug Fix & Platform Contribution/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/built from scratch/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/Police Cybercrime Unit/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/5,900/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/57 Automated Tests/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Queued Dispatcher (Wireless ADB / GSM)').length).toBeGreaterThan(0);
  });

  it('includes MediSaathi with its GitHub repo and Expo EAS build link', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 3, name: /MediSaathi — AI Medicine Companion/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /EAS Build/i })).toHaveAttribute(
      'href',
      'https://expo.dev/accounts/doom828/projects/medisaathi/builds/15e50d0f-6756-4d54-b26b-94aff70415df'
    );
  });
});
