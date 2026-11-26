import React from 'react';
import {
  BookOpen,
  Code2,
  FlaskConical,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import { BIO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenTerminal }) => {
  const handleResearchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    cyberAudio.playClick();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12"
    >
      {/* Profile & README Unified Single-Column GitHub Card */}
      <div className="rounded-md border border-[#30363d] bg-[#161b22] overflow-hidden shadow-lg">
        {/* Top Midnight-Slate Profile Header (Harmonized with Avatar Backdrop) */}
        <div className="relative px-5 sm:px-8 py-7 sm:py-9 bg-gradient-to-br from-[#1b2436] via-[#161b22] to-[#131822] border-b border-[#30363d]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* GitHub Profile Portrait */}
            <div className="relative shrink-0 self-start sm:self-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[3px] bg-gradient-to-b from-[#30363d] to-[#1f293d] shadow-md">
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
                className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center shadow"
              >
                <span className="w-3 h-3 rounded-full bg-[#3fb950]" />
              </span>
            </div>

            {/* Identity & Role */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <h1
                  id="hero-main-title"
                  className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-[-0.02em] text-[#f0f6fc]"
                >
                  {BIO_DATA.name}
                </h1>
                <span className="font-mono text-xs sm:text-sm text-[#9198a1] bg-[#0d1117]/80 border border-[#30363d] px-2.5 py-0.5 rounded-full">
                  @{BIO_DATA.githubUsername}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3fb950] bg-[#238636]/15 border border-[#3fb950]/40 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]" />
                  Open to Research &amp; AI Collaborations
                </span>
              </div>

              <p className="text-base sm:text-lg font-medium text-[#58a6ff] mb-3">
                {BIO_DATA.headline}
              </p>

              {/* Profile Quick Metadata Row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#9198a1]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap size={15} className="text-[#9198a1] shrink-0" />
                  <span>M.Sc. Data Mining · SBU</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-[#9198a1] shrink-0" />
                  <span>B.Sc. Computer Science · FUM</span>
                </span>
                <a
                  href={BIO_DATA.emailUrl}
                  onClick={() => cyberAudio.playClick()}
                  onMouseEnter={() => cyberAudio.playHover()}
                  className="inline-flex items-center gap-1.5 text-[#f0f6fc] hover:text-[#58a6ff] hover:underline transition-colors"
                >
                  <Mail size={14} className="text-[#9198a1] shrink-0" />
                  <span>{BIO_DATA.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded GitHub Profile README.md Panel */}
        <div className="bg-[#0d1117] px-5 sm:px-8 py-6 sm:py-7">
          <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#21262d]">
            <div className="flex items-center gap-2 font-mono text-xs text-[#9198a1]">
              <BookOpen size={14} className="text-[#9198a1]" />
              <span>
                <span className="text-[#f0f6fc] font-medium">{BIO_DATA.githubUsername}</span>
                {' / '}
                <span className="text-[#f0f6fc]">README.md</span>
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#9198a1] bg-[#161b22] border border-[#30363d] px-2 py-0.5 rounded-md">
              main
            </span>
          </div>

          <div className="space-y-3 max-w-[75ch] mb-6">
            <p
              id="hero-subtitle"
              className="text-[16px] sm:text-[18px] text-[#f0f6fc] leading-relaxed font-medium"
            >
              {BIO_DATA.subheadline}
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#9198a1] leading-relaxed">
              Graduate student in <strong className="text-[#f0f6fc] font-semibold">Data Mining</strong> at{' '}
              <strong className="text-[#58a6ff] font-semibold">Shahid Beheshti University (SBU)</strong>, with a
              B.Sc. in <strong className="text-[#f0f6fc] font-semibold">Computer Science</strong> from{' '}
              <strong className="text-[#f0f6fc] font-semibold">Ferdowsi University of Mashhad (FUM)</strong>.
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <a
              id="hero-btn-view-research"
              href="#projects"
              onClick={handleResearchClick}
              onMouseEnter={() => cyberAudio.playHover()}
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
              onClick={() => cyberAudio.playClick()}
              onMouseEnter={() => cyberAudio.playHover()}
              className="gh-btn px-4 py-2.5 min-h-[40px]"
            >
              <Github size={16} />
              <span>GitHub Profile</span>
            </a>

            <button
              type="button"
              id="hero-btn-terminal"
              onClick={() => {
                cyberAudio.playTerminalOpen();
                onOpenTerminal();
              }}
              onMouseEnter={() => cyberAudio.playHover()}
              className="gh-btn px-4 py-2.5 min-h-[40px]"
              title="Launch Interactive Terminal (~)"
            >
              <Terminal size={15} className="text-[#58a6ff]" />
              <span>Open Terminal</span>
              <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-[#0d1117] text-[#9198a1] border border-[#30363d]">
                ~
              </kbd>
            </button>
          </div>

          {/* Factual Portfolio Quick Index Strip */}
          <div className="mt-6 pt-5 border-t border-[#21262d] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9198a1]">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3572A5]" />
              <span>PyTorch &amp; Python Research</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Code2 size={14} className="text-[#58a6ff]" />
              <span>6 Featured Repositories</span>
            </span>
            <span>4 Core Technical Domains</span>
            <span>PEFT / LoRA · Time-Series · ViT · RAG</span>
          </div>
        </div>
      </div>
    </section>
  );
};
