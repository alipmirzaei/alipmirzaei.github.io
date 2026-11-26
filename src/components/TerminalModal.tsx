import React, { useState, useEffect, useRef, useId } from 'react';
import { CornerDownLeft, Maximize2, Minimize2, Terminal as TerminalIcon, X } from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import {
  ACADEMIC_HISTORY,
  BIO_DATA,
  CONTACT_CHANNELS,
  FEATURED_REPOSITORIES,
  RESEARCH_INTERESTS,
  TECH_STACK,
} from '../data/portfolioData';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleSound: () => void;
}

interface CommandLog {
  id: string;
  type: 'in' | 'out' | 'err' | 'sys';
  text: string;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  onClose,
  onToggleSound,
}) => {
  const [logs, setLogs] = useState<CommandLog[]>([
    { id: '1', type: 'sys', text: 'Ali Mirzaei — Interactive Portfolio CLI (alipmirzaei@github.io)' },
    {
      id: '2',
      type: 'sys',
      text: 'Type "help" to inspect repositories, research interests, academic history, or controls.',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();

  // Sync open state with native <dialog>.showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleDialogCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    cyberAudio.playTerminalClose();
    onClose();
  };

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    const args = cmd.split(/\s+/);
    const primary = args[0];

    const newLogs: CommandLog[] = [...logs, { id: String(Date.now()), type: 'in', text: `$ ${rawCmd}` }];

    switch (primary) {
      case 'help':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: `AVAILABLE COMMANDS:
  help               - Display this instruction directory
  bio / whoami       - Display full researcher profile and biography
  interests          - List focus & research interest domains
  projects / repos   - List all featured GitHub repositories
  cat <repo_name>    - Inspect repository spec (e.g., "cat vit", "cat lora")
  skills / stack     - Display ML, PEFT, Time-Series & Algorithms stack
  academic / edu     - Display M.Sc. (SBU) & B.Sc. (FUM) details
  contact            - View email, LinkedIn, Telegram, and GitHub
  audio              - Toggle interactive sound effects
  ping               - Test compute latency
  clear              - Clear terminal buffer
  exit / quit        - Close terminal modal`,
        });
        break;

      case 'bio':
      case 'whoami':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: `[ALI MIRZAEI — RESEARCH PROFILE]
Name:       ${BIO_DATA.name} (@${BIO_DATA.githubUsername})
Role:       ${BIO_DATA.headline}
Education:  M.Sc. in Data Mining @ Shahid Beheshti University (SBU)
            B.Sc. in Computer Science @ Ferdowsi University of Mashhad (FUM)
Email:      ${BIO_DATA.email}
Summary:    ${BIO_DATA.subheadline}`,
        });
        break;

      case 'interests':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: RESEARCH_INTERESTS.map(
            (int) => `• [${int.code}] ${int.title}\n  ${int.summary}`
          ).join('\n\n'),
        });
        break;

      case 'projects':
      case 'repos':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: FEATURED_REPOSITORIES.map(
            (repo) =>
              `• ${repo.name} (${repo.focus})\n  ${repo.description}\n  Stack: ${repo.stack.join(', ')}\n  URL: ${repo.repoUrl}`
          ).join('\n\n'),
        });
        break;

      case 'cat': {
        const query = args.slice(1).join(' ');
        if (!query) {
          cyberAudio.playError();
          newLogs.push({
            id: String(Date.now() + 1),
            type: 'err',
            text: 'Usage: cat <repo_name>. Example: "cat vit", "cat lora", "cat ecg", "cat libpilot"',
          });
          break;
        }
        const match = FEATURED_REPOSITORIES.find(
          (r) =>
            r.name.toLowerCase().includes(query) ||
            r.focus.toLowerCase().includes(query) ||
            r.code.toLowerCase().includes(query)
        );
        if (match) {
          const metricsLine = match.metrics
            ? match.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')
            : '';
          newLogs.push({
            id: String(Date.now() + 1),
            type: 'out',
            text: `[${match.name}] — ${match.focus}
${match.description}
${metricsLine ? `Metrics: ${metricsLine}\n` : ''}Stack:   ${match.stack.join(', ')}
URL:     ${match.repoUrl}

Highlights:
${match.keyHighlights.map((h) => `  - ${h}`).join('\n')}`,
          });
        } else {
          cyberAudio.playError();
          newLogs.push({
            id: String(Date.now() + 1),
            type: 'err',
            text: `No repository matching "${query}". Type "repos" to list all repositories.`,
          });
        }
        break;
      }

      case 'skills':
      case 'stack':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: TECH_STACK.map(
            (cat) => `• ${cat.title}\n  ${cat.items.join(' · ')}`
          ).join('\n\n'),
        });
        break;

      case 'academic':
      case 'edu':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: ACADEMIC_HISTORY.map(
            (deg) =>
              `• ${deg.degree} — ${deg.institution} (${deg.period})\n  ${deg.description}`
          ).join('\n\n'),
        });
        break;

      case 'contact':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: CONTACT_CHANNELS.map((c) => `• ${c.name}: ${c.value}`).join('\n'),
        });
        break;

      case 'audio':
        onToggleSound();
        cyberAudio.playToggle(!cyberAudio.enabled);
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'sys',
          text: `Audio FX toggled (${!cyberAudio.enabled ? 'ENABLED' : 'MUTED'}).`,
        });
        break;

      case 'ping':
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'out',
          text: `PING alipmirzaei.github.io: 64 bytes ttl=64 time=${(Math.random() * 6 + 11).toFixed(1)} ms`,
        });
        break;

      case 'clear':
        cyberAudio.playClick();
        setLogs([]);
        return;

      case 'exit':
      case 'quit':
        cyberAudio.playTerminalClose();
        onClose();
        return;

      case '':
        break;

      default:
        cyberAudio.playError();
        newLogs.push({
          id: String(Date.now() + 1),
          type: 'err',
          text: `Command not recognized: '${rawCmd}'. Type 'help' for valid commands.`,
        });
        break;
    }

    if (
      primary !== 'clear' &&
      primary !== 'audio' &&
      primary !== '' &&
      [
        'help',
        'bio',
        'whoami',
        'projects',
        'repos',
        'cat',
        'skills',
        'stack',
        'academic',
        'edu',
        'contact',
        'interests',
        'ping',
      ].includes(primary)
    ) {
      cyberAudio.playCommandExecute();
    }

    setLogs(newLogs);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (e.key === 'Enter') {
      if (inputVal.trim()) {
        setHistory((prev) => [...prev, inputVal]);
        setHistoryIdx(-1);
      }
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cyberAudio.playClick();
      if (history.length > 0) {
        const nextIdx = historyIdx + 1 < history.length ? historyIdx + 1 : historyIdx;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      cyberAudio.playClick();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    } else if (e.key.length === 1) {
      cyberAudio.playKeypress();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="terminal-modal-window"
      aria-labelledby={titleId}
      onCancel={handleDialogCancel}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isOutsideDialog(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (dialogRef.current && pressedOutsideRef.current && isOutsideDialog(e, dialogRef.current)) {
          cyberAudio.playTerminalClose();
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className={`m-auto p-0 bg-[#0d1117] text-[#f0f6fc] border border-[#30363d] rounded-lg shadow-2xl overflow-hidden open:flex flex-col transition-all duration-200 ${
        isMaximized
          ? 'w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] max-w-none max-h-none'
          : 'w-[calc(100vw-1.5rem)] sm:w-[620px] md:w-[700px] h-[480px] md:h-[520px] max-h-[85vh]'
      }`}
    >
      {/* GitHub Codespaces / CLI Window Header Bar */}
      <div className="bg-[#161b22] border-b border-[#30363d] px-4 py-2.5 flex items-center justify-between font-mono text-xs select-none shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#30363d]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#30363d]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#30363d]" />
          </div>
          <TerminalIcon size={14} className="text-[#58a6ff]" aria-hidden="true" />
          <h1 id={titleId} className="text-[#f0f6fc] font-semibold text-xs">
            alipmirzaei — interactive-cli
          </h1>
        </div>

        <div className="flex items-center gap-1.5 text-[#9198a1]">
          <button
            type="button"
            onClick={() => {
              cyberAudio.playClick();
              setIsMaximized(!isMaximized);
            }}
            className="hover:text-[#f0f6fc] hover:bg-[#21262d] p-1.5 rounded-md cursor-pointer transition-colors"
            title={isMaximized ? 'Restore' : 'Maximize'}
            aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
          >
            {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
          <button
            type="button"
            onClick={() => {
              cyberAudio.playTerminalClose();
              onClose();
            }}
            className="hover:text-[#f85149] hover:bg-[#21262d] p-1.5 rounded-md cursor-pointer transition-colors"
            title="Close (Esc)"
            aria-label="Close terminal"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Terminal Output Log Area */}
      <div
        className="flex-1 p-4 overflow-y-auto font-mono text-[12px] md:text-[13px] leading-relaxed flex flex-col gap-2 bg-[#0d1117]"
        onClick={() => inputRef.current?.focus()}
      >
        {logs.map((log) => (
          <div
            key={log.id}
            className={`whitespace-pre-wrap ${
              log.type === 'in'
                ? 'text-[#58a6ff] font-semibold'
                : log.type === 'err'
                ? 'text-[#f85149]'
                : log.type === 'sys'
                ? 'text-[#3fb950] font-medium'
                : 'text-[#e6edf3]'
            }`}
          >
            {log.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Terminal Input Prompt */}
      <div className="bg-[#161b22] border-t border-[#30363d] px-4 py-2.5 flex items-center gap-2 font-mono text-[13px] shrink-0">
        <span className="text-[#3fb950] font-bold select-none" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          type="text"
          aria-label="Terminal command input"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type 'help', 'repos', 'cat lora', 'bio'..."
          className="flex-1 bg-transparent text-[#f0f6fc] outline-none font-mono text-[13px] placeholder:text-[#6e7681]"
          autoFocus
        />
        <button
          type="button"
          onClick={() => {
            cyberAudio.playKeypress();
            handleCommand(inputVal);
            setInputVal('');
          }}
          className="text-[#9198a1] hover:text-[#58a6ff] p-1.5 rounded-md hover:bg-[#21262d] cursor-pointer transition-colors"
          aria-label="Run command"
        >
          <CornerDownLeft size={14} />
        </button>
      </div>
    </dialog>
  );
};
