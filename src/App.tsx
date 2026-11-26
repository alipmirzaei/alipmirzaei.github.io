import React, { useState, useEffect } from 'react';
import { TopNavbar } from './components/TopNavbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicSection } from './components/AcademicSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TerminalModal } from './components/TerminalModal';
import { cyberAudio } from './utils/audio';

export function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(cyberAudio.enabled);

  // Global hotkey: ~ or ` to toggle Terminal CLI
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          e.preventDefault();
          setTerminalOpen((prev) => {
            if (!prev) {
              cyberAudio.playTerminalOpen();
            } else {
              cyberAudio.playTerminalClose();
            }
            return !prev;
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleSound = () => {
    const nextVal = !soundEnabled;
    cyberAudio.setEnabled(nextVal);
    setSoundEnabled(nextVal);
  };

  const handleOpenContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0d1117] text-[#f0f6fc] overflow-x-hidden flex flex-col">
      {/* GitHub Global Header */}
      <TopNavbar
        onOpenContact={handleOpenContact}
        onOpenTerminal={() => setTerminalOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main Single-Column Page Flow */}
      <main className="relative z-10 flex-1 flex flex-col">
        <HeroSection onOpenTerminal={() => setTerminalOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <AcademicSection />
        <ContactSection onOpenTerminal={() => setTerminalOpen(true)} />
      </main>

      {/* GitHub-Style Footer */}
      <Footer onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Native <dialog> Interactive Terminal CLI */}
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleSound={handleToggleSound}
      />
    </div>
  );
}

export default App;
