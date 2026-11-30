import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__meta">
          <span className="mono footer__brand">{PROFILE.name}</span>
          <span className="footer__copy">
            B.Tech First Year • {PROFILE.college} • Expected {PROFILE.expectedGraduation}
          </span>
        </div>

        <div className="footer__links">
          <a href={`mailto:${PROFILE.email}`} aria-label="Email Jainika">
            <Mail size={16} />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jainika GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jainika LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
