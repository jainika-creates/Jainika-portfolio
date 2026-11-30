import { ArrowRight, Github, Mail, GitPullRequest, FolderGit2, Award, GraduationCap } from 'lucide-react';
import { PROFILE, SAI_CONTRIBUTIONS, PROJECTS } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{PROFILE.academicYear} B.Tech • {PROFILE.college}</span>
          </div>

          <h1 className="hero__title">{PROFILE.name}</h1>
          <p className="hero__subtitle">{PROFILE.headline}</p>

          <p className="hero__lead">
            Building dependable software with clean version control, automated verification, and
            full-stack web fundamentals — targeting AI/ML and Software Engineering impact.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore My Projects</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <Github size={16} />
              <span>View GitHub</span>
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        <aside className="hero__dashboard" aria-label="Developer profile telemetry">
          <div className="dashboard-card">
            <div className="dashboard-card__header">
              <span className="dashboard-card__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="mono dashboard-card__title">developer_snapshot.json</span>
            </div>

            <div className="dashboard-card__metrics">
              <a href="#contributions" className="metric-tile">
                <GitPullRequest size={18} className="metric-tile__icon metric-tile__icon--purple" />
                <div>
                  <div className="metric-tile__value">{SAI_CONTRIBUTIONS.length}</div>
                  <div className="metric-tile__label">Verified S&amp;AI PRs</div>
                </div>
              </a>

              <a href="#projects" className="metric-tile">
                <FolderGit2 size={18} className="metric-tile__icon metric-tile__icon--blue" />
                <div>
                  <div className="metric-tile__value">{PROJECTS.length}</div>
                  <div className="metric-tile__label">GitHub Repositories</div>
                </div>
              </a>

              <a href="#achievements" className="metric-tile">
                <Award size={18} className="metric-tile__icon metric-tile__icon--amber" />
                <div>
                  <div className="metric-tile__value">Gold &amp; Silver</div>
                  <div className="metric-tile__label">WorldQuant Challenge</div>
                </div>
              </a>

              <a href="#about" className="metric-tile">
                <GraduationCap size={18} className="metric-tile__icon metric-tile__icon--cyan" />
                <div>
                  <div className="metric-tile__value">{PROFILE.expectedGraduation}</div>
                  <div className="metric-tile__label">B.Tech Expected Grad</div>
                </div>
              </a>
            </div>

            <div className="dashboard-card__code mono">
              <div>
                <span className="code-key">"handle"</span>:{' '}
                <span className="code-val">"{PROFILE.githubHandle}"</span>,
              </div>
              <div>
                <span className="code-key">"focus"</span>:{' '}
                <span className="code-val">["Web Dev", "AI/ML", "SWE"]</span>,
              </div>
              <div>
                <span className="code-key">"sai_tasks"</span>:{' '}
                <span className="code-val">"R11-T031 .. R11-T040"</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
