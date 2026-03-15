import React from 'react';
import './Footer.css';

const scrollTo = (id: string) => {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const navItems = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#skills', label: 'Skills' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
];

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-badge">AR</div>
              Agustín Rodriguez
            </div>
            <p className="footer-tagline">
              Desarrollador Full-Stack · Fundador de Impulso Digital · Uruguay
            </p>
          </div>

          <nav className="footer-nav">
            <div className="footer-nav-group">
              <h4>Navegación</h4>
              <ul>
                {navItems.map(item => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={e => { e.preventDefault(); scrollTo(item.href); }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-nav-group">
              <h4>Links</h4>
              <ul>
                <li><a href="https://www.linkedin.com/in/agustin-rodriguez-35b9282a0/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="https://www.instagram.com/tuimpulsodigital.uy" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="https://impulsodigitaluy.com" target="_blank" rel="noopener noreferrer">Impulso Digital</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} <strong>Agustín Rodriguez</strong> · Hecho con ❤️ en Uruguay
          </p>
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/agustin-rodriguez-35b9282a0/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/tuimpulsodigital.uy"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Instagram"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
