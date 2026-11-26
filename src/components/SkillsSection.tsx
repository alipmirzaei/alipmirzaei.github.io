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
import { cyberAudio } from '../utils/audio';
import { BIO_DATA, TECH_STACK } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleRowClick = (id: string) => {
    cyberAudio.playSelect();
    setActiveCategory(activeCategory === id ? null : id);
  };

  return (
    <section
      id="skills"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[#21262d]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <Code2 className="w-5 h-5 text-[#58a6ff]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#f0f6fc]">
            Core Skills &amp; Technical Stack
          </h2>
        </div>
        <span className="text-xs font-mono text-[#9198a1] bg-[#161b22] border border-[#30363d] px-2.5 py-1 rounded-full">
          {TECH_STACK.length} Domains
        </span>
      </div>

      {/* GitHub Repository File-Tree Styled Stack Table */}
      <div className="rounded-md border border-[#30363d] bg-[#0d1117] overflow-hidden">
        {/* Repo Table Header Bar */}
        <div className="bg-[#161b22] border-b border-[#30363d] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-[#f0f6fc]">
            <img
              src="assets/avatar.jpg"
              alt={BIO_DATA.name}
              width={20}
              height={20}
              className="w-5 h-5 rounded-full object-cover border border-[#30363d]"
            />
            <span className="font-semibold">{BIO_DATA.githubUsername}</span>
            <span className="text-[#9198a1]">core-stack · click a domain to inspect competencies</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[#3fb950] font-medium">
            <CheckCircle2 size={14} />
            <span>Active &amp; Verified</span>
          </span>
        </div>

        {/* Stack Category Rows */}
        <div className="divide-y divide-[#21262d]">
          {TECH_STACK.map((skill) => {
            const isExpanded = activeCategory === skill.id;
            return (
              <div
                key={skill.id}
                id={`skill-row-${skill.id}`}
                onMouseEnter={() => cyberAudio.playHover()}
                className={`transition-colors ${
                  isExpanded ? 'bg-[#161b22]/70' : 'hover:bg-[#161b22]/50'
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
                      <FolderOpen size={16} className="text-[#58a6ff] shrink-0" aria-hidden="true" />
                    ) : (
                      <Folder size={16} className="text-[#58a6ff]/80 group-hover:text-[#58a6ff] shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-[14px] font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff] group-hover:underline transition-colors truncate">
                      {skill.title}
                    </span>
                  </div>

                  {/* Tech Stack Items Summary */}
                  <div className="lg:col-span-7 flex flex-wrap items-center gap-1.5">
                    {skill.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-0.5 rounded-md bg-[#21262d]/80 text-[#c9d1d9] border border-[#30363d]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Expand Trigger Label */}
                  <div className="lg:col-span-1 flex items-center justify-end gap-1 text-xs font-medium text-[#9198a1] group-hover:text-[#f0f6fc]">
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
                    className="px-4 sm:px-5 pb-5 pt-3 border-t border-[#21262d] bg-[#0d1117]/70"
                  >
                    <p className="text-[13px] sm:text-[14px] text-[#9198a1] mb-4 max-w-[75ch]">
                      {skill.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {skill.skills.map((detail, idx) => (
                        <div
                          key={idx}
                          className="rounded-md bg-[#161b22] border border-[#30363d] p-3.5 flex flex-col gap-2"
                        >
                          <div className="flex justify-between items-center gap-2 text-xs">
                            <span className="text-[#f0f6fc] font-medium">{detail.name}</span>
                            <span className="font-mono text-[10px] font-semibold text-[#58a6ff] bg-[#388bfd]/15 border border-[#388bfd]/30 px-2 py-0.5 rounded-full shrink-0">
                              {detail.tag}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 bg-[#21262d] h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-[#1f6feb] h-full rounded-full transition-all duration-500"
                                style={{ width: `${detail.level}%` }}
                              />
                            </div>
                            <span className="font-mono text-[11px] text-[#9198a1] tabular-nums w-8 text-right">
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
        <div className="bg-[#161b22] border-t border-[#30363d] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9198a1]">
          <span className="inline-flex items-center gap-1.5">
            <Layers size={13} className="text-[#58a6ff]" />
            <span>4 skill categories · ML, PEFT/Agents, Time-Series &amp; Algorithms</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[#3fb950]" />
            <span>Reproducible Research Code</span>
          </span>
        </div>
      </div>
    </section>
  );
};
