import React, { useMemo, useState } from 'react';
import {
  Activity,
  BookMarked,
  Bot,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  Eye,
  FlaskConical,
  Github,
  Layers,
  Search,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { FeaturedRepo } from '../types';
import { uiAudio } from '../utils/audio';
import { FEATURED_REPOSITORIES, PINNED_SYNC_META, RESEARCH_INTERESTS } from '../data/portfolioData';
import { getFocusColor } from '../data/repoTheme';

interface ProjectsSectionProps {
  onInspectRepo: (repo: FeaturedRepo) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onInspectRepo }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filters = useMemo(() => {
    const unique = Array.from(new Set(FEATURED_REPOSITORIES.map((r) => r.focus)));
    return ['ALL', ...unique];
  }, []);

  const filteredRepos =
    activeFilter === 'ALL'
      ? FEATURED_REPOSITORIES
      : FEATURED_REPOSITORIES.filter(
          (r) => r.focus.toLowerCase().includes(activeFilter.toLowerCase()) || r.focus === activeFilter
        );

  const syncedDateLabel = useMemo(() => {
    const parsed = new Date(PINNED_SYNC_META.syncedAt);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }, []);

  const renderRepoIcon = (type: FeaturedRepo['iconType']) => {
    switch (type) {
      case 'vision':
        return <Cpu size={15} className="text-[#3fb950]" aria-hidden="true" />;
      case 'nlp':
        return <Sparkles size={15} className="text-[#a371f7]" aria-hidden="true" />;
      case 'timeseries':
        return <Activity size={15} className="text-[#58a6ff]" aria-hidden="true" />;
      case 'weather':
        return <TrendingUp size={15} className="text-[#58a6ff]" aria-hidden="true" />;
      case 'copilot':
      case 'rag':
        return <Bot size={15} className="text-[#f78166]" aria-hidden="true" />;
      case 'gameai':
        return <Compass size={15} className="text-[#d29922]" aria-hidden="true" />;
      default:
        return <Code2 size={15} className="text-[#79c0ff]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="projects"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[var(--gh-border-muted)]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2.5">
          <FlaskConical className="w-5 h-5 text-[var(--gh-blue)]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--gh-text)]">
            Featured Research &amp; Repositories
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {syncedDateLabel && (
            <span
              className="text-[11px] font-mono text-[var(--gh-muted)] px-2 py-1"
              title={`Automatically synced with pinned repositories on github.com/${PINNED_SYNC_META.username}`}
            >
              Synced {syncedDateLabel}
            </span>
          )}
          <span className="text-xs font-mono text-[var(--gh-muted)] bg-[var(--gh-surface)] border border-[var(--gh-border)] px-2.5 py-1 rounded-full">
            {FEATURED_REPOSITORIES.length} Pinned Systems
          </span>
        </div>
      </div>

      {/* Research Focus & Interests Summary Grid */}
      <div className="mb-10">
        <div className="text-xs font-medium text-[var(--gh-muted)] mb-3.5 flex items-center gap-2">
          <Layers size={14} className="text-[var(--gh-blue)]" aria-hidden="true" />
          <span>Focus &amp; Research Interests</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {RESEARCH_INTERESTS.map((interest) => (
            <div
              key={interest.id}
              onMouseEnter={() => uiAudio.playHover()}
              className="gh-card gh-card-interactive p-4 flex flex-col gap-3.5"
            >
              <div>
                <div className="flex justify-between items-center mb-2 text-[11px] font-mono">
                  <span className="text-[var(--gh-blue)] font-medium">{interest.code}</span>
                  <span className="text-[var(--gh-muted)] bg-[var(--gh-canvas)] border border-[var(--gh-border)] px-2 py-0.5 rounded-full text-[10px]">
                    Research
                  </span>
                </div>
                <h3 className="text-[15px] font-semibold text-[var(--gh-text)] mb-2 leading-snug">
                  {interest.title}
                </h3>
                <p className="text-[13px] text-[var(--gh-muted)] leading-relaxed">
                  {interest.summary}
                </p>
              </div>

              <ul className="mt-auto pt-3 border-t border-[var(--gh-border-muted)] space-y-1.5 text-xs text-[var(--gh-text-body)]">
                {interest.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[var(--gh-blue)] font-mono select-none" aria-hidden="true">
                      •
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Repository Filter Toolbar */}
      <search className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--gh-border-muted)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--gh-muted)] mr-1 inline-flex items-center gap-1.5">
            <Search size={13} aria-hidden="true" />
            <span>Filter by topic:</span>
          </span>
          {filters.map((f) => {
            const isSelected = activeFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  uiAudio.playSelect();
                  setActiveFilter(f);
                }}
                onMouseEnter={() => uiAudio.playHover()}
                aria-pressed={isSelected}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--gh-blue-emphasis)] text-[#ffffff] border-[var(--gh-blue-emphasis)]'
                    : 'bg-[var(--gh-surface)] text-[var(--gh-muted)] border-[var(--gh-border)] hover:text-[var(--gh-text)] hover:border-[var(--gh-muted)]'
                }`}
              >
                {f === 'ALL' ? 'All' : f}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[var(--gh-muted)]">
          Showing <strong className="text-[var(--gh-text)] font-semibold">{filteredRepos.length}</strong> of{' '}
          {FEATURED_REPOSITORIES.length}
        </span>
      </search>

      {/* Pinned Repositories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRepos.map((repo) => {
          const dotColor = getFocusColor(repo.focus);
          return (
            <article
              key={repo.id}
              id={`repo-card-${repo.name}`}
              onMouseEnter={() => uiAudio.playHover()}
              className="rounded-md border border-[var(--gh-border)] bg-[var(--gh-surface-card)] hover:border-[var(--gh-muted)] p-5 flex flex-col h-full transition-colors group"
            >
              {/* Repo Title Row (GitHub Pinned Card Header) */}
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <div className="flex items-start gap-2 min-w-0 flex-1">
                  <BookMarked
                    size={16}
                    className="text-[var(--gh-muted)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      uiAudio.playSelect();
                      onInspectRepo(repo);
                    }}
                    className="text-left font-mono text-[14px] sm:text-[15px] font-semibold text-[var(--gh-blue)] hover:underline break-words leading-snug cursor-pointer"
                  >
                    {repo.name}
                  </button>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-[var(--gh-muted)] border border-[var(--gh-border)] rounded-full px-2 py-0.5 leading-none">
                  Public
                </span>
              </div>

              {/* Description */}
              <p className="text-[13px] text-[var(--gh-muted)] leading-relaxed mb-4 flex-grow">
                {repo.description}
              </p>

              {/* Real Benchmark Metrics Strip */}
              {repo.metrics && repo.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-1.5 mb-4 p-2.5 rounded-md bg-[var(--gh-surface)] border border-[var(--gh-border-muted)]">
                  {repo.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx} className="min-w-0">
                      <div className="text-[10px] font-mono text-[var(--gh-muted)] truncate">
                        {m.label}
                      </div>
                      <div className="text-xs font-mono font-semibold text-[var(--gh-text)] truncate tabular-nums">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* GitHub Topic Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {repo.stack.map((st, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--gh-topic-bg)] text-[var(--gh-blue)] border border-[var(--gh-topic-border)]"
                  >
                    {st}
                  </span>
                ))}
              </div>

              {/* Card Footer: Language Dot + Inspect & GitHub Actions */}
              <div className="pt-3 border-t border-[var(--gh-border-muted)] mt-auto flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-[var(--gh-muted)] min-w-0">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    {renderRepoIcon(repo.iconType)}
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{repo.focus}</span>
                  </span>
                  {typeof repo.stars === 'number' && repo.stars > 0 && (
                    <span
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--gh-muted)] shrink-0"
                      title={`${repo.stars} GitHub stars`}
                    >
                      <Star size={12} className="text-[#d29922]" aria-hidden="true" />
                      <span>{repo.stars}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      uiAudio.playSelect();
                      onInspectRepo(repo);
                    }}
                    className="gh-btn px-2.5 py-1 text-xs"
                    title={`Inspect benchmarks and logs for ${repo.name}`}
                  >
                    <Eye size={13} className="text-[var(--gh-blue)]" />
                    <span>Specs</span>
                  </button>

                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => uiAudio.playClick()}
                    className="gh-btn px-2.5 py-1 text-xs"
                    title={`Open ${repo.name} on GitHub`}
                    aria-label={`Open ${repo.name} on GitHub`}
                  >
                    <Github size={13} />
                    <ExternalLink size={11} className="text-[var(--gh-muted)]" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
