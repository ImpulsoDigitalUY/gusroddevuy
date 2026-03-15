import React, { useState, useEffect, useCallback } from 'react';
import { Partner, Category } from '../../types';
import { useScrollAnimation } from '../../hooks';
import partnersData from '../../data/partners.json';
import './Projects.css';

const { partners, categories } = partnersData as {
  partners: Partner[];
  categories: Category[];
  stats: any;
  empty_message: string;
};

/* Category badge color map */
const categoryColors: Record<string, string> = {};
categories.forEach(c => { categoryColors[c.id] = c.color; });

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState<Partner | null>(null);
  const { ref, visible } = useScrollAnimation();

  const filtered = activeFilter === 'all'
    ? partners
    : partners.filter(p => p.category === activeFilter);

  const usedCategoryIds = Array.from(new Set(partners.map(p => p.category)));
  const visibleCategories = categories.filter(c => c.id === 'all' || usedCategoryIds.includes(c.id));

  /* Lock body scroll when modal is open */
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const closeModal = useCallback(() => setSelected(null), []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeModal();
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') closeModal();
  }, [closeModal]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const getLinkIcon = (type: string) => {
    if (type === 'github') return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    );
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
      </svg>
    );
  };

  return (
    <section className="projects section" id="proyectos" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">
            Proyectos <span className="accent-text">realizados</span>
          </h2>
          <p className="section-subtitle">
            Cada proyecto fue construido con atención al detalle, diseño cuidado y
            tecnología adecuada al problema a resolver.
          </p>
        </div>

        {/* Filters */}
        <div className="projects-filters">
          {visibleCategories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn${activeFilter === cat.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className={`projects-grid fade-in${visible ? ' visible' : ''}`}
          ref={ref as React.RefObject<HTMLDivElement>}
        >
          {filtered.length === 0 ? (
            <div className="projects-empty">{partnersData.empty_message}</div>
          ) : filtered.map(project => {
            const catColor = categoryColors[project.category] || '#38bdf8';
            const catName = categories.find(c => c.id === project.category)?.name ?? project.category;
            return (
              <div
                key={project.id}
                className={`project-card${project.featured ? ' featured' : ''}`}
                onClick={() => setSelected(project)}
              >
                <div className="project-thumbnail">
                  <img
                    src={project.image}
                    alt={project.name}
                    onError={e => { (e.target as HTMLImageElement).style.opacity = '0.3'; }}
                  />
                  <div className="project-thumbnail-overlay" />
                  {project.featured && (
                    <span className="project-featured-badge">⭐ Destacado</span>
                  )}
                  <div className="project-hover-overlay">
                    <div className="project-hover-btn">
                      Ver detalle
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </div>
                  </div>
                </div>
                <div className="project-body">
                  <span
                    className="project-category-badge"
                    style={{ background: catColor + '22', color: catColor }}
                  >
                    {catName}
                  </span>
                  <h3 className="project-title">{project.name}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-services">
                    {project.services.slice(0, 3).map(s => (
                      <span className="project-service-tag" key={s}>{s}</span>
                    ))}
                    {project.services.length > 3 && (
                      <span className="project-service-tag">+{project.services.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={handleBackdropClick} role="dialog" aria-modal="true">
          <div className="modal">
            <img
              className="modal-img"
              src={selected.gallery[0] || selected.image}
              alt={selected.name}
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <div className="modal-body">
              <div className="modal-header">
                <div className="modal-meta">
                  <h2>{selected.name}</h2>
                  <div className="modal-badges">
                    <span
                      className="project-category-badge"
                      style={{
                        background: (categoryColors[selected.category] ?? '#38bdf8') + '22',
                        color: categoryColors[selected.category] ?? '#38bdf8',
                      }}
                    >
                      {categories.find(c => c.id === selected.category)?.name ?? selected.category}
                    </span>
                  </div>
                </div>
                <button className="modal-close" onClick={closeModal} aria-label="Cerrar">✕</button>
              </div>

              <p className="modal-description">{selected.description}</p>

              {selected.services.length > 0 && (
                <>
                  <p className="modal-section-title">Servicios incluidos</p>
                  <div className="modal-services">
                    {selected.services.map(s => (
                      <span className="modal-service-tag" key={s}>{s}</span>
                    ))}
                  </div>
                </>
              )}

              {selected.results && Object.keys(selected.results).length > 0 && (
                <>
                  <p className="modal-section-title">Resultados</p>
                  <div className="modal-results">
                    {Object.values(selected.results).map((v, i) => (
                      <div className="modal-result-item" key={i}>
                        <p>✓ {v}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {selected.testimonial && (
                <div className="modal-testimonial">
                  <blockquote>"{selected.testimonial}"</blockquote>
                  {selected.client_name && (
                    <div className="modal-testimonial-author">
                      — {selected.client_name}
                      {selected.client_role ? `, ${selected.client_role}` : ''}
                    </div>
                  )}
                </div>
              )}

              {selected.links && selected.links.length > 0 && (
                <div className="modal-links">
                  {selected.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`modal-link ${i === 0 ? 'modal-link-primary' : 'modal-link-secondary'}`}
                    >
                      {getLinkIcon(link.type)}
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
