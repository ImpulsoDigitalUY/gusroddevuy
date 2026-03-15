import React, { useState } from 'react';
import { useScrollAnimation } from '../../hooks';
import './Contact.css';

const linkedInIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#0a66c2' }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const channels = [
  {
    icon: '💬',
    bg: 'rgba(37,211,102,0.1)',
    label: 'WhatsApp',
    desc: 'Respondo rápido · Uruguay',
    href: 'https://wa.me/59898925259?text=Hola%20Agust%C3%ADn%2C%20me%20interesa%20tu%20trabajo',
  },
  {
    icon: '✉️',
    bg: 'rgba(251,191,36,0.1)',
    label: 'tuimpulsodigitaluy@gmail.com',
    desc: 'Email · Respondo en 24h',
    href: 'mailto:tuimpulsodigitaluy@gmail.com',
  },
  {
    icon: '📸',
    bg: 'rgba(225,48,108,0.1)',
    label: '@tuimpulsodigital.uy',
    desc: 'Instagram · Impulso Digital',
    href: 'https://www.instagram.com/tuimpulsodigital.uy',
  },
  {
    icon: linkedInIcon,
    bg: 'rgba(10,102,194,0.1)',
    label: 'LinkedIn · Agustín Rodriguez',
    desc: 'Perfil profesional',
    href: 'https://www.linkedin.com/in/agustin-rodriguez-35b9282a0/',
  },
  {
    icon: '🌐',
    bg: 'rgba(129,140,248,0.1)',
    label: 'Impulso Digital',
    desc: 'Agencia de desarrollo web',
    href: 'https://impulsodigitaluy.com',
  },
];


const serviceOptions = [
  'Sitio web informativo',
  'Tienda online / E-commerce',
  'Sistema de gestión',
  'Panel de administración',
  'Aplicación web completa',
  'Otro',
];

const Contact: React.FC = () => {
  const { ref, visible } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('tuimpulsodigitaluy@gmail.com').then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message as contact method (no backend needed)
    const text = `Hola Agustín! Me llamo ${form.name}.\n\nServicio: ${form.service}\nEmail: ${form.email}\n\n${form.message}`;
    window.open(
      `https://wa.me/59898925259?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <section className="contact section" id="contacto">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contacto</span>
          <h2 className="section-title">
            ¿Tenés un <span className="accent-text">proyecto en mente</span>?
          </h2>
          <p className="section-subtitle">
            Contame tu idea y te respondo en menos de 24 horas. Trabajamos juntos para
            hacerla realidad.
          </p>
        </div>

        <div
          className={`contact-grid fade-in${visible ? ' visible' : ''}`}
          ref={ref as React.RefObject<HTMLDivElement>}
        >
          {/* Left — channels */}
          <div className="contact-info">
            <div className="contact-intro">
              <p>
                Me especializo en construir productos digitales a medida. Si tenés una
                idea o tu negocio necesita presencia online, mandame un mensaje.
              </p>
            </div>

            <div className="contact-channels">
              {channels.map(ch => {
                const isEmail = ch.href.startsWith('mailto:');
                const Tag = isEmail ? 'button' : 'a';
                const extraProps = isEmail
                  ? { type: 'button' as const, onClick: handleCopyEmail }
                  : { href: ch.href, target: '_blank', rel: 'noopener noreferrer' };
                return (
                  <Tag
                    key={ch.label}
                    className="contact-channel"
                    {...extraProps}
                  >
                    <div className="contact-channel-icon" style={{ background: ch.bg }}>
                      {ch.icon}
                    </div>
                    <div className="contact-channel-text">
                      <h4>{isEmail ? (emailCopied ? '¡Copiado!' : ch.label) : ch.label}</h4>
                      <p>{isEmail ? (emailCopied ? 'Email copiado al portapapeles' : ch.desc) : ch.desc}</p>
                    </div>
                    <svg
                      style={{ marginLeft: 'auto', color: 'var(--text-muted)', flexShrink: 0 }}
                      width="16" height="16" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2"
                    >
                      {isEmail
                        ? <path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/>
                        : <path d="M5 12h14M12 5l7 7-7 7"/>}
                    </svg>
                  </Tag>
                );
              })}
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success">
                <span className="form-success-icon">🎉</span>
                <strong>¡Gracias por escribirme!</strong>
                <p>Te respondo en menos de 24 horas.</p>
              </div>
            ) : (
              <>
                <h3>Enviame un mensaje</h3>
                <p>Te abro WhatsApp con el texto listo para mandar.</p>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Nombre</label>
                      <input
                        id="name" name="name" type="text"
                        placeholder="Tu nombre"
                        value={form.name} onChange={handleChange} required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email" name="email" type="email"
                        placeholder="tu@email.com"
                        value={form.email} onChange={handleChange} required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">¿Qué necesitás?</label>
                    <select
                      id="service" name="service"
                      value={form.service} onChange={handleChange} required
                    >
                      <option value="">Seleccioná un servicio</option>
                      {serviceOptions.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Mensaje</label>
                    <textarea
                      id="message" name="message"
                      placeholder="Contame de qué se trata tu proyecto..."
                      value={form.message} onChange={handleChange} required
                    />
                  </div>
                  <button type="submit" className="btn-primary form-submit">
                    Enviar por WhatsApp
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.118.553 4.107 1.519 5.836L0 24l6.335-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.925 0-3.737-.508-5.3-1.396l-.38-.224-3.762.906.956-3.665-.247-.387A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                    </svg>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
