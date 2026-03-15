import React from 'react';
import { useScrollAnimation } from '../../hooks';
import { SkillGroup } from '../../types';
import './Skills.css';

const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '🖥️',
    skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design', 'Animaciones CSS'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: ['Node.js', 'Express.js', 'REST API', 'WebSockets', 'Socket.io', 'PHP'],
  },
  {
    category: 'Base de datos',
    icon: '🗄️',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Supabase', 'Firebase'],
  },
  {
    category: 'Integraciones y más',
    icon: '🔌',
    skills: ['Mercado Pago API', 'WhatsApp Business API', 'Google Maps API', 'Autenticación JWT', 'Cloudinary', 'Netlify / Vercel', 'Render'],
  },
];

const subtitles: Record<string, string> = {
  Frontend: 'Interfaces modernas y responsive',
  Backend: 'Servidores robustos y APIs',
  'Base de datos': 'SQL y NoSQL',
  'Integraciones y más': 'APIs externas y servicios',
};

const Skills: React.FC = () => {
  const { ref, visible } = useScrollAnimation();

  return (
    <section className="skills section" id="skills" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Tecnologías</span>
          <h2 className="section-title">
            Mi <span className="accent-text">stack técnico</span>
          </h2>
          <p className="section-subtitle">
            Las herramientas con las que construyo productos digitales completos —
            de principio a fin.
          </p>
        </div>

        <div
          className={`skills-grid fade-in${visible ? ' visible' : ''}`}
          ref={ref as React.RefObject<HTMLDivElement>}
        >
          {skillGroups.map(group => (
            <div className="skill-group" key={group.category}>
              <div className="skill-group-header">
                <div className="skill-group-icon">{group.icon}</div>
                <div>
                  <h3>{group.category}</h3>
                  <p>{subtitles[group.category]}</p>
                </div>
              </div>
              <div className="skill-tags">
                {group.skills.map(skill => (
                  <span className="skill-tag" key={skill}>
                    <span className="skill-tag-dot" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
