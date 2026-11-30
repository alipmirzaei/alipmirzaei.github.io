import React, { useEffect, useId, useRef, useState } from 'react';
import {
  BookMarked,
  Check,
  Copy,
  ExternalLink,
  FileText,
  GitFork,
  Github,
  Layers,
  Star,
  TerminalSquare,
  X,
} from 'lucide-react';
import { FeaturedRepo } from '../types';
import { uiAudio } from '../utils/audio';
import { getFocusColor } from '../data/repoTheme';

interface RepoInspectorModalProps {
  repo: FeaturedRepo | null;
  onClose: () => void;
}

export const RepoInspectorModal: React.FC<RepoInspectorModalProps> = ({ repo, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copiedLogs, setCopiedLogs] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (repo && !dialog.open) {
      setCopiedLogs(false);
      dialog.showModal();
      setTimeout(() => closeBtnRef.current?.focus(), 30);
    } else if (!repo && dialog.open) {
      dialog.close();
    }
  }, [repo]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handleCopyLogs = () => {
    if (!repo) return;
    uiAudio.playCopy();
    navigator.clipboard.writeText(repo.telemetryLogs.join('\n'));
    setCopiedLogs(true);
    setTimeout(() => setCopiedLogs(false), 2200);
  };

  const dotColor = repo ? getFocusColor(repo.focus) : '#58a6ff';

  return (
    <dialog
      ref={dialogRef}
      id="repo-inspector-modal"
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
      className="m-auto p-0 bg-[var(--gh-canvas)] text-[var(--gh-text)] border border-[var(--gh-border)] rounded-lg shadow-2xl overflow-hidden open:flex flex-col w-[calc(100vw-1.5rem)] sm:w-[680px] md:w-[760px] max-h-[88vh]"
    >
      {repo && (
        <>
          {/* Header Bar */}
          <div className="bg-[var(--gh-surface)] border-b border-[var(--gh-border)] px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <BookMarked size={16} className="text-[var(--gh-muted)] shrink-0" aria-hidden="true" />
              <h1
                id={titleId}
                className="font-mono text-sm sm:text-base font-semibold text-[var(--gh-text)] truncate"
              >
                <span className="text-[var(--gh-muted)] font-normal">alipmirzaei / </span>
                <span className="text-[var(--gh-blue)]">{repo.name}</span>
              </h1>
              <span className="shrink-0 text-[11px] font-medium text-[var(--gh-muted)] border border-[var(--gh-border)] rounded-full px-2 py-0.5 leading-none">
                Public
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                uiAudio.playClick();
                onClose();
              }}
              aria-label="Close repository details"
              className="text-[var(--gh-muted)] hover:text-[var(--gh-text)] hover:bg-[var(--gh-control-hover)] p-1.5 rounded-md cursor-pointer transition-colors shrink-0"
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
            {/* Overview & Topics */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5 text-xs text-[var(--gh-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: dotColor }}
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[var(--gh-text)]">{repo.focus}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{repo.code}</span>
                {typeof repo.stars === 'number' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Star size={12} className="text-[#d29922]" aria-hidden="true" />
                      <span>{repo.stars}</span>
                    </span>
                  </>
                )}
                {typeof repo.forks === 'number' && (
                  <span className="inline-flex items-center gap-1 font-mono">
                    <GitFork size={12} aria-hidden="true" />
                    <span>{repo.forks}</span>
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-[15px] text-[var(--gh-text-body)] leading-relaxed mb-4">
                {repo.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {repo.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--gh-topic-bg)] text-[var(--gh-blue)] border border-[var(--gh-topic-border)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Full Metrics Grid */}
            {repo.metrics && repo.metrics.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--gh-muted)] mb-2.5 flex items-center gap-1.5">
                  <Layers size={13} className="text-[var(--gh-blue)]" aria-hidden="true" />
                  <span>
                    {repo.isAutoSynced ? 'GitHub Repository Snapshot' : 'Reported Benchmarks & Parameters'}
                  </span>
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {repo.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-md bg-[var(--gh-surface)] border border-[var(--gh-border)] p-3"
                    >
                      <div className="font-mono text-[10px] text-[var(--gh-muted)] mb-1">
                        {m.label}
                      </div>
                      <div className="font-mono text-sm font-semibold text-[var(--gh-text)] tabular-nums">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Architectural Highlights */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--gh-muted)] mb-2.5 flex items-center gap-1.5">
                <FileText size={13} className="text-[var(--gh-blue)]" aria-hidden="true" />
                <span>Key Architectural Highlights</span>
              </h2>
              <ul className="rounded-md bg-[var(--gh-surface)] border border-[var(--gh-border)] p-4 space-y-2 text-[13px] sm:text-sm text-[var(--gh-text-body)]">
                {repo.keyHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-[var(--gh-green)] font-mono select-none" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experiment / Evaluation Logs Code Block */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--gh-muted)] flex items-center gap-1.5">
                  <TerminalSquare size={13} className="text-[var(--gh-blue)]" aria-hidden="true" />
                  <span>{repo.isAutoSynced ? 'GitHub Sync Snapshot' : 'Evaluation Output'}</span>
                </h2>
                <button
                  type="button"
                  onClick={handleCopyLogs}
                  className="gh-btn px-2.5 py-1 text-xs"
                >
                  {copiedLogs ? (
                    <>
                      <Check size={12} className="text-[var(--gh-green)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy logs</span>
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-md bg-[var(--gh-inset)] border border-[var(--gh-border)] p-3.5 overflow-x-auto font-mono text-xs leading-relaxed text-[var(--gh-text-body)]">
                {repo.telemetryLogs.map((line, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-[var(--gh-subtle)] select-none w-4 text-right shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre-wrap break-words">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="bg-[var(--gh-surface)] border-t border-[var(--gh-border)] px-5 py-3 flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                uiAudio.playClick();
                onClose();
              }}
              className="gh-btn px-3.5 py-1.5 text-xs"
            >
              Close
            </button>
            <a
              href={repo.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => uiAudio.playClick()}
              className="gh-btn-primary px-4 py-1.5 text-xs"
            >
              <Github size={14} />
              <span>Open on GitHub</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </>
      )}
    </dialog>
  );
};
