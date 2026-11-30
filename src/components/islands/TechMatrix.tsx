import { useState } from 'react';
import type { StackCategory } from '../../data/portfolio';

export default function TechMatrix({ categories }: { categories: StackCategory[] }) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const cat = categories[activeCategory];

  return (
    <div className="card p-6 md:p-8">
      {/* Category tabs */}
      <div
        className="flex flex-wrap gap-2 mb-8"
        role="tablist"
        aria-label="Technology categories"
      >
        {categories.map((c, i) => (
          <button
            key={c.category}
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === activeCategory}
            aria-controls={`panel-${i}`}
            onClick={() => setActiveCategory(i)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 focus-visible:outline-none ${
              i === activeCategory
                ? 'text-white border-transparent'
                : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--brand)] hover:text-[var(--brand)]'
            }`}
            style={i === activeCategory ? { background: 'var(--brand)' } : {}}
          >
            {c.category}
          </button>
        ))}
      </div>

      {/* Skills panel */}
      <div
        role="tabpanel"
        id={`panel-${activeCategory}`}
        aria-labelledby={`tab-${activeCategory}`}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {cat.skills.map(skill => {
          const pct = (skill.level / 5) * 100;
          const isHovered = hoveredSkill === skill.name;
          return (
            <div
              key={skill.name}
              className="group flex flex-col gap-2 p-4 rounded-xl transition-all duration-200 cursor-default"
              style={{
                background: isHovered ? 'var(--brand-dim)' : 'var(--surface-2)',
                border: `1px solid ${isHovered ? 'rgba(98,113,241,0.3)' : 'transparent'}`,
              }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              onFocus={() => setHoveredSkill(skill.name)}
              onBlur={() => setHoveredSkill(null)}
              tabIndex={0}
              role="listitem"
              aria-label={`${skill.name}: proficiency level ${skill.level} of 5`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-sm font-medium transition-colors"
                  style={{ color: isHovered ? 'var(--brand)' : 'var(--text-primary)' }}
                >
                  {skill.name}
                </span>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  {['', '◇◇◇◇◇', '◈◇◇◇◇', '◈◈◇◇◇', '◈◈◈◇◇', '◈◈◈◈◇', '◈◈◈◈◈'][skill.level] || ''}
                </span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${pct}%` }}
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={5}
                  aria-label={`${skill.name} proficiency`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center gap-6 pt-4 border-t hairline">
        {[
          { dot: '◇', label: 'Familiar' },
          { dot: '◈◈', label: 'Proficient' },
          { dot: '◈◈◈◈◈', label: 'Expert' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="font-mono text-xs" style={{ color: 'var(--brand)' }}>{item.dot}</span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
