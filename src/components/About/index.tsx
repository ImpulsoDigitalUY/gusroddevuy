import React from 'react';
import { useScrollAnimation } from '../../hooks';
import './About.css';

const highlights = [
  {
    icon: '⚡',
    title: 'Full-Stack de punta a punta',
    desc: 'Desde el diseño de la base de datos hasta la interfaz final — me ocupo de todo el ciclo de desarrollo.',
  },
  {
    icon: '🎯',
    title: 'Soluciones a medida',
    desc: 'Cada proyecto es diferente. Construyo lo que tu negocio necesita, sin plantillas genéricas.',
  },
  {
    icon: '🚀',
    title: 'Fundador de Impulso Digital',
    desc: 'Agencia de desarrollo web orientada a pequeñas y medianas empresas de Uruguay.',
  },
];

const About: React.FC = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="about section" id="sobre-mi">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Sobre mí</span>
          <h2 className="section-title">
            Desarrollador con <span className="accent-text">propósito</span>
          </h2>
          <p className="section-subtitle">
            Me apasiona construir productos digitales que resuelven problemas reales y generan valor para las personas.
          </p>
        </div>

        <div
          className={`about-grid fade-in${visible ? ' visible' : ''}`}
          ref={ref as React.RefObject<HTMLDivElement>}
        >
          {/* Photo */}
          <div className="about-photo-side">
            <div className="about-photo-box">
              <img src="/foto.png" alt="Agustín Rodriguez" />
              <div className="about-photo-overlay" />
              <div className="about-photo-label">
                <h3>Agustín Rodriguez</h3>
                <p>Full-Stack Developer · Uruguay</p>
              </div>
            </div>
            <div className="about-xp-card">
              <div className="about-xp-number">2+</div>
              <div className="about-xp-label">Años de experiencia</div>
            </div>
          </div>

          {/* Content */}
          <div className="about-content">
            <p className="about-bio">
              Hola, soy <strong>Agustín</strong>, desarrollador Full-Stack y fundador de{' '}
              <strong>Impulso Digital</strong>. Empecé a programar por curiosidad y hoy construyo
              plataformas completas: desde tiendas online con Mercado Pago hasta sistemas de gestión
              con calendario, autenticación y paneles de administración.
              <br /><br />
              Me especializo en <strong>React, TypeScript y Node.js</strong>, siempre con foco en
              la experiencia del usuario y en código limpio y mantenible.
            </p>

            <div className="about-highlights">
              {highlights.map(h => (
                <div className="about-highlight-item" key={h.title}>
                  <span className="about-highlight-icon">{h.icon}</span>
                  <div>
                    <h4>{h.title}</h4>
                    <p>{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-certs">
              <p className="about-certs-title">🎓 Certificaciones CoderHouse</p>
              <div className="about-certs-links">
                <a href="https://pub.coderhouse.com/certificates/3402bc30-fc4d-4823-b285-5c5df256b8ce?v=1" target="_blank" rel="noopener noreferrer" className="about-cert-link">Certificado 1 ↗</a>
                <a href="https://pub.coderhouse.com/certificates/379447f1-a6da-4dc1-a7dd-25258f41327b?v=1" target="_blank" rel="noopener noreferrer" className="about-cert-link">Certificado 2 ↗</a>
                <a href="https://pub.coderhouse.com/certificates/d4e81e25-28e8-4632-a9e3-16dea05e81a4?v=1" target="_blank" rel="noopener noreferrer" className="about-cert-link">Certificado 3 ↗</a>
              </div>
            </div>

            <div className="about-stats">
              <div className="about-stat-box">
                <div className="about-stat-value">9+</div>
                <div className="about-stat-name">Proyectos</div>
              </div>
              <div className="about-stat-box">
                <div className="about-stat-value">100%</div>
                <div className="about-stat-name">Satisfacción</div>
              </div>
              <div className="about-stat-box">
                <div className="about-stat-value">5+</div>
                <div className="about-stat-name">Tecnologías</div>
              </div>
            </div>

            <div className="about-actions">
              <a
                href="/Agustin Rodriguez CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Descargar CV
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
              </a>
              <a
                href="https://impulsodigitaluy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Impulso Digital
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/in/agustin-rodriguez-35b9282a0/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                LinkedIn
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
