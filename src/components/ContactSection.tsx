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
  Send,
  Terminal,
} from 'lucide-react';
import { cyberAudio } from '../utils/audio';
import { BIO_DATA, CONTACT_CHANNELS } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenTerminal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenTerminal }) => {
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
    cyberAudio.playCopy();
    navigator.clipboard.writeText(BIO_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    cyberAudio.playClick();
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
        cyberAudio.playSuccess();
      } else {
        setTransmitting(false);
        cyberAudio.playError();
        setErrorMessage('Could not deliver message right now. Please email alipmirzaei@gmail.com directly.');
      }
    } catch {
      setTransmitting(false);
      cyberAudio.playError();
      setErrorMessage('Network error while sending. Please email alipmirzaei@gmail.com directly.');
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'WEBSITE':
        return <Globe size={15} className="text-[#58a6ff]" aria-hidden="true" />;
      case 'EMAIL':
        return <Mail size={15} className="text-[#58a6ff]" aria-hidden="true" />;
      case 'GITHUB':
        return <Github size={15} className="text-[#f0f6fc]" aria-hidden="true" />;
      case 'LINKEDIN':
        return <Linkedin size={15} className="text-[#58a6ff]" aria-hidden="true" />;
      case 'TELEGRAM':
        return <Send size={15} className="text-[#58a6ff]" aria-hidden="true" />;
      default:
        return <Radio size={15} className="text-[#3fb950]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-[#21262d]"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="w-5 h-5 text-[#3fb950]" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#f0f6fc]">
            Get in Touch &amp; Collaboration
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3fb950] bg-[#238636]/15 border border-[#3fb950]/40 px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]" />
          Available for Inquiries
        </span>
      </div>

      {/* Main GitHub Discussion-Style Container */}
      <div className="rounded-md border border-[#30363d] bg-[#161b22] p-5 sm:p-7 flex flex-col gap-6">
        <p className="text-[15px] text-[#9198a1] leading-relaxed max-w-[75ch]">
          Open to research collaborations, academic inquiries, machine learning engineering, and autonomous AI system design. Connect via any channel below or open a direct message thread.
        </p>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CONTACT_CHANNELS.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => cyberAudio.playHover()}
              className="rounded-md bg-[#0d1117] border border-[#30363d] hover:border-[#8b949e] p-4 flex flex-col justify-between transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#f0f6fc] inline-flex items-center gap-2">
                  {renderIcon(item.name)}
                  <span>{item.name}</span>
                </span>

                {item.isEmail ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    onMouseEnter={() => cyberAudio.playHover()}
                    className="gh-btn px-2 py-0.5 text-[11px]"
                  >
                    {copiedEmail ? <Check size={12} className="text-[#3fb950]" /> : <Copy size={12} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => cyberAudio.playClick()}
                    onMouseEnter={() => cyberAudio.playHover()}
                    className="gh-btn px-2 py-0.5 text-[11px]"
                  >
                    <span>Open</span>
                    <ArrowUpRight size={11} />
                  </a>
                )}
              </div>

              <div className="font-mono text-xs text-[#58a6ff] break-all">
                {item.isEmail ? (
                  <a
                    href={`mailto:${item.value}`}
                    onClick={() => cyberAudio.playClick()}
                    className="hover:underline"
                  >
                    {item.value}
                  </a>
                ) : item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => cyberAudio.playClick()}
                    className="hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-[#f0f6fc]">{item.value}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Direct Message Composer Toggle */}
        <div className="pt-5 border-t border-[#30363d] flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                cyberAudio.playClick();
                setShowDirectForm(!showDirectForm);
              }}
              onMouseEnter={() => cyberAudio.playHover()}
              aria-expanded={showDirectForm}
              className="gh-btn-primary px-4 py-2.5 min-h-[40px]"
            >
              <MessageSquare size={15} />
              <span>{showDirectForm ? 'Close Message Form' : 'Send a Message'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                cyberAudio.playTerminalOpen();
                onOpenTerminal();
              }}
              onMouseEnter={() => cyberAudio.playHover()}
              className="text-xs text-[#9198a1] hover:text-[#58a6ff] inline-flex items-center gap-1.5 cursor-pointer py-1 transition-colors"
            >
              <Terminal size={14} className="text-[#58a6ff]" />
              <span>Or type &quot;contact&quot; in terminal</span>
            </button>
          </div>

          {/* Collapsible GitHub Issue Composer Form (Formspree) */}
          {showDirectForm && (
            <div className="rounded-md bg-[#0d1117] border border-[#30363d] overflow-hidden">
              <div className="bg-[#161b22] border-b border-[#30363d] px-4 sm:px-5 py-3 flex items-center justify-between">
                <h3 id={formHeadingId} className="text-sm font-semibold text-[#f0f6fc]">
                  Direct Inquiry &amp; Collaboration Message
                </h3>
                <span className="text-xs font-mono text-[#3fb950]">Ready</span>
              </div>

              <div className="p-4 sm:p-6">
                {transmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-md bg-[#238636]/10 border border-[#3fb950]/40 p-6 sm:p-8 text-center flex flex-col items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#238636]/20 border border-[#3fb950]/50 flex items-center justify-center">
                      <Check size={22} className="text-[#3fb950]" />
                    </div>
                    <div className="text-base font-semibold text-[#f0f6fc]">
                      Message sent successfully
                    </div>
                    <p className="text-sm text-[#9198a1] max-w-md">
                      Thank you for reaching out. Ali has received your message and will reply shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        cyberAudio.playClick();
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
                        className="rounded-md bg-[#f85149]/10 border border-[#f85149]/50 px-4 py-3 text-xs text-[#f85149]"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor={nameId}
                          className="block text-xs font-medium text-[#f0f6fc] mb-1.5"
                        >
                          Your name <span className="text-[#f85149]" aria-hidden="true">*</span>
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
                          className="w-full rounded-md bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] px-3 py-2 text-sm text-[#f0f6fc] placeholder:text-[#6e7681] outline-none min-h-[40px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={emailId}
                          className="block text-xs font-medium text-[#f0f6fc] mb-1.5"
                        >
                          Your email <span className="text-[#f85149]" aria-hidden="true">*</span>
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
                          className="w-full rounded-md bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] px-3 py-2 text-sm text-[#f0f6fc] placeholder:text-[#6e7681] outline-none min-h-[40px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={subjectId}
                        className="block text-xs font-medium text-[#f0f6fc] mb-1.5"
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
                        className="w-full rounded-md bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] px-3 py-2 text-sm text-[#f0f6fc] placeholder:text-[#6e7681] outline-none min-h-[40px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={messageId}
                        className="block text-xs font-medium text-[#f0f6fc] mb-1.5"
                      >
                        Message <span className="text-[#f85149]" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id={messageId}
                        name="message"
                        required
                        rows={5}
                        placeholder="Describe your inquiry, research proposal, or collaboration..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-md bg-[#0d1117] border border-[#30363d] focus:border-[#58a6ff] px-3 py-2.5 text-sm text-[#f0f6fc] placeholder:text-[#6e7681] outline-none resize-y leading-relaxed"
                      />
                    </div>

                    <div className="flex flex-wrap justify-end items-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          cyberAudio.playClick();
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
