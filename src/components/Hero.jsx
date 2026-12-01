import React, { useState, useEffect } from 'react';
import { IconSearch, IconSparkles, IconChevronRight, IconRocket } from './Icons';

const DYNAMIC_PHRASES = [
  {
    phrase: 'descubre tu potencial',
    sectionId: 'oportunidades',
    label: 'Becas y Educación'
  },
  {
    phrase: 'conecta con Loreto y el mundo',
    sectionId: 'mapa',
    label: 'Mapa Territorial'
  },
  {
    phrase: 'impulsa tus ideas y startups',
    sectionId: 'categorias',
    label: 'Ciencia y Emprendimiento'
  },
  {
    phrase: 'inspírate con jóvenes reales',
    sectionId: 'historias',
    label: 'Historias Juveniles'
  }
];

export const Hero = ({ onExploreClick, onQuickSearch, onNavigateSection }) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % DYNAMIC_PHRASES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const currentItem = DYNAMIC_PHRASES[phraseIndex];

  const handleSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(heroQuery);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Columna izquierda */}
          <div>
            <div className="hero-badge-pill">
              <IconSparkles size={15} className="text-gold" />
              <span>Loreto para el Mundo • Jóvenes de 12 a 28 años</span>
            </div>

            <h1 className="hero-title">
              Explora oportunidades,{' '}
              <span key={phraseIndex} className="highlight hero-phrase-animate">
                {currentItem.phrase}
              </span>
            </h1>

            {/* Selector interactivo de secciones (estilo Takadam) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.15rem' }}>
              {DYNAMIC_PHRASES.map((item, idx) => {
                const isActive = idx === phraseIndex;
                return (
                  <button
                    key={item.sectionId}
                    type="button"
                    onClick={() => {
                      setPhraseIndex(idx);
                      if (onNavigateSection) onNavigateSection(item.sectionId);
                    }}
                    style={{
                      padding: '0.28rem 0.72rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      border: isActive ? '1px solid var(--c-emerald)' : '1px solid var(--c-border)',
                      background: isActive ? 'var(--c-emerald-dark)' : 'var(--c-white)',
                      color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                      transition: 'all var(--trans-fast)'
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <p className="hero-subtitle">
              Encuentra becas, cursos, concursos y experiencias que pueden acercarte a tus sueños.
            </p>

            {/* Barra de búsqueda */}
            <form onSubmit={handleSubmit} className="hero-search-form">
              <IconSearch size={19} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Buscar becas, ciencia, startups, liderazgo..."
                aria-label="Buscar oportunidades"
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.62rem 1.25rem' }}>
                Buscar
              </button>
            </form>

            <div className="hero-actions">
              <button onClick={onExploreClick} className="btn btn-primary">
                <span>Explorar oportunidades</span>
                <IconChevronRight size={17} />
              </button>
              <a href="#edades" className="btn btn-outline">
                <IconRocket size={16} className="text-emerald" />
                <span>Encuentra tu programa</span>
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-num">12–28</span>
                <span className="hero-stat-label">Años de edad<br />público objetivo</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">8</span>
                <span className="hero-stat-label">Provincias<br />de Loreto</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">6</span>
                <span className="hero-stat-label">Categorías<br />formativas</span>
              </div>
            </div>
          </div>

          {/* Columna derecha */}
          <div className="hero-visual-wrapper">
            <div className="floating-chip floating-chip-1">
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#10B981' }} />
              <span>Beca 18 • StartUp Perú • EUREKA</span>
            </div>

            <div className="hero-illustration-card" style={{ padding: '0.75rem', overflow: 'hidden' }}>
              <img
                src="/images/hero-youth.jpg"
                alt="Jóvenes estudiantes de Loreto colaborando con tecnología y ciencia"
                style={{
                  width: '100%',
                  height: 360,
                  objectFit: 'cover',
                  borderRadius: 'calc(var(--radius-xl) - 6px)',
                  display: 'block'
                }}
              />
            </div>

            <div className="floating-chip floating-chip-2">
              <IconSparkles size={16} className="text-gold" />
              <span>«Tu origen no limita tu futuro»</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
