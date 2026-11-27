import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Search, Send } from 'lucide-react';
import { uiAudio } from '../utils/audio';
import { BIO_DATA } from '../data/portfolioData';

interface FooterProps {
  onOpenSearch: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSearch }) => {
  const scrollToTop = () => {
    uiAudio.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-[var(--gh-border)] bg-[var(--gh-canvas)] text-[var(--gh-muted)] text-xs py-8 mt-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Identity & Copyright */}
        <div className="flex items-center gap-2.5">
          <img
            src="assets/avatar.jpg"
            alt="Ali Mirzaei"
            width={22}
            height={22}
            className="w-5 h-5 rounded-full object-cover border border-[var(--gh-border)]"
          />
          <span>
            &copy; {new Date().getFullYear()} {BIO_DATA.name}
          </span>
          <span className="text-[var(--gh-border)]" aria-hidden="true">
            ·
          </span>
          <span>AI &amp; Data Science Researcher</span>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={BIO_DATA.emailUrl}
            onClick={() => uiAudio.playClick()}
            onMouseEnter={() => uiAudio.playHover()}
            className="hover:text-[var(--gh-blue)] transition-colors inline-flex items-center gap-1.5"
            title="Send Email"
          >
            <Mail size={13} />
            <span>Email</span>
          </a>

          <a
            href={BIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => uiAudio.playClick()}
            onMouseEnter={() => uiAudio.playHover()}
            className="hover:text-[var(--gh-blue)] transition-colors inline-flex items-center gap-1.5"
          >
            <Github size={13} />
            <span>GitHub</span>
          </a>

          <a
            href={BIO_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => uiAudio.playClick()}
            onMouseEnter={() => uiAudio.playHover()}
            className="hover:text-[var(--gh-blue)] transition-colors inline-flex items-center gap-1.5"
          >
            <Linkedin size={13} />
            <span>LinkedIn</span>
          </a>

          <a
            href={BIO_DATA.telegram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => uiAudio.playClick()}
            onMouseEnter={() => uiAudio.playHover()}
            className="hover:text-[var(--gh-blue)] transition-colors inline-flex items-center gap-1.5"
          >
            <Send size={13} />
            <span>Telegram</span>
          </a>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              uiAudio.playSelect();
              onOpenSearch();
            }}
            onMouseEnter={() => uiAudio.playHover()}
            className="gh-btn px-2.5 py-1.5 text-xs"
          >
            <Search size={12} className="text-[var(--gh-blue)]" />
            <span>Jump</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => uiAudio.playHover()}
            className="gh-btn px-2.5 py-1.5 text-xs"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
