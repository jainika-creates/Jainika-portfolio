import { useState, type FormEvent } from 'react';
import { Mail, Github, Linkedin, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorNotice(null);
    setSubmittedNotice(null);

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorNotice('Please complete your name, email address, and message before sending.');
      return;
    }

    const mailSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoHref;
    setSubmittedNotice(
      `Prepared email draft to ${PROFILE.email}. If your mail client did not open automatically, use the direct email link on the left.`
    );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">07 / Contact</span>
          <h2 className="section__title">Get in Touch</h2>
          <p className="section__desc">
            Open to software engineering internships, S&amp;AI open-source collaboration, and
            project discussions.
          </p>
        </div>

        <div className="contact-grid">
          {/* Direct Channels */}
          <div className="contact-channels">
            <div className="surface-card contact-card">
              <div className="contact-card__icon">
                <Mail size={18} />
              </div>
              <div className="contact-card__info">
                <span className="contact-card__label">Academic Email</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-card__value mono">
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card contact-card contact-card--link"
            >
              <div className="contact-card__icon">
                <Github size={18} />
              </div>
              <div className="contact-card__info">
                <span className="contact-card__label">GitHub</span>
                <span className="contact-card__value mono">github.com/{PROFILE.githubHandle}</span>
              </div>
              <ExternalLink size={15} className="contact-card__ext" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card contact-card contact-card--link"
            >
              <div className="contact-card__icon">
                <Linkedin size={18} />
              </div>
              <div className="contact-card__info">
                <span className="contact-card__label">LinkedIn</span>
                <span className="contact-card__value mono">linkedin.com/in/jainika-92b115429</span>
              </div>
              <ExternalLink size={15} className="contact-card__ext" />
            </a>
          </div>

          {/* Interactive Contact Form */}
          <form className="surface-card contact-form" onSubmit={handleSubmit} noValidate>
            <h3 className="contact-form__title">Send a Direct Message</h3>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship / Collaboration / Feedback"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                required
              />
            </div>

            {errorNotice && <p className="form-alert form-alert--error">{errorNotice}</p>}
            {submittedNotice && <p className="form-alert form-alert--success">{submittedNotice}</p>}

            <button type="submit" className="btn btn--primary">
              <Send size={15} />
              <span>Compose Email Draft</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
