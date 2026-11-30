import { User, Target, Compass, BookOpen } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">01 / About Me</span>
          <h2 className="section__title">Academic Background &amp; Engineering Focus</h2>
        </div>

        <div className="about-grid">
          <div className="surface-card about-card">
            <div className="about-card__label">
              <User size={16} />
              <span>Introduction</span>
            </div>
            <p className="about-card__prose">{PROFILE.aboutParagraph}</p>
            <div className="tag-row">
              {PROFILE.technicalInterests.map((interest) => (
                <span key={interest} className="pill pill--accent">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-card profile-spec">
            <h3 className="profile-spec__heading">Student Specification</h3>
            <dl className="spec-list">
              <div className="spec-list__row">
                <dt>
                  <BookOpen size={14} /> Degree
                </dt>
                <dd>{PROFILE.degree}</dd>
              </div>
              <div className="spec-list__row">
                <dt>
                  <Compass size={14} /> Institution
                </dt>
                <dd>{PROFILE.college}</dd>
              </div>
              <div className="spec-list__row">
                <dt>Academic Year</dt>
                <dd>{PROFILE.academicYear}</dd>
              </div>
              <div className="spec-list__row">
                <dt>Expected Graduation</dt>
                <dd className="mono">{PROFILE.expectedGraduation}</dd>
              </div>
              <div className="spec-list__row">
                <dt>
                  <Target size={14} /> Career Goal
                </dt>
                <dd>{PROFILE.careerGoal}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
