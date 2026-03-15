import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="inicio">
      <div className="container">
        <div className="hero-inner">
          {/* Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Disponible para proyectos
            </div>

            <h1 className="hero-title">
              <span className="name">Agustín Rodriguez</span>
              <span className="role">Full-Stack Developer</span>
            </h1>

            <p className="hero-description">
              Construyo experiencias digitales que generan impacto real. Desde e-commerce y sistemas de gestión hasta juegos multijugador — convierto ideas en productos que funcionan.
            </p>

            <div className="hero-actions">
              <button
                className="btn-primary"
                onClick={() => scrollToSection('#proyectos')}
              >
                Ver proyectos
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button
                className="btn-outline"
                onClick={() => scrollToSection('#contacto')}
              >
                Contactar
              </button>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-number">9<span>+</span></div>
                <div className="hero-stat-label">Proyectos</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">2<span>+</span></div>
                <div className="hero-stat-label">Años exp.</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">100<span>%</span></div>
                <div className="hero-stat-label">Satisfacción</div>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="hero-visual">
            <div className="hero-photo-wrapper">
              <div className="hero-ring" />
              <div className="hero-photo-frame">
                <img src="/foto.png" alt="Agustín Rodriguez" />
              </div>
              <div className="hero-float-badge badge-1">⚡ React &amp; TypeScript</div>
              <div className="hero-float-badge badge-2">🗄️ Node.js &amp; SQL</div>
              <div className="hero-float-badge badge-3">🚀 WebSockets</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        Scroll
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
