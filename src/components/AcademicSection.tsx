import React from 'react';
import { BookOpen, Calendar, GitCommitHorizontal, GraduationCap, School, Sparkles } from 'lucide-react';
import { uiAudio } from '../utils/audio';
import { ACADEMIC_HISTORY } from '../data/portfolioData';

export const AcademicSection: React.FC = () => {
  return (
    <section
      id="academic"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[var(--gh-border-muted)]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-[var(--gh-blue)]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--gh-text)]">
            Academic Background &amp; Timeline
          </h2>
        </div>

        <span className="text-xs font-mono text-[var(--gh-muted)] bg-[var(--gh-surface)] border border-[var(--gh-border)] px-2.5 py-1 rounded-full">
          {ACADEMIC_HISTORY.length} Degrees
        </span>
      </div>

      {/* GitHub Contribution / Milestone Vertical Timeline */}
      <div className="relative pl-6 sm:pl-9 space-y-6">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-[var(--gh-border)]"
        />

        {ACADEMIC_HISTORY.map((item) => {
          const isActive = item.status === 'ACTIVE_RESEARCH';
          return (
            <div key={item.shortCode} className="relative">
              {/* Timeline Commit Node */}
              <div
                aria-hidden="true"
                className={`absolute -left-6 sm:-left-9 top-3.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center ${
                  isActive
                    ? 'bg-[var(--gh-green-tint)] border-[var(--gh-green-border)] text-[var(--gh-green)]'
                    : 'bg-[var(--gh-surface)] border-[var(--gh-border)] text-[var(--gh-muted)]'
                }`}
              >
                <GitCommitHorizontal size={15} />
              </div>

              <article
                id={`academic-card-${item.shortCode}`}
                onMouseEnter={() => uiAudio.playHover()}
                className="rounded-md border border-[var(--gh-border)] bg-[var(--gh-surface)] hover:border-[var(--gh-muted)] transition-colors overflow-hidden"
              >
                {/* Milestone Header */}
                <div className="px-5 py-3.5 bg-[var(--gh-elevated)]/60 border-b border-[var(--gh-border)] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--gh-text)] bg-[var(--gh-canvas)] border border-[var(--gh-border)] px-2 py-0.5 rounded">
                      {item.shortCode}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--gh-muted)]">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                      isActive
                        ? 'text-[var(--gh-green)] bg-[var(--gh-green-tint)] border-[var(--gh-green-border)]'
                        : 'text-[var(--gh-muted)] bg-[var(--gh-control)] border-[var(--gh-border)]'
                    }`}
                  >
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[var(--gh-green)]" />}
                    {isActive ? 'In Progress' : 'Completed'}
                  </span>
                </div>

                {/* Milestone Body */}
                <div className="p-5 sm:p-6 bg-[var(--gh-canvas)]/70">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1.5 mb-3">
                    <h3 className="text-lg sm:text-xl font-semibold text-[var(--gh-text)] flex items-center gap-2">
                      <BookOpen size={18} className="text-[var(--gh-blue)] shrink-0" aria-hidden="true" />
                      <span>{item.degree}</span>
                    </h3>

                    <span className="inline-flex items-center gap-1.5 text-sm text-[var(--gh-blue)] font-medium">
                      <School size={14} aria-hidden="true" />
                      <span>{item.institution}</span>
                    </span>
                  </div>

                  <p className="text-[14px] text-[var(--gh-muted)] leading-relaxed mb-5 max-w-[75ch]">
                    {item.description}
                  </p>

                  {/* Core Academic Focus Highlights */}
                  <div className="pt-4 border-t border-[var(--gh-border-muted)]">
                    <div className="text-xs font-medium text-[var(--gh-text)] mb-2.5 flex items-center gap-1.5">
                      <Sparkles size={13} className="text-[var(--gh-blue)]" aria-hidden="true" />
                      <span>Core Academic Focus</span>
                    </div>
                    <ul className="space-y-2 text-[13px] text-[var(--gh-text-body)]">
                      {item.details.map((d, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[var(--gh-green)] font-mono select-none" aria-hidden="true">
                            •
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
};
