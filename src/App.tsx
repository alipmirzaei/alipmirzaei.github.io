import React, { useState, useEffect } from 'react';
import { TopNavbar } from './components/TopNavbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicSection } from './components/AcademicSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { RepoInspectorModal } from './components/RepoInspectorModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { FeaturedRepo } from './types';
import { uiAudio } from './utils/audio';

const STORAGE_SCHEME_KEY = 'alipmirzaei_color_scheme';

function getInitialDarkTheme(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_SCHEME_KEY);
    if (stored === 'light') return false;
    if (stored === 'dark') return true;
  } catch {
    // fallback
  }
  return true;
}

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectedRepo, setInspectedRepo] = useState<FeaturedRepo | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(uiAudio.enabled);
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(getInitialDarkTheme);

  // Sync <meta name="color-scheme"> when theme state changes or across tabs
  useEffect(() => {
    const scheme = isDarkTheme ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', scheme);
    }
    try {
      localStorage.setItem(STORAGE_SCHEME_KEY, scheme);
    } catch {
      // ignore storage errors
    }
  }, [isDarkTheme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_SCHEME_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setIsDarkTheme(e.newValue === 'dark');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Global hotkeys: Ctrl/Cmd+K or '/' to open GitHub Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const inField = activeTag === 'input' || activeTag === 'textarea';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        uiAudio.playSelect();
        setSearchOpen((prev) => !prev);
      } else if (e.key === '/' && !inField && !inspectedRepo) {
        e.preventDefault();
        uiAudio.playSelect();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedRepo]);

  const handleToggleSound = () => {
    const nextVal = !soundEnabled;
    uiAudio.setEnabled(nextVal);
    setSoundEnabled(nextVal);
  };

  const handleToggleTheme = () => {
    setIsDarkTheme((prev) => !prev);
  };

  const handleOpenContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[var(--gh-canvas)] text-[var(--gh-text)] overflow-x-hidden flex flex-col">
      {/* GitHub Global Header */}
      <TopNavbar
        onOpenContact={handleOpenContact}
        onOpenSearch={() => setSearchOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isDarkTheme={isDarkTheme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Single-Column Page Flow */}
      <main className="relative z-10 flex-1 flex flex-col">
        <HeroSection onOpenSearch={() => setSearchOpen(true)} />
        <SkillsSection />
        <ProjectsSection onInspectRepo={(repo) => setInspectedRepo(repo)} />
        <AcademicSection />
        <ContactSection onOpenSearch={() => setSearchOpen(true)} />
      </main>

      {/* GitHub-Style Footer */}
      <Footer onOpenSearch={() => setSearchOpen(true)} />

      {/* GitHub Command Palette (<dialog>) */}
      <CommandPaletteModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectRepo={(repo) => setInspectedRepo(repo)}
        onToggleTheme={handleToggleTheme}
        onToggleSound={handleToggleSound}
        isDarkTheme={isDarkTheme}
        soundEnabled={soundEnabled}
      />

      {/* Repository Benchmarks & Specs Inspector (<dialog>) */}
      <RepoInspectorModal
        repo={inspectedRepo}
        onClose={() => setInspectedRepo(null)}
      />
    </div>
  );
}

export default App;
