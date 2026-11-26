import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Code2,
  FlaskConical,
  GraduationCap,
  Mail,
  Menu,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import { ACADEMIC_HISTORY, FEATURED_REPOSITORIES, TECH_STACK } from '../data/portfolioData';

interface TopNavbarProps {
  onOpenContact: () => void;
  onOpenTerminal: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onOpenContact,
  onOpenTerminal,
  soundEnabled,
  onToggleSound,
}) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'academic', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Overview', icon: BookOpen },
    { id: 'skills', label: 'Stack', count: TECH_STACK.length, icon: Code2 },
    { id: 'projects', label: 'Repositories', count: FEATURED_REPOSITORIES.length, icon: FlaskConical },
    { id: 'academic', label: 'Academic', count: ACADEMIC_HISTORY.length, icon: GraduationCap },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    cyberAudio.playClick();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-40 w-full bg-[#010409]/95 backdrop-blur-md border-b border-[#30363d]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16 gap-3">
        {/* GitHub-style Identity Breadcrumb */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          onMouseEnter={() => cyberAudio.playHover()}
          className="flex items-center gap-2.5 shrink-0 min-w-0 group rounded-md py-1 px-1.5 -ml-1.5 hover:bg-[#161b22] transition-colors"
        >
          <img
            src="assets/avatar.jpg"
            alt="Ali Mirzaei"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover border border-[#30363d] shrink-0"
          />
          <div className="flex items-center gap-1.5 text-[14px] truncate">
            <span className="font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-colors">
              alipmirzaei
            </span>
            <span className="text-[#9198a1] hidden sm:inline">/</span>
            <span className="text-[#9198a1] font-normal hidden sm:inline truncate">
              portfolio
            </span>
          </div>
        </a>

        {/* GitHub Underline Tab Navigation (Desktop) */}
        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-1 h-full">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => cyberAudio.playHover()}
                className={`relative h-full px-3 flex items-center gap-2 text-[14px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#f0f6fc] font-semibold'
                    : 'text-[#9198a1] hover:text-[#f0f6fc] font-medium'
                }`}
              >
                <Icon
                  size={15}
                  className={isActive ? 'text-[#f0f6fc]' : 'text-[#9198a1]'}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="px-1.5 py-0.5 text-[11px] font-medium leading-none rounded-full bg-[#21262d] text-[#f0f6fc] border border-[#30363d]">
                    {item.count}
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1 right-1 h-[2px] rounded-t bg-[#58a6ff]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls Toolbar */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Audio Toggle */}
          <button
            type="button"
            id="sound-toggle-btn"
            onClick={() => {
              onToggleSound();
              cyberAudio.playToggle(!soundEnabled);
            }}
            onMouseEnter={() => cyberAudio.playHover()}
            title={soundEnabled ? 'Sound FX: On (Click to Mute)' : 'Sound FX: Muted (Click to Enable)'}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={soundEnabled}
            className={`h-8 w-8 flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-[#161b22] border-[#30363d] text-[#58a6ff] hover:border-[#8b949e] hover:bg-[#21262d]'
                : 'bg-[#0d1117] border-[#30363d] text-[#9198a1] hover:text-[#f0f6fc] hover:bg-[#161b22]'
            }`}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Command / Terminal Trigger */}
          <button
            type="button"
            id="terminal-cli-trigger-btn"
            onClick={() => {
              cyberAudio.playTerminalOpen();
              onOpenTerminal();
            }}
            onMouseEnter={() => cyberAudio.playHover()}
            className="hidden md:inline-flex h-8 items-center gap-2 text-[12px] font-medium text-[#9198a1] hover:text-[#f0f6fc] bg-[#0d1117] hover:bg-[#161b22] border border-[#30363d] hover:border-[#8b949e] rounded-md px-2.5 transition-colors cursor-pointer"
            title="Launch Interactive Terminal (~)"
          >
            <Terminal size={13} className="text-[#58a6ff]" />
            <span>Terminal</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#21262d] text-[#9198a1] border border-[#30363d]">
              ~
            </kbd>
          </button>

          {/* Primary Contact Action */}
          <button
            type="button"
            id="header-contact-btn"
            onClick={() => {
              cyberAudio.playClick();
              onOpenContact();
            }}
            onMouseEnter={() => cyberAudio.playHover()}
            className="hidden sm:inline-flex h-8 px-3 gh-btn-primary text-[13px]"
          >
            <Mail size={14} />
            <span>Contact</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            id="mobile-menu-toggle-btn"
            onClick={() => {
              cyberAudio.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden h-8 w-8 rounded-md border border-[#30363d] bg-[#161b22] text-[#f0f6fc] hover:bg-[#21262d] flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#30363d] bg-[#0d1117] px-4 py-4 space-y-3 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-2.5 px-3 rounded-md text-[14px] flex items-center justify-between min-h-[44px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#161b22] text-[#f0f6fc] font-semibold border border-[#30363d]'
                      : 'text-[#9198a1] hover:text-[#f0f6fc] hover:bg-[#161b22]/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon size={15} className={isActive ? 'text-[#58a6ff]' : 'text-[#9198a1]'} />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="px-2 py-0.5 text-[11px] rounded-full bg-[#21262d] text-[#9198a1] border border-[#30363d]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#30363d] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                cyberAudio.playClick();
                onOpenContact();
              }}
              className="w-full py-2.5 gh-btn-primary min-h-[44px]"
            >
              <Mail size={15} />
              <span>Contact / Send Message</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                cyberAudio.playTerminalOpen();
                onOpenTerminal();
              }}
              className="w-full py-2.5 gh-btn min-h-[44px]"
            >
              <Terminal size={15} className="text-[#58a6ff]" />
              <span>Open Terminal CLI</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
