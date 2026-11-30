import { useState, useCallback } from 'react';
import type { Project } from '../../data/portfolio';

type Domain = 'All' | 'Full-Stack' | 'Frontend Systems' | 'Performance/Cloud' | 'AI/ML';

const FILTERS: Domain[] = ['All', 'Full-Stack', 'Frontend Systems', 'Performance/Cloud', 'AI/ML'];

const DOMAIN_COLOR: Record<string, string> = {
  'Full-Stack':        'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Frontend Systems':  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Performance/Cloud': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'AI/ML':             'bg-green-500/10 text-green-400 border-green-500/20',
};

function ProjectDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <>
      <div
        className="drawer-overlay"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study details`}
      >
        <button
          onClick={onClose}
          className="mb-6 flex items-center gap-2 text-sm font-medium hover:text-[var(--brand)] transition-colors focus-visible:outline-none"
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Close case study drawer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Back
        </button>

        {/* Domain badge */}
        <span className={`tag text-xs mb-4 inline-block ${DOMAIN_COLOR[project.domain] || ''}`}>
          {project.domain}
        </span>

        <h2 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
          {project.title}
        </h2>
        <p className="text-sm mb-6 font-mono" style={{ color: 'var(--brand)' }}>{project.role}</p>

        {/* Stack */}
        <div className="mb-6">
          <p className="section-label mb-3">Technology Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Architecture breakdown */}
        <div className="space-y-5">
          <div>
            <p className="section-label mb-2">The Problem</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.problem}
            </p>
          </div>
          <div>
            <p className="section-label mb-2">Architecture & Solution</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.solution}
            </p>
          </div>
          <div>
            <p className="section-label mb-2">Measurable Outcome</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.outcome}
            </p>
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-6 grid grid-cols-1 gap-3">
          {project.metrics.map(m => (
            <div
              key={m}
              className="px-4 py-3 rounded-lg border"
              style={{ background: 'var(--brand-dim)', borderColor: 'rgba(98,113,241,0.2)' }}
            >
              <span className="font-mono text-sm font-medium" style={{ color: 'var(--brand)' }}>
                ✓ {m}
              </span>
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="mt-8 flex gap-3">
          {project.demoUrl && project.demoUrl !== project.repoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Live Demo
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 justify-center"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </>
  );
}

export default function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Domain>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = active === 'All' ? projects : projects.filter(p => p.domain === active);

  const open = useCallback((p: Project) => {
    setSelected(p);
    document.body.style.overflow = 'hidden';
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    document.body.style.overflow = '';
  }, []);

  return (
    <div>
      {/* Filter bar */}
      <div
        className="flex flex-wrap gap-2 mb-10"
        role="group"
        aria-label="Filter projects by domain"
      >
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 focus-visible:outline-none ${
              active === f
                ? 'text-white border-transparent'
                : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--brand)] hover:text-[var(--brand)]'
            }`}
            style={active === f ? { background: 'var(--brand)' } : {}}
            aria-pressed={active === f}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((project, i) => (
          <article
            key={project.id}
            className={`card p-6 cursor-pointer group relative overflow-hidden ${
              i === 0 ? 'md:col-span-2' : ''
            }`}
            onClick={() => open(project)}
            tabIndex={0}
            role="button"
            aria-label={`View case study: ${project.title}`}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(project); } }}
          >
            {/* Glow on hover */}
            <div
              className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: 'radial-gradient(circle, var(--brand-dim) 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            {/* Domain + role */}
            <div className="flex items-center justify-between mb-4">
              <span className={`tag text-xs ${DOMAIN_COLOR[project.domain] || ''}`}>
                {project.domain}
              </span>
              <span
                className="text-xs font-mono"
                style={{ color: 'var(--text-muted)' }}
              >
                {project.role}
              </span>
            </div>

            <h3
              className="text-lg font-semibold mb-3 group-hover:text-[var(--brand)] transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>

            <p className="text-sm mb-5 line-clamp-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.outcome}
            </p>

            {/* Metrics chips */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.metrics.slice(0, 3).map(m => (
                <span
                  key={m}
                  className="font-mono text-xs px-2.5 py-1 rounded-md"
                  style={{ background: 'var(--brand-dim)', color: 'var(--brand)', border: '1px solid rgba(98,113,241,0.2)' }}
                >
                  {m}
                </span>
              ))}
            </div>

            {/* Stack */}
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 5).map(t => (
                <span key={t} className="tag text-xs">{t}</span>
              ))}
              {project.stack.length > 5 && (
                <span className="tag text-xs">+{project.stack.length - 5}</span>
              )}
            </div>

            {/* CTA arrow */}
            <div
              className="mt-5 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: 'var(--brand)' }}
              aria-hidden="true"
            >
              View case study
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </div>
          </article>
        ))}
      </div>

      {/* Drawer */}
      {selected && <ProjectDrawer project={selected} onClose={close} />}
    </div>
  );
}
