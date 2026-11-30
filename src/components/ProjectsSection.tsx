import { useState } from 'react';
import { ExternalLink, BookOpen, FolderGit2, Layers, CheckCircle, Globe } from 'lucide-react';
import { PROJECTS, CASE_STUDIES, type ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'All' | ProjectItem['category'];

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectFilter>('All');

  const visibleProjects =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">04 / GitHub Projects &amp; Case Studies</span>
          <h2 className="section__title">10 Repositories &amp; Deep-Dive Case Studies</h2>
          <p className="section__desc">
            Two featured architectural case studies followed by all 10 verified public and
            collaborator repositories on GitHub, with transparent attribution of individual work.
          </p>
        </div>

        {/* Two Detailed Case Studies */}
        <div className="case-studies">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.projectId} className="surface-card case-study-card">
              <div className="case-study__top">
                <div>
                  <span className="pill pill--accent">{cs.badge}</span>
                  <h3 className="case-study__title">{cs.title}</h3>
                  <p className="case-study__subtitle">{cs.subtitle}</p>
                </div>
                <div className="case-study__links">
                  <a
                    href={cs.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <FolderGit2 size={14} />
                    <span>Repository</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href={cs.readmeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost btn--sm"
                  >
                    <BookOpen size={14} />
                    <span>README</span>
                    <ExternalLink size={12} />
                  </a>
                  {cs.liveDemoUrl && (
                    <a
                      href={cs.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <Globe size={14} />
                      <span>Live Site</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              <div className="case-study__grid">
                <div className="cs-block">
                  <h4>Problem Definition</h4>
                  <p>{cs.problemDefinition}</p>
                </div>
                <div className="cs-block">
                  <h4>Solution Architecture</h4>
                  <p>{cs.solutionArchitecture}</p>
                </div>
                <div className="cs-block">
                  <h4>Implementation Details</h4>
                  <ul className="cs-list">
                    {cs.implementation.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
                <div className="cs-block">
                  <h4>My Individual Contribution</h4>
                  <p>{cs.individualContribution}</p>
                </div>
              </div>

              <div className="case-study__bottom">
                <div>
                  <h4 className="cs-sublabel">Important Features</h4>
                  <ul className="cs-features">
                    {cs.importantFeatures.map((feat) => (
                      <li key={feat}>
                        <CheckCircle size={14} className="cs-feature-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="cs-sublabel">Technology Stack</h4>
                  <div className="tag-row">
                    {cs.techStack.map((tech) => (
                      <span key={tech} className="mono pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* All 10 GitHub Repositories Gallery */}
        <div className="gallery-header">
          <div>
            <h3 className="gallery-header__title">
              <Layers size={18} /> Complete 10-Repository Gallery
            </h3>
            <p className="gallery-header__sub">
              Every repository inspected directly from <code>github.com/jainika-creates</code>{' '}
              (including forks and collaborator repos).
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Project category filter">
            {(
              ['All', 'Case Study', 'Open-Source Fork', 'Git & Sandbox Repo'] as ProjectFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-pill ${category === cat ? 'filter-pill--active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <article key={project.id} className="surface-card project-card">
              <div className="project-card__top">
                <span className="mono project-card__index">
                  #{String(index + 1).padStart(2, '0')} • {project.repoOwner}/{project.name}
                </span>
                <span className="pill">{project.category}</span>
              </div>

              <h4 className="project-card__title">{project.displayName}</h4>

              <div className="project-card__section">
                <span className="project-card__label">Problem It Solves</span>
                <p>{project.problemStatement}</p>
              </div>

              <div className="project-card__section">
                <span className="project-card__label">Short Description</span>
                <p>{project.summary}</p>
              </div>

              <div className="project-card__section">
                <span className="project-card__label">My Contribution</span>
                <p>{project.contribution}</p>
              </div>

              <div className="tag-row">
                {project.technologies.map((tech) => (
                  <span key={tech} className="mono tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-card__actions">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <FolderGit2 size={14} />
                  <span>GitHub Repo</span>
                  <ExternalLink size={12} />
                </a>
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--sm"
                >
                  <BookOpen size={14} />
                  <span>README / Docs</span>
                  <ExternalLink size={12} />
                </a>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <Globe size={14} />
                    <span>Live Demo</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
