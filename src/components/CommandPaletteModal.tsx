import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Code2,
  Copy,
  FlaskConical,
  Github,
  GraduationCap,
  Mail,
  Moon,
  Search,
  Sun,
  Volume2,
  X,
} from 'lucide-react';
import { FeaturedRepo } from '../types';
import { BIO_DATA, FEATURED_REPOSITORIES } from '../data/portfolioData';
import { uiAudio } from '../utils/audio';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRepo: (repo: FeaturedRepo) => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  isDarkTheme: boolean;
  soundEnabled: boolean;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Repositories' | 'Actions';
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectRepo,
  onToggleTheme,
  onToggleSound,
  isDarkTheme,
  soundEnabled,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setQuery('');
      setActiveIndex(0);
      dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 30);
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const jumpTo = (id: string) => {
    uiAudio.playSelect();
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const items: PaletteItem[] = useMemo(() => {
    const nav: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'Navigation',
        label: 'Go to Overview & README',
        hint: '#home',
        icon: <BookOpen size={15} className="text-[var(--gh-muted)]" />,
        action: () => jumpTo('home'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Go to Core Skills & Technical Stack',
        hint: '#skills',
        icon: <Code2 size={15} className="text-[var(--gh-muted)]" />,
        action: () => jumpTo('skills'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Go to Research & Pinned Repositories',
        hint: '#projects',
        icon: <FlaskConical size={15} className="text-[var(--gh-muted)]" />,
        action: () => jumpTo('projects'),
      },
      {
        id: 'nav-academic',
        group: 'Navigation',
        label: 'Go to Academic Timeline',
        hint: '#academic',
        icon: <GraduationCap size={15} className="text-[var(--gh-muted)]" />,
        action: () => jumpTo('academic'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Go to Contact & Collaboration',
        hint: '#contact',
        icon: <Mail size={15} className="text-[var(--gh-muted)]" />,
        action: () => jumpTo('contact'),
      },
    ];

    const repos: PaletteItem[] = FEATURED_REPOSITORIES.map((repo) => ({
      id: `repo-${repo.id}`,
      group: 'Repositories',
      label: repo.name,
      hint: repo.focus,
      icon: <BookMarked size={15} className="text-[var(--gh-blue)]" />,
      action: () => {
        uiAudio.playSelect();
        onClose();
        setTimeout(() => onSelectRepo(repo), 40);
      },
    }));

    const actions: PaletteItem[] = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy email (${BIO_DATA.email})`,
        hint: 'Clipboard',
        icon: <Copy size={15} className="text-[var(--gh-muted)]" />,
        action: () => {
          navigator.clipboard.writeText(BIO_DATA.email);
          uiAudio.playCopy();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: isDarkTheme ? 'Switch to GitHub Light theme' : 'Switch to Midnight Slate Dark theme',
        hint: 'Appearance',
        icon: isDarkTheme ? (
          <Sun size={15} className="text-[var(--gh-muted)]" />
        ) : (
          <Moon size={15} className="text-[var(--gh-muted)]" />
        ),
        action: () => {
          onToggleTheme();
          uiAudio.playToggle(!isDarkTheme);
          onClose();
        },
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: soundEnabled ? 'Mute workspace sound effects' : 'Enable workspace sound effects',
        hint: 'Audio',
        icon: <Volume2 size={15} className="text-[var(--gh-muted)]" />,
        action: () => {
          onToggleSound();
          uiAudio.playToggle(!soundEnabled);
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile (@alipmirzaei)',
        hint: 'External',
        icon: <Github size={15} className="text-[var(--gh-muted)]" />,
        action: () => {
          uiAudio.playClick();
          window.open(BIO_DATA.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...repos, ...nav, ...actions];
  }, [isDarkTheme, soundEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filtered[activeIndex];
      if (chosen) chosen.action();
    } else if (e.key.length === 1) {
      uiAudio.playKeypress();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="command-palette-modal"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        uiAudio.playClick();
        onClose();
      }}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isOutsideDialog(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (dialogRef.current && pressedOutsideRef.current && isOutsideDialog(e, dialogRef.current)) {
          uiAudio.playClick();
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className="mx-auto mt-16 sm:mt-24 p-0 bg-[var(--gh-surface)] text-[var(--gh-text)] border border-[var(--gh-border)] rounded-lg shadow-2xl overflow-hidden open:flex flex-col w-[calc(100vw-1.5rem)] sm:w-[580px] max-h-[75vh]"
    >
      <h1 id={titleId} className="sr-only">
        Command Palette Search
      </h1>

      {/* Search Bar */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--gh-border)] bg-[var(--gh-canvas)]">
        <Search size={16} className="text-[var(--gh-muted)] shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          aria-label="Search repositories, sections, or quick actions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search repositories, sections, or actions..."
          className="flex-1 bg-transparent text-sm text-[var(--gh-text)] placeholder:text-[var(--gh-muted)] outline-none"
        />
        <button
          type="button"
          onClick={() => {
            uiAudio.playClick();
            onClose();
          }}
          aria-label="Close command palette"
          className="text-[var(--gh-muted)] hover:text-[var(--gh-text)] p-1 rounded-md cursor-pointer"
        >
          <X size={15} />
        </button>
      </div>

      {/* Results List */}
      <div className="overflow-y-auto p-2 space-y-1 max-h-[52vh]">
        {filtered.length === 0 ? (
          <div className="py-8 text-center text-xs text-[var(--gh-muted)]">
            No matching sections, repositories, or actions for &quot;{query}&quot;.
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-md flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--gh-blue-emphasis)]/15 text-[var(--gh-text)] border border-[var(--gh-blue)]/40'
                    : 'text-[var(--gh-text-body)] hover:bg-[var(--gh-control)] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="shrink-0">{item.icon}</span>
                  <span className="truncate font-medium">{item.label}</span>
                </span>
                <span className="text-[11px] font-mono text-[var(--gh-muted)] shrink-0">
                  {item.hint}
                </span>
              </button>
            );
          })
        )}
      </div>

      {/* Footer Keyboard Hints */}
      <div className="px-4 py-2 border-t border-[var(--gh-border)] bg-[var(--gh-canvas)] flex items-center justify-between text-[11px] text-[var(--gh-muted)]">
        <div className="flex items-center gap-3">
          <span>
            <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--gh-control)] border border-[var(--gh-border)]">
              ↑↓
            </kbd>{' '}
            Navigate
          </span>
          <span>
            <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--gh-control)] border border-[var(--gh-border)]">
              ↵
            </kbd>{' '}
            Select
          </span>
        </div>
        <span>
          <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--gh-control)] border border-[var(--gh-border)]">
            Esc
          </kbd>{' '}
          Close
        </span>
      </div>
    </dialog>
  );
};
