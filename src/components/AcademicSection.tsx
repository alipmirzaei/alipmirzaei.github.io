import React from 'react';
import { BookOpen, Calendar, GitCommitHorizontal, GraduationCap, School, Sparkles } from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import { ACADEMIC_HISTORY } from '../data/portfolioData';

export const AcademicSection: React.FC = () => {
  return (
    <section
      id="academic"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[#21262d]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-[#58a6ff]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#f0f6fc]">
            Academic Background &amp; Education
          </h2>
        </div>

        <span className="text-xs font-mono text-[#9198a1] bg-[#161b22] border border-[#30363d] px-2.5 py-1 rounded-full">
          {ACADEMIC_HISTORY.length} Degrees
        </span>
      </div>

      {/* GitHub Timeline / Releases Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {ACADEMIC_HISTORY.map((item) => {
          const isActive = item.status === 'ACTIVE_RESEARCH';
          return (
            <article
              key={item.shortCode}
              id={`academic-card-${item.shortCode}`}
              onMouseEnter={() => cyberAudio.playHover()}
              className="rounded-md border border-[#30363d] bg-[#161b22] hover:border-[#8b949e] transition-colors flex flex-col overflow-hidden"
            >
              {/* Release-Style Header */}
              <div className="px-5 py-3.5 bg-[#1c2128]/70 border-b border-[#30363d] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9198a1]">
                  <GitCommitHorizontal size={15} className="text-[#58a6ff]" aria-hidden="true" />
                  <span className="text-[#f0f6fc] font-semibold">{item.shortCode}</span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                    isActive
                      ? 'text-[#3fb950] bg-[#238636]/15 border-[#3fb950]/40'
                      : 'text-[#9198a1] bg-[#21262d] border-[#30363d]'
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]" />}
                  {isActive ? 'In Progress' : 'Completed'}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 bg-[#0d1117]/60">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#f0f6fc] mb-2 flex items-center gap-2">
                    <BookOpen size={18} className="text-[#58a6ff] shrink-0" aria-hidden="true" />
                    <span>{item.degree}</span>
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[#58a6ff] font-medium">
                      <School size={14} aria-hidden="true" />
                      <span>{item.institution}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#9198a1] font-mono text-xs">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <p className="text-[14px] text-[#9198a1] leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="pt-4 border-t border-[#21262d]">
                  <div className="text-xs font-medium text-[#f0f6fc] mb-2.5 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#58a6ff]" aria-hidden="true" />
                    <span>Core Academic Focus</span>
                  </div>
                  <ul className="space-y-2 text-[13px] text-[#c9d1d9]">
                    {item.details.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-[#3fb950] font-mono select-none" aria-hidden="true">
                          •
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
