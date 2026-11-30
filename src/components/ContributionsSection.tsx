import { useState } from 'react';
import {
  GitPullRequest,
  GitMerge,
  XCircle,
  AlertCircle,
  ExternalLink,
  Search,
  CheckCircle2,
  FileCode2,
  GitBranch,
} from 'lucide-react';
import { SAI_CONTRIBUTIONS, PROFILE, type PrStatus } from '../data/portfolioData';

const STATUS_META: Record<PrStatus, { label: string; badgeClass: string }> = {
  open: { label: 'Submitted • Open / Awaiting Review', badgeClass: 'status-badge--open' },
  merged: { label: 'Merged', badgeClass: 'status-badge--merged' },
  closed: { label: 'Closed', badgeClass: 'status-badge--closed' },
  unverified: { label: 'No Verified PR Found', badgeClass: 'status-badge--pending' },
};

export function ContributionsSection() {
  const [statusFilter, setStatusFilter] = useState<'all' | PrStatus>('all');
  const [query, setQuery] = useState('');

  const counts = {
    all: SAI_CONTRIBUTIONS.length,
    submitted: SAI_CONTRIBUTIONS.filter((c) => c.submitted).length,
    open: SAI_CONTRIBUTIONS.filter((c) => c.status === 'open').length,
    merged: SAI_CONTRIBUTIONS.filter((c) => c.status === 'merged').length,
    closed: SAI_CONTRIBUTIONS.filter((c) => c.status === 'closed').length,
    unverified: SAI_CONTRIBUTIONS.filter((c) => c.status === 'unverified').length,
  };

  const filtered = SAI_CONTRIBUTIONS.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.taskId.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.modifications.toLowerCase().includes(q) ||
      item.gitConcepts.some((g) => g.toLowerCase().includes(q));
    return matchesStatus && matchesQuery;
  });

  return (
    <section id="contributions" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">03 / S&amp;AI Open-Source Contributions</span>
          <h2 className="section__title">
            Verified Pull Requests to{' '}
            <a
              href="https://github.com/S-AI-Projects/tips"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              S-AI-Projects/tips
            </a>
          </h2>
          <p className="section__desc">
            Inspected tasks <code>R11-T031</code> through <code>R11-T040</code> on GitHub for{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              @{PROFILE.githubHandle}
            </a>
            : all 10 tasks have submitted pull requests currently <strong>open / awaiting review</strong>.
          </p>
        </div>

        {/* Status Breakdown Strip */}
        <div className="pr-status-strip pr-status-strip--5">
          <div className="surface-card pr-stat">
            <CheckCircle2 size={18} className="pr-stat__icon pr-stat__icon--open" />
            <div>
              <div className="pr-stat__value">{counts.submitted}</div>
              <div className="pr-stat__label">Submitted</div>
            </div>
          </div>
          <div className="surface-card pr-stat">
            <GitPullRequest size={18} className="pr-stat__icon pr-stat__icon--open" />
            <div>
              <div className="pr-stat__value">{counts.open}</div>
              <div className="pr-stat__label">Open / Awaiting Review</div>
            </div>
          </div>
          <div className="surface-card pr-stat">
            <GitMerge size={18} className="pr-stat__icon pr-stat__icon--merged" />
            <div>
              <div className="pr-stat__value">{counts.merged}</div>
              <div className="pr-stat__label">Merged</div>
            </div>
          </div>
          <div className="surface-card pr-stat">
            <XCircle size={18} className="pr-stat__icon pr-stat__icon--closed" />
            <div>
              <div className="pr-stat__value">{counts.closed}</div>
              <div className="pr-stat__label">Closed</div>
            </div>
          </div>
          <div className="surface-card pr-stat">
            <AlertCircle size={18} className="pr-stat__icon pr-stat__icon--pending" />
            <div>
              <div className="pr-stat__value">{counts.unverified}</div>
              <div className="pr-stat__label">No Verified PR Found</div>
            </div>
          </div>
        </div>

        {/* Filter and Search Controls */}
        <div className="contrib-controls">
          <div className="filter-bar" role="tablist" aria-label="Pull request status filter">
            {(
              [
                ['all', `All (${counts.all})`],
                ['open', `Open / Awaiting Review (${counts.open})`],
                ['merged', `Merged (${counts.merged})`],
                ['closed', `Closed (${counts.closed})`],
                ['unverified', `No Verified PR (${counts.unverified})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={statusFilter === key}
                className={`filter-pill ${statusFilter === key ? 'filter-pill--active' : ''}`}
                onClick={() => setStatusFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={15} className="search-box__icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by Task ID or Git command..."
              aria-label="Filter pull requests"
              className="search-box__input"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card empty-state">
            <p>
              No pull requests match{' '}
              <strong>{STATUS_META[statusFilter as PrStatus]?.label ?? 'your search'}</strong>. All
              10 submitted pull requests (`#66`–`#75`) are currently <strong>Open / Awaiting Review</strong>.
            </p>
          </div>
        ) : (
          <div className="pr-list">
            {filtered.map((pr) => {
              const statusInfo = STATUS_META[pr.status];
              return (
                <article key={pr.taskId} className="surface-card pr-card">
                  <div className="pr-card__top">
                    <div className="pr-card__ids">
                      <span className="mono task-badge">{pr.taskId}</span>
                      <a
                        href={pr.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono pr-number-link"
                      >
                        PR #{pr.prNumber}
                        <ExternalLink size={12} />
                      </a>
                      {pr.issueRef && <span className="mono issue-pill">{pr.issueRef}</span>}
                    </div>

                    <div className="pr-card__status-group">
                      <span className={`status-badge ${statusInfo.badgeClass}`}>
                        {statusInfo.label}
                      </span>
                      <span className="mono pr-card__date">{pr.submittedAt}</span>
                    </div>
                  </div>

                  <h3 className="pr-card__title">
                    <a href={pr.prUrl} target="_blank" rel="noopener noreferrer">
                      {pr.title}
                    </a>
                  </h3>

                  <div className="pr-card__meta mono">
                    <span>
                      <GitBranch size={13} /> {pr.branch}
                    </span>
                    <span>
                      <CheckCircle2 size={13} /> {pr.verificationSummary}
                    </span>
                  </div>

                  <div className="pr-card__body">
                    <div className="pr-detail">
                      <h4>What Was Contributed</h4>
                      <p>{pr.modifications}</p>
                    </div>
                    <div className="pr-detail">
                      <h4>Technical Rationale</h4>
                      <p>{pr.rationale}</p>
                    </div>
                  </div>

                  <div className="pr-card__footer">
                    <div>
                      <span className="pr-footer-label">Git Concepts Demonstrated:</span>
                      <div className="tag-row">
                        {pr.gitConcepts.map((concept) => (
                          <code key={concept} className="code-chip">
                            {concept}
                          </code>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="pr-footer-label">
                        <FileCode2 size={13} /> Files Changed ({pr.filesChanged.length}):
                      </span>
                      <div className="tag-row">
                        {pr.filesChanged.slice(0, 5).map((file) => (
                          <span key={file} className="mono file-chip">
                            {file}
                          </span>
                        ))}
                        {pr.filesChanged.length > 5 && (
                          <span className="mono file-chip">
                            +{pr.filesChanged.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pr-card__cta">
                      <a
                        href={pr.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--sm"
                      >
                        <span>Inspect PR #{pr.prNumber} on GitHub</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
