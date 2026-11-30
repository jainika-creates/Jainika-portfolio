import { GraduationCap, BookOpen, Calendar } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">05 / Education</span>
          <h2 className="section__title">Academic Background</h2>
        </div>

        <article className="surface-card education-card">
          <div className="education-card__header">
            <span className="education-card__icon" aria-hidden="true">
              <GraduationCap size={22} />
            </span>
            <div>
              <span className="mono education-card__eyebrow">Undergraduate Program</span>
              <h3 className="education-card__title">{PROFILE.degree}</h3>
            </div>
          </div>

          <p className="education-card__college">{PROFILE.college}</p>

          <div className="education-card__grid">
            <div className="edu-pill">
              <span className="edu-pill__label">
                <BookOpen size={14} /> Current Year
              </span>
              <span className="edu-pill__value">{PROFILE.academicYear}</span>
            </div>
            <div className="edu-pill">
              <span className="edu-pill__label">
                <Calendar size={14} /> Expected Graduation
              </span>
              <span className="edu-pill__value mono">{PROFILE.expectedGraduation}</span>
            </div>
            <div className="edu-pill">
              <span className="edu-pill__label">Technical Interests</span>
              <span className="edu-pill__value">Web Development, AI/ML, Software Engineering</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
