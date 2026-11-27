import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Folder,
  FolderOpen,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { uiAudio } from '../utils/audio';
import { BIO_DATA, TECH_STACK } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleRowClick = (id: string) => {
    uiAudio.playSelect();
    setActiveCategory(activeCategory === id ? null : id);
  };

  return (
    <section
      id="skills"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[var(--gh-border-muted)]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <Code2 className="w-5 h-5 text-[var(--gh-blue)]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--gh-text)]">
            Core Skills &amp; Technical Stack
          </h2>
        </div>
        <span className="text-xs font-mono text-[var(--gh-muted)] bg-[var(--gh-surface)] border border-[var(--gh-border)] px-2.5 py-1 rounded-full">
          {TECH_STACK.length} Domains
        </span>
      </div>

      {/* GitHub Repository File-Tree Styled Stack Table */}
      <div className="rounded-md border border-[var(--gh-border)] bg-[var(--gh-canvas)] overflow-hidden">
        {/* Repo Table Header Bar */}
        <div className="bg-[var(--gh-surface)] border-b border-[var(--gh-border)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-[var(--gh-text)]">
            <img
              src="assets/avatar.jpg"
              alt={BIO_DATA.name}
              width={20}
              height={20}
              className="w-5 h-5 rounded-full object-cover border border-[var(--gh-border)]"
            />
            <span className="font-semibold">{BIO_DATA.githubUsername}</span>
            <span className="text-[var(--gh-muted)]">
              core-stack · click a domain to inspect competencies
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[var(--gh-green)] font-medium">
            <CheckCircle2 size={14} />
            <span>Active &amp; Verified</span>
          </span>
        </div>

        {/* Stack Category Rows */}
        <div className="divide-y divide-[var(--gh-border-muted)]">
          {TECH_STACK.map((skill) => {
            const isExpanded = activeCategory === skill.id;
            return (
              <div
                key={skill.id}
                id={`skill-row-${skill.id}`}
                onMouseEnter={() => uiAudio.playHover()}
                className={`transition-colors ${
                  isExpanded ? 'bg-[var(--gh-surface)]/70' : 'hover:bg-[var(--gh-surface)]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleRowClick(skill.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`skill-panel-${skill.id}`}
                  className="w-full text-left px-4 sm:px-5 py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center cursor-pointer group"
                >
                  {/* Category Name Column */}
                  <div className="lg:col-span-4 flex items-center gap-2.5 min-w-0">
                    {isExpanded ? (
                      <FolderOpen size={16} className="text-[var(--gh-blue)] shrink-0" aria-hidden="true" />
                    ) : (
                      <Folder
                        size={16}
                        className="text-[var(--gh-blue)]/80 group-hover:text-[var(--gh-blue)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-[14px] font-semibold text-[var(--gh-text)] group-hover:text-[var(--gh-blue)] group-hover:underline transition-colors truncate">
                      {skill.title}
                    </span>
                  </div>

                  {/* Tech Stack Items Summary */}
                  <div className="lg:col-span-7 flex flex-wrap items-center gap-1.5">
                    {skill.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-0.5 rounded-md bg-[var(--gh-control)] text-[var(--gh-text-body)] border border-[var(--gh-border)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Expand Trigger Label */}
                  <div className="lg:col-span-1 flex items-center justify-end gap-1 text-xs font-medium text-[var(--gh-muted)] group-hover:text-[var(--gh-text)]">
                    <span>{isExpanded ? 'Hide' : 'Details'}</span>
                    {isExpanded ? (
                      <ChevronDown size={14} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={14} aria-hidden="true" />
                    )}
                  </div>
                </button>

                {/* Expanded Competency Panel */}
                {isExpanded && (
                  <div
                    id={`skill-panel-${skill.id}`}
                    className="px-4 sm:px-5 pb-5 pt-3 border-t border-[var(--gh-border-muted)] bg-[var(--gh-canvas)]/70"
                  >
                    <p className="text-[13px] sm:text-[14px] text-[var(--gh-muted)] mb-4 max-w-[75ch]">
                      {skill.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {skill.skills.map((detail, idx) => (
                        <div
                          key={idx}
                          className="rounded-md bg-[var(--gh-surface)] border border-[var(--gh-border)] p-3.5 flex flex-col gap-2"
                        >
                          <div className="flex justify-between items-center gap-2 text-xs">
                            <span className="text-[var(--gh-text)] font-medium">{detail.name}</span>
                            <span className="font-mono text-[10px] font-semibold text-[var(--gh-blue)] bg-[var(--gh-topic-bg)] border border-[var(--gh-topic-border)] px-2 py-0.5 rounded-full shrink-0">
                              {detail.tag}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 bg-[var(--gh-border-muted)] h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-[var(--gh-blue-emphasis)] h-full rounded-full transition-all duration-500"
                                style={{ width: `${detail.level}%` }}
                              />
                            </div>
                            <span className="font-mono text-[11px] text-[var(--gh-muted)] tabular-nums w-8 text-right">
                              {detail.level}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Repo Metadata Strip */}
        <div className="bg-[var(--gh-surface)] border-t border-[var(--gh-border)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--gh-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Layers size={13} className="text-[var(--gh-blue)]" aria-hidden="true" />
            <span>4 skill categories · ML, PEFT/Agents, Time-Series &amp; Algorithms</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[var(--gh-green)]" aria-hidden="true" />
            <span>Reproducible Research Code</span>
          </span>
        </div>
      </div>
    </section>
  );
};
