import { useState, useEffect } from 'react';
import { Award, Eye, Download, X, FileWarning } from 'lucide-react';
import { CERTIFICATES, type CertificateAchievement } from '../data/portfolioData';

export function AchievementsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateAchievement | null>(null);
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    if (!selectedCert) {
      setPdfAvailable(null);
      return;
    }
    let cancelled = false;
    fetch(selectedCert.pdfPath, { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!cancelled) {
          setPdfAvailable(res.ok && ct.toLowerCase().includes('pdf'));
        }
      })
      .catch(() => {
        if (!cancelled) setPdfAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedCert]);

  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">06 / Achievements &amp; Certificates</span>
          <h2 className="section__title">WorldQuant BRAIN Challenge Honors</h2>
          <p className="section__desc">
            Verified competition honors earned in the WorldQuant BRAIN Challenge, with built-in
            PDF certificate viewing and download support.
          </p>
        </div>

        <div className="achievements-gallery">
          {CERTIFICATES.map((cert) => (
            <article key={cert.id} className="surface-card cert-card">
              <div className="cert-card__top">
                <span
                  className={`cert-badge ${
                    cert.level === 'Gold Level' ? 'cert-badge--gold' : 'cert-badge--silver'
                  }`}
                >
                  <Award size={15} />
                  <span>{cert.level}</span>
                </span>
                <span className="mono cert-card__issuer">{cert.issuer}</span>
              </div>

              <h3 className="cert-card__title">{cert.title}</h3>
              <p className="cert-card__desc">{cert.description}</p>
              <p className="mono cert-card__filename">{cert.fileName}</p>

              <div className="cert-card__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => setSelectedCert(cert)}
                >
                  <Eye size={14} />
                  <span>View Certificate</span>
                </button>
                <a
                  href={cert.pdfPath}
                  download={cert.fileName}
                  className="btn btn--secondary btn--sm"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-panel__header">
              <div>
                <h3 id="cert-modal-title" className="modal-panel__title">
                  {selectedCert.title}
                </h3>
                <p className="mono modal-panel__sub">{selectedCert.fileName}</p>
              </div>
              <button
                type="button"
                className="modal-panel__close"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-panel__body">
              {pdfAvailable === null && (
                <div className="cert-fallback">
                  <p>Checking certificate PDF...</p>
                </div>
              )}

              {pdfAvailable === true && (
                <iframe
                  src={selectedCert.pdfPath}
                  title={selectedCert.title}
                  className="cert-iframe"
                />
              )}

              {pdfAvailable === false && (
                <div className="cert-fallback">
                  <FileWarning size={32} className="cert-fallback__icon" />
                  <h4>Original Certificate PDF Not Yet Added to Workspace</h4>
                  <p>
                    No synthetic certificate is displayed. Place your original PDF file{' '}
                    <code>{selectedCert.fileName}</code> inside{' '}
                    <code>public/certificates/</code> and push to deploy it automatically.
                  </p>
                  <p className="mono cert-fallback__path">
                    Expected path: public/certificates/{selectedCert.fileName}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
