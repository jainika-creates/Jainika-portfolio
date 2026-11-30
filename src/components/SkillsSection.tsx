import { useState } from 'react';
import { ExternalLink, ArrowDownRight, Code2, Globe, BrainCircuit, Wrench, Layers } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const CATEGORY_ICONS: Record<SkillCategory, typeof Code2> = {
  'Programming Languages': Code2,
  'Web Development': Globe,
  'AI and Machine Learning': BrainCircuit,
  'Developer Tools': Wrench,
  'Software Engineering': Layers,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const visibleCategories =
    selectedCategory === 'All' ? SKILL_CATEGORIES : [selectedCategory];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">02 / Technical Skills</span>
          <h2 className="section__title">Verified Engineering Capabilities</h2>
          <p className="section__desc">
            Every skill listed below is backed by direct code, repository commits, or pull request
            artifacts on GitHub — zero unverified claims.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Skill category filter">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            className={`filter-pill ${selectedCategory === 'All' ? 'filter-pill--active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            All Categories ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const count = SKILLS.filter((s) => s.category === category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${selectedCategory === category ? 'filter-pill--active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="skills-categories">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const items = SKILLS.filter((s) => s.category === category);
            return (
              <div key={category} className="surface-card skill-group">
                <div className="skill-group__header">
                  <div className="skill-group__title-wrap">
                    <span className="skill-group__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <h3 className="skill-group__title">{category}</h3>
                  </div>
                  <span className="mono skill-group__count">{items.length} skills</span>
                </div>

                <div className="skill-cards">
                  {items.map((skill) => {
                    const isExternal = skill.evidenceUrl.startsWith('http');
                    return (
                      <article key={skill.name} className="skill-item">
                        <div className="skill-item__top">
                          <h4 className="skill-item__name">{skill.name}</h4>
                          <a
                            href={skill.evidenceUrl}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            className="evidence-link"
                          >
                            <span>{skill.evidenceLabel}</span>
                            {isExternal ? <ExternalLink size={12} /> : <ArrowDownRight size={12} />}
                          </a>
                        </div>
                        <p className="skill-item__note">{skill.note}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
