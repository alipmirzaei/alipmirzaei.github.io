import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  FlaskConical,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Search,
} from 'lucide-react';
import { uiAudio } from '../utils/audio';
import { BIO_DATA, FEATURED_REPOSITORIES } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenSearch: () => void;
}

const DOMAIN_COLORS: Record<string, string> = {
  'Time-Series': '#58a6ff',
  'Computer Vision': '#3fb950',
  'NLP & LLMs': '#a371f7',
  'AI Copilot': '#f78166',
  'Game AI & Search': '#d29922',
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSearch }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleResearchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    uiAudio.playClick();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    uiAudio.playCopy();
    navigator.clipboard.writeText(BIO_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  // Compute real domain distribution across featured repositories
  const domainDistribution = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of FEATURED_REPOSITORIES) {
      counts.set(repo.focus, (counts.get(repo.focus) || 0) + 1);
    }
    const total = FEATURED_REPOSITORIES.length;
    return Array.from(counts.entries()).map(([focus, count]) => ({
      focus,
      count,
      percent: Math.round((count / total) * 1000) / 10,
      color: DOMAIN_COLORS[focus] || '#58a6ff',
    }));
  }, []);

  return (
    <section
      id="home"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12"
    >
      {/* Unified Profile & README Card */}
      <div className="rounded-md border border-[var(--gh-border)] bg-[var(--gh-surface)] overflow-hidden shadow-sm">
        {/* Top Profile Header */}
        <div
          className="relative px-5 sm:px-8 py-7 sm:py-9 border-b border-[var(--gh-border)]"
          style={{ background: 'var(--gh-hero-wash)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* GitHub Profile Portrait */}
            <div className="relative shrink-0 self-start sm:self-center">
              <div
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[3px] shadow-md"
                style={{ background: 'var(--gh-avatar-ring)' }}
              >
                <img
                  src="assets/avatar.jpg"
                  alt="Ali Mirzaei profile portrait"
                  width={112}
                  height={112}
                  className="w-full h-full rounded-full object-cover bg-[#182032]"
                />
              </div>
              <span
                title="Active Research · Open to Collaborations"
                className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-[var(--gh-surface)] border border-[var(--gh-border)] flex items-center justify-center shadow"
              >
                <span className="w-3 h-3 rounded-full bg-[var(--gh-green)]" />
              </span>
            </div>

            {/* Identity & Metadata */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <h1
                  id="hero-main-title"
                  className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-[-0.02em] text-[var(--gh-text)]"
                >
                  {BIO_DATA.name}
                </h1>
                <span className="font-mono text-xs sm:text-sm text-[var(--gh-muted)] bg-[var(--gh-canvas)] border border-[var(--gh-border)] px-2.5 py-0.5 rounded-full">
                  @{BIO_DATA.githubUsername}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--gh-green)] bg-[var(--gh-green-tint)] border border-[var(--gh-green-border)] px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gh-green)]" />
                  Open to Research &amp; AI Collaborations
                </span>
              </div>

              <p className="text-base sm:text-lg font-medium text-[var(--gh-blue)] mb-3">
                {BIO_DATA.headline}
              </p>

              {/* Metadata & Inline Quick-Copy Email */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--gh-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap size={15} className="shrink-0" aria-hidden="true" />
                  <span>M.Sc. Data Mining · SBU</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="shrink-0" aria-hidden="true" />
                  <span>B.Sc. Computer Science · FUM</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <a
                    href={BIO_DATA.emailUrl}
                    onClick={() => uiAudio.playClick()}
                    onMouseEnter={() => uiAudio.playHover()}
                    className="inline-flex items-center gap-1.5 text-[var(--gh-text)] hover:text-[var(--gh-blue)] hover:underline transition-colors"
                  >
                    <Mail size={14} className="text-[var(--gh-muted)] shrink-0" aria-hidden="true" />
                    <span>{BIO_DATA.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    onMouseEnter={() => uiAudio.playHover()}
                    title="Copy email address"
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[var(--gh-border)] bg-[var(--gh-canvas)] hover:border-[var(--gh-muted)] text-[11px] text-[var(--gh-muted)] hover:text-[var(--gh-text)] cursor-pointer transition-colors"
                  >
                    {copiedEmail ? (
                      <Check size={11} className="text-[var(--gh-green)]" />
                    ) : (
                      <Copy size={11} />
                    )}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded README.md Content */}
        <div className="bg-[var(--gh-canvas)] px-5 sm:px-8 py-6 sm:py-7">
          <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--gh-border-muted)]">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--gh-muted)]">
              <BookOpen size={14} aria-hidden="true" />
              <span>
                <span className="text-[var(--gh-text)] font-medium">{BIO_DATA.githubUsername}</span>
                {' / '}
                <span className="text-[var(--gh-text)]">README.md</span>
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--gh-muted)] bg-[var(--gh-surface)] border border-[var(--gh-border)] px-2 py-0.5 rounded-md">
              main
            </span>
          </div>

          <div className="space-y-3 max-w-[75ch] mb-6">
            <p
              id="hero-subtitle"
              className="text-[16px] sm:text-[18px] text-[var(--gh-text)] leading-relaxed font-medium"
            >
              {BIO_DATA.subheadline}
            </p>
            <p className="text-[14px] sm:text-[15px] text-[var(--gh-muted)] leading-relaxed">
              Graduate student in{' '}
              <strong className="text-[var(--gh-text)] font-semibold">Data Mining</strong> at{' '}
              <strong className="text-[var(--gh-blue)] font-semibold">
                Shahid Beheshti University (SBU)
              </strong>
              , with a B.Sc. in{' '}
              <strong className="text-[var(--gh-text)] font-semibold">Computer Science</strong> from{' '}
              <strong className="text-[var(--gh-text)] font-semibold">
                Ferdowsi University of Mashhad (FUM)
              </strong>
              .
            </p>
          </div>

          {/* Primary Action Controls */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <a
              id="hero-btn-view-research"
              href="#projects"
              onClick={handleResearchClick}
              onMouseEnter={() => uiAudio.playHover()}
              className="gh-btn-primary px-4 py-2.5 min-h-[40px]"
            >
              <FlaskConical size={16} />
              <span>Explore Repositories</span>
            </a>

            <a
              id="hero-btn-github-profile"
              href={BIO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => uiAudio.playClick()}
              onMouseEnter={() => uiAudio.playHover()}
              className="gh-btn px-4 py-2.5 min-h-[40px]"
            >
              <Github size={16} />
              <span>GitHub Profile</span>
            </a>

            <button
              type="button"
              id="hero-btn-command-palette"
              onClick={() => {
                uiAudio.playSelect();
                onOpenSearch();
              }}
              onMouseEnter={() => uiAudio.playHover()}
              className="gh-btn px-4 py-2.5 min-h-[40px]"
              title="Open Quick Search (Ctrl+K or /)"
            >
              <Search size={15} className="text-[var(--gh-blue)]" />
              <span>Quick Jump</span>
              <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-[var(--gh-canvas)] text-[var(--gh-muted)] border border-[var(--gh-border)]">
                /
              </kbd>
            </button>
          </div>

          {/* GitHub-Style Domain Distribution Bar (Computed from Featured Repos) */}
          <div className="mt-6 pt-5 border-t border-[var(--gh-border-muted)]">
            <div className="flex items-center justify-between text-xs text-[var(--gh-muted)] mb-2">
              <span className="font-medium text-[var(--gh-text)]">Research Focus Breakdown</span>
              <span className="font-mono">{FEATURED_REPOSITORIES.length} Pinned Systems</span>
            </div>

            <div
              className="w-full h-2 rounded-full overflow-hidden flex gap-[2px] bg-[var(--gh-border-muted)]"
              role="img"
              aria-label="Research focus distribution across 6 pinned repositories"
            >
              {domainDistribution.map((d) => (
                <div
                  key={d.focus}
                  style={{ width: `${d.percent}%`, backgroundColor: d.color }}
                  title={`${d.focus}: ${d.count} repositories (${d.percent}%)`}
                />
              ))}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
              {domainDistribution.map((d) => (
                <span key={d.focus} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: d.color }}
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[var(--gh-text)]">{d.focus}</span>
                  <span className="font-mono text-[var(--gh-muted)] tabular-nums">
                    {d.percent}%
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
