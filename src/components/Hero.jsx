import React, { useState, useEffect } from 'react';
import {
  IconSearch,
  IconChevronRight,
  IconGraduation,
  IconSparkles,
  IconGlobe,
  IconBriefcase,
  IconUsers,
  IconTrophy
} from './Icons';

const ROTATING_ENDINGS = [
  'más lejos.',
  'al mundo.',
  'sin límites.',
  'a tus sueños.'
];

const QUICK_CATEGORIES = [
  { label: 'Educación', category: 'Becas y educación', icon: <IconGraduation size={22} /> },
  { label: 'Innovación', category: 'Tecnología y ciencia', icon: <IconSparkles size={22} /> },
  { label: 'Internacional', category: 'Todas', location: 'Internacional', icon: <IconGlobe size={22} /> },
  { label: 'Emprendimiento', category: 'Emprendimiento', icon: <IconBriefcase size={22} /> },
  { label: 'Liderazgo', category: 'Liderazgo', icon: <IconUsers size={22} /> },
  { label: 'Concursos', category: 'Concursos y experiencias', icon: <IconTrophy size={22} /> }
];

export const Hero = ({ onQuickSearch, onSelectQuickTile }) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [endingIdx, setEndingIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setEndingIdx((prev) => (prev + 1) % ROTATING_ENDINGS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(heroQuery);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Columna izquierda: Titular editorial, buscador y 6 accesos por categoría */}
          <div style={{ zIndex: 3 }}>
            <h1 className="hero-title">
              Tu talento<br />
              puede llegar<br />
              <span key={endingIdx} className="hero-script-accent hero-phrase-animate">
                {ROTATING_ENDINGS[endingIdx]}
              </span>
            </h1>

            <p className="hero-subtitle">
              Encuentra <strong>oportunidades</strong>, desarrolla tus ideas y construye el{' '}
              <strong>futuro</strong> que imaginas.
            </p>

            {/* Barra de búsqueda pill */}
            <form onSubmit={handleSubmit} className="hero-search-form">
              <IconSearch size={19} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Busca becas, cursos, concursos..."
                aria-label="Buscar oportunidades"
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.68rem 1.4rem' }}>
                <span>Buscar</span>
                <IconChevronRight size={16} />
              </button>
            </form>

            {/* 6 Tarjetas rápidas de categoría */}
            <div className="hero-quick-tiles">
              {QUICK_CATEGORIES.map((tile) => (
                <button
                  key={tile.label}
                  type="button"
                  onClick={() => onSelectQuickTile(tile)}
                  className="hero-quick-tile"
                >
                  <div className="hero-quick-tile-icon">{tile.icon}</div>
                  <span>{tile.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Columna derecha: Fotografía juvenil + silueta decorativa de Loreto + sticker dorado */}
          <div className="hero-visual-wrapper">
            {/* Silueta decorativa de fondo */}
            <svg viewBox="0 0 260 220" className="hero-map-watermark" aria-hidden="true">
              <path
                d="M40 70 Q70 25, 130 20 Q195 18, 220 65 Q245 115, 215 160 Q180 200, 120 205 Q60 190, 35 140 Q20 105, 40 70 Z"
                fill="rgba(4, 120, 87, 0.14)"
              />
            </svg>

            <div className="hero-photo-frame">
              <img
                src="/images/hero-youth.jpg"
                alt="Jóvenes estudiantes de Loreto mirando hacia el futuro"
                className="hero-photo-img"
              />
            </div>

            <div className="hero-gold-sticker">
              <span>Conectamos a los jóvenes de Loreto con el mundo</span>
              <span aria-hidden="true">🤍</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ola orgánica inferior verde esmeralda */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="hero-bottom-wave"
        aria-hidden="true"
      >
        <path
          d="M0,45 C280,95 560,10 880,45 C1150,75 1320,25 1440,10 L1440,90 L0,90 Z"
          fill="#064E3B"
        />
        <path
          d="M0,65 C340,100 680,35 1020,65 C1220,82 1350,55 1440,42 L1440,90 L0,90 Z"
          fill="#FAF8F5"
        />
      </svg>
    </section>
  );
};
