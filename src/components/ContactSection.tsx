import React, { useId, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MessageSquare,
  Radio,
  Search,
  Send,
} from 'lucide-react';
import { uiAudio } from '../utils/audio';
import { BIO_DATA, CONTACT_CHANNELS } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenSearch: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenSearch }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showDirectForm, setShowDirectForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [transmitting, setTransmitting] = useState(false);
  const [transmitted, setTransmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formHeadingId = useId();
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    uiAudio.playCopy();
    navigator.clipboard.writeText(BIO_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    uiAudio.playClick();
    setTransmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('https://formspree.io/f/xaewgppg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setTransmitting(false);
        setTransmitted(true);
        uiAudio.playSuccess();
      } else {
        setTransmitting(false);
        uiAudio.playError();
        setErrorMessage('Could not deliver message right now. Please email alipmirzaei@gmail.com directly.');
      }
    } catch {
      setTransmitting(false);
      uiAudio.playError();
      setErrorMessage('Network error while sending. Please email alipmirzaei@gmail.com directly.');
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'WEBSITE':
        return <Globe size={15} className="text-[var(--gh-blue)]" aria-hidden="true" />;
      case 'EMAIL':
        return <Mail size={15} className="text-[var(--gh-blue)]" aria-hidden="true" />;
      case 'GITHUB':
        return <Github size={15} className="text-[var(--gh-text)]" aria-hidden="true" />;
      case 'LINKEDIN':
        return <Linkedin size={15} className="text-[var(--gh-blue)]" aria-hidden="true" />;
      case 'TELEGRAM':
        return <Send size={15} className="text-[var(--gh-blue)]" aria-hidden="true" />;
      default:
        return <Radio size={15} className="text-[var(--gh-green)]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[var(--gh-border-muted)]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="w-5 h-5 text-[var(--gh-green)]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--gh-text)]">
            Get in Touch &amp; Collaboration
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--gh-green)] bg-[var(--gh-green-tint)] border border-[var(--gh-green-border)] px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gh-green)]" />
          Available for Inquiries
        </span>
      </div>

      {/* Main GitHub Discussion-Style Container */}
      <div className="rounded-md border border-[var(--gh-border)] bg-[var(--gh-surface)] p-5 sm:p-7 flex flex-col gap-6">
        <p className="text-[15px] text-[var(--gh-muted)] leading-relaxed max-w-[75ch]">
          Open to research collaborations, academic inquiries, machine learning engineering, and autonomous AI system design. Connect via any channel below or open a direct message thread.
        </p>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CONTACT_CHANNELS.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => uiAudio.playHover()}
              className="rounded-md bg-[var(--gh-canvas)] border border-[var(--gh-border)] hover:border-[var(--gh-muted)] p-4 flex flex-col justify-between transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[var(--gh-text)] inline-flex items-center gap-2">
                  {renderIcon(item.name)}
                  <span>{item.name}</span>
                </span>

                {item.isEmail ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    onMouseEnter={() => uiAudio.playHover()}
                    className="gh-btn px-2 py-0.5 text-[11px]"
                  >
                    {copiedEmail ? <Check size={12} className="text-[var(--gh-green)]" /> : <Copy size={12} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => uiAudio.playClick()}
                    onMouseEnter={() => uiAudio.playHover()}
                    className="gh-btn px-2 py-0.5 text-[11px]"
                  >
                    <span>Open</span>
                    <ArrowUpRight size={11} />
                  </a>
                )}
              </div>

              <div className="font-mono text-xs text-[var(--gh-blue)] break-all">
                {item.isEmail ? (
                  <a
                    href={`mailto:${item.value}`}
                    onClick={() => uiAudio.playClick()}
                    className="hover:underline"
                  >
                    {item.value}
                  </a>
                ) : item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => uiAudio.playClick()}
                    className="hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-[var(--gh-text)]">{item.value}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Direct Message Composer Toggle */}
        <div className="pt-5 border-t border-[var(--gh-border)] flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                uiAudio.playClick();
                setShowDirectForm(!showDirectForm);
              }}
              onMouseEnter={() => uiAudio.playHover()}
              aria-expanded={showDirectForm}
              className="gh-btn-primary px-4 py-2.5 min-h-[40px]"
            >
              <MessageSquare size={15} />
              <span>{showDirectForm ? 'Close Message Form' : 'Send a Message'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                uiAudio.playSelect();
                onOpenSearch();
              }}
              onMouseEnter={() => uiAudio.playHover()}
              className="text-xs text-[var(--gh-muted)] hover:text-[var(--gh-blue)] inline-flex items-center gap-1.5 cursor-pointer py-1 transition-colors"
            >
              <Search size={13} className="text-[var(--gh-blue)]" />
              <span>Press / or Ctrl+K to jump anywhere</span>
            </button>
          </div>

          {/* Collapsible GitHub Issue Composer Form (Formspree) */}
          {showDirectForm && (
            <div className="rounded-md bg-[var(--gh-canvas)] border border-[var(--gh-border)] overflow-hidden">
              <div className="bg-[var(--gh-surface)] border-b border-[var(--gh-border)] px-4 sm:px-5 py-3 flex items-center justify-between">
                <h3 id={formHeadingId} className="text-sm font-semibold text-[var(--gh-text)]">
                  Direct Inquiry &amp; Collaboration Message
                </h3>
                <span className="text-xs font-mono text-[var(--gh-green)]">Ready</span>
              </div>

              <div className="p-4 sm:p-6">
                {transmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-md bg-[var(--gh-green-tint)] border border-[var(--gh-green-border)] p-6 sm:p-8 text-center flex flex-col items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-[var(--gh-green-tint)] border border-[var(--gh-green-border)] flex items-center justify-center">
                      <Check size={22} className="text-[var(--gh-green)]" />
                    </div>
                    <div className="text-base font-semibold text-[var(--gh-text)]">
                      Message sent successfully
                    </div>
                    <p className="text-sm text-[var(--gh-muted)] max-w-md">
                      Thank you for reaching out. Ali has received your message and will reply shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        uiAudio.playClick();
                        setTransmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="mt-2 gh-btn px-4 py-2 text-xs"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    action="https://formspree.io/f/xaewgppg"
                    method="POST"
                    onSubmit={handleSendMessage}
                    aria-labelledby={formHeadingId}
                    className="flex flex-col gap-4 w-full"
                  >
                    {errorMessage && (
                      <div
                        role="alert"
                        className="rounded-md bg-[var(--gh-red-tint)] border border-[var(--gh-red)]/50 px-4 py-3 text-xs text-[var(--gh-red)]"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor={nameId}
                          className="block text-xs font-medium text-[var(--gh-text)] mb-1.5"
                        >
                          Your name <span className="text-[var(--gh-red)]" aria-hidden="true">*</span>
                        </label>
                        <input
                          id={nameId}
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          placeholder="e.g. Dr. Alex Chen"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-md bg-[var(--gh-canvas)] border border-[var(--gh-border)] focus:border-[var(--gh-blue)] px-3 py-2 text-sm text-[var(--gh-text)] placeholder:text-[var(--gh-subtle)] outline-none min-h-[40px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={emailId}
                          className="block text-xs font-medium text-[var(--gh-text)] mb-1.5"
                        >
                          Your email <span className="text-[var(--gh-red)]" aria-hidden="true">*</span>
                        </label>
                        <input
                          id={emailId}
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          placeholder="name@organization.edu"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-md bg-[var(--gh-canvas)] border border-[var(--gh-border)] focus:border-[var(--gh-blue)] px-3 py-2 text-sm text-[var(--gh-text)] placeholder:text-[var(--gh-subtle)] outline-none min-h-[40px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={subjectId}
                        className="block text-xs font-medium text-[var(--gh-text)] mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        id={subjectId}
                        name="subject"
                        type="text"
                        enterKeyHint="next"
                        placeholder="Research Collaboration / ML Inquiry"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full rounded-md bg-[var(--gh-canvas)] border border-[var(--gh-border)] focus:border-[var(--gh-blue)] px-3 py-2 text-sm text-[var(--gh-text)] placeholder:text-[var(--gh-subtle)] outline-none min-h-[40px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={messageId}
                        className="block text-xs font-medium text-[var(--gh-text)] mb-1.5"
                      >
                        Message <span className="text-[var(--gh-red)]" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id={messageId}
                        name="message"
                        required
                        rows={5}
                        placeholder="Describe your inquiry, research proposal, or collaboration..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-md bg-[var(--gh-canvas)] border border-[var(--gh-border)] focus:border-[var(--gh-blue)] px-3 py-2.5 text-sm text-[var(--gh-text)] placeholder:text-[var(--gh-subtle)] outline-none resize-y leading-relaxed"
                      />
                    </div>

                    <div className="flex flex-wrap justify-end items-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          uiAudio.playClick();
                          setShowDirectForm(false);
                        }}
                        className="gh-btn px-4 py-2 text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={transmitting}
                        className="gh-btn-primary px-5 py-2 text-xs disabled:opacity-50"
                      >
                        <Send size={14} className={transmitting ? 'animate-pulse' : ''} />
                        <span>{transmitting ? 'Sending...' : 'Send Message'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
