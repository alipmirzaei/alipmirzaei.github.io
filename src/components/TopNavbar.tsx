import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Code2,
  FlaskConical,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { uiAudio } from '../utils/audio';
import { ACADEMIC_HISTORY, FEATURED_REPOSITORIES, TECH_STACK } from '../data/portfolioData';

interface TopNavbarProps {
  onOpenContact: () => void;
  onOpenSearch: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onOpenContact,
  onOpenSearch,
  soundEnabled,
  onToggleSound,
  isDarkTheme,
  onToggleTheme,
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
    uiAudio.playClick();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-40 w-full bg-[var(--gh-inset)]/95 backdrop-blur-md border-b border-[var(--gh-border)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16 gap-3">
        {/* GitHub-style Identity Breadcrumb */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          onMouseEnter={() => uiAudio.playHover()}
          className="flex items-center gap-2.5 shrink-0 min-w-0 group rounded-md py-1 px-1.5 -ml-1.5 hover:bg-[var(--gh-surface)] transition-colors"
        >
          <img
            src="assets/avatar.jpg"
            alt="Ali Mirzaei"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover border border-[var(--gh-border)] shrink-0"
          />
          <div className="flex items-center gap-1.5 text-[14px] truncate">
            <span className="font-semibold text-[var(--gh-text)] group-hover:text-[var(--gh-blue)] transition-colors">
              alipmirzaei
            </span>
            <span className="text-[var(--gh-muted)] hidden sm:inline">/</span>
            <span className="text-[var(--gh-muted)] font-normal hidden sm:inline truncate">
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
                onMouseEnter={() => uiAudio.playHover()}
                className={`relative h-full px-3 flex items-center gap-2 text-[14px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--gh-text)] font-semibold'
                    : 'text-[var(--gh-muted)] hover:text-[var(--gh-text)] font-medium'
                }`}
              >
                <Icon
                  size={15}
                  className={isActive ? 'text-[var(--gh-text)]' : 'text-[var(--gh-muted)]'}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className="px-1.5 py-0.5 text-[11px] font-medium leading-none rounded-full bg-[var(--gh-control)] text-[var(--gh-text)] border border-[var(--gh-border)]">
                    {item.count}
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1 right-1 h-[2px] rounded-t bg-[var(--gh-blue)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls Toolbar */}
        <div className="flex items-center gap-2 shrink-0">
          {/* GitHub Search / Command Palette Trigger */}
          <button
            type="button"
            id="command-palette-trigger-btn"
            onClick={() => {
              uiAudio.playSelect();
              onOpenSearch();
            }}
            onMouseEnter={() => uiAudio.playHover()}
            className="hidden md:inline-flex h-8 items-center gap-2 text-[12px] font-normal text-[var(--gh-muted)] hover:text-[var(--gh-text)] bg-[var(--gh-canvas)] hover:bg-[var(--gh-surface)] border border-[var(--gh-border)] hover:border-[var(--gh-muted)] rounded-md px-2.5 transition-colors cursor-pointer"
            title="Quick Jump & Search (Ctrl+K or /)"
          >
            <Search size={13} className="text-[var(--gh-muted)]" />
            <span>Type</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--gh-control)] text-[var(--gh-muted)] border border-[var(--gh-border)]">
              /
            </kbd>
            <span>to search</span>
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={() => {
              onToggleTheme();
              uiAudio.playToggle(!isDarkTheme);
            }}
            onMouseEnter={() => uiAudio.playHover()}
            title={isDarkTheme ? 'Switch to Light Mode' : 'Switch to Midnight Slate Dark Mode'}
            aria-label={isDarkTheme ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-8 w-8 flex items-center justify-center rounded-md border border-[var(--gh-border)] bg-[var(--gh-surface)] hover:bg-[var(--gh-control-hover)] text-[var(--gh-muted)] hover:text-[var(--gh-text)] transition-colors cursor-pointer"
          >
            {isDarkTheme ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Audio Toggle */}
          <button
            type="button"
            id="sound-toggle-btn"
            onClick={() => {
              onToggleSound();
              uiAudio.playToggle(!soundEnabled);
            }}
            onMouseEnter={() => uiAudio.playHover()}
            title={soundEnabled ? 'Sound FX: On (Click to Mute)' : 'Sound FX: Muted (Click to Enable)'}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={soundEnabled}
            className={`h-8 w-8 flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-[var(--gh-surface)] border-[var(--gh-border)] text-[var(--gh-blue)] hover:border-[var(--gh-muted)] hover:bg-[var(--gh-control-hover)]'
                : 'bg-[var(--gh-canvas)] border-[var(--gh-border)] text-[var(--gh-muted)] hover:text-[var(--gh-text)] hover:bg-[var(--gh-surface)]'
            }`}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Primary Contact Action */}
          <button
            type="button"
            id="header-contact-btn"
            onClick={() => {
              uiAudio.playClick();
              onOpenContact();
            }}
            onMouseEnter={() => uiAudio.playHover()}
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
              uiAudio.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden h-8 w-8 rounded-md border border-[var(--gh-border)] bg-[var(--gh-surface)] text-[var(--gh-text)] hover:bg-[var(--gh-control-hover)] flex items-center justify-center cursor-pointer transition-colors"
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
          className="lg:hidden border-t border-[var(--gh-border)] bg-[var(--gh-canvas)] px-4 py-4 space-y-3 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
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
                      ? 'bg-[var(--gh-surface)] text-[var(--gh-text)] font-semibold border border-[var(--gh-border)]'
                      : 'text-[var(--gh-muted)] hover:text-[var(--gh-text)] hover:bg-[var(--gh-surface)]/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      size={15}
                      className={isActive ? 'text-[var(--gh-blue)]' : 'text-[var(--gh-muted)]'}
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="px-2 py-0.5 text-[11px] rounded-full bg-[var(--gh-control)] text-[var(--gh-muted)] border border-[var(--gh-border)]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[var(--gh-border)] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                uiAudio.playClick();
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
                uiAudio.playSelect();
                onOpenSearch();
              }}
              className="w-full py-2.5 gh-btn min-h-[44px]"
            >
              <Search size={15} className="text-[var(--gh-blue)]" />
              <span>Quick Jump &amp; Search</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
