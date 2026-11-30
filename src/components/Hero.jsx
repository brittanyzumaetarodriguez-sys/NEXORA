import React, { useState } from 'react';
import {
  IconSparkles,
  IconGraduation,
  IconAward,
  IconChevronRight,
  IconGlobe,
  IconSearch,
  IconRocket,
  IconCpu
} from './Icons';

export const Hero = ({ onExploreClick, onLoretoClick, onQuickSearch, onOpenFeatureDetails }) => {
  const [heroSearchInput, setHeroSearchInput] = useState('');
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);

  const featuredHighlights = [
    {
      id: "opp-01",
      badge: "Convocatoria Destacada • STEM Femenino",
      title: "Semillero de Ciencias y Desarrollo Tecnológico Amazónico",
      description: "Mentorías personalizadas 1 a 1, equipamiento científico y subsidios de estudio para escolares mujeres interesadas en biotecnología y software.",
      location: "Iquitos y Provincias de Loreto",
      modality: "Híbrida (Virtual + Talleres)",
      benefit: "100% Becado / Gratuito",
      icon: <IconGraduation size={26} />,
      accentColor: "#35D7F2"
    },
    {
      id: "opp-03",
      badge: "Fondo Semilla Juvenil",
      title: "Bio-Emprendimientos Jóvenes de la Selva",
      description: "Capital semilla no reembolsable de hasta S/ 12,000 y asesoría técnica para iniciativas basadas en frutos amazónicos, artesanía y economía circular.",
      location: "Toda la Región Loreto",
      modality: "Presencial + Mentoría",
      benefit: "Capital No Reembolsable",
      icon: <IconRocket size={26} />,
      accentColor: "#00C49F"
    },
    {
      id: "opp-02",
      badge: "Tecnología e Inteligencia Artificial",
      title: "Bootcamp Juvenil de IA y Datos Aplicados a la Selva",
      description: "Entrenamiento intensivo en Python, lógica de algoritmos y herramientas de IA aplicada a la preservación del ecosistema y ecoturismo.",
      location: "Loreto y Perú Nacional",
      modality: "100% Virtual",
      benefit: "Certificación y Servidores Cloud",
      icon: <IconCpu size={26} />,
      accentColor: "#1769FF"
    }
  ];

  const currentFeature = featuredHighlights[activeFeatureTab];

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(heroSearchInput);
  };

  const handleChipClick = (keyword) => {
    setHeroSearchInput(keyword);
    onQuickSearch(keyword);
  };

  return (
    <section id="hero" className="hero-section">
      {/* Luces y efectos de fondo */}
      <div className="hero-bg-glow" />
      <div className="hero-bg-glow-left" />

      <div className="container">
        <div className="hero-grid">
          {/* Columna Izquierda: Identidad, Eslogan y Buscador Rápido */}
          <div>
            <div className="hero-badge-pill">
              <IconSparkles size={16} />
              <span>Convocatorias 2026 • Loreto para el Mundo</span>
            </div>

            <h1 className="hero-title">
              NEXORA: Desata el <span className="highlight">Potencial</span> de la Juventud Amazónica
            </h1>

            <p className="hero-slogan">
              «Tu origen no limita tu futuro; las oportunidades pueden llevarte más lejos»
            </p>

            <p className="hero-description">
              Conectamos a adolescentes y jóvenes de Loreto con becas de pregrado, emprendimientos, 
              tecnología, robótica, intercambios y liderazgo. Impulsamos tus metas con especial 
              visibilidad al talento y liderazgo de las mujeres en STEM.
            </p>

            {/* Buscador Rápido Embebido en el Hero */}
            <form onSubmit={handleHeroSearchSubmit} style={{ marginBottom: '1.25rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: 'var(--radius-md)',
                padding: '0.4rem 0.5rem 0.4rem 1.25rem',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
                border: '1.5px solid rgba(53, 215, 242, 0.5)'
              }}>
                <div style={{ color: 'var(--c-bright-blue)', marginRight: '0.75rem', display: 'flex' }}>
                  <IconSearch size={22} />
                </div>

                <input
                  type="text"
                  value={heroSearchInput}
                  onChange={(e) => setHeroSearchInput(e.target.value)}
                  placeholder="¿Qué quieres aprender o postular hoy? (ej. Beca, Robótica, IA, Selva)..."
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontSize: '1rem',
                    color: 'var(--c-dark-blue)',
                    padding: '0.5rem 0'
                  }}
                />

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: '0.7rem 1.4rem', fontSize: '0.9rem', flexShrink: 0 }}
                >
                  <span>Buscar</span>
                  <IconChevronRight size={16} />
                </button>
              </div>
            </form>

            {/* Chips de Búsqueda Rápida */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '2rem'
            }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light-muted)', fontWeight: 600 }}>
                Búsquedas populares:
              </span>
              {['Beca Completa', 'Mujeres en STEM', 'Robótica', 'Bioeconomía', 'Intercambio'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleChipClick(tag)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: 'var(--c-cyan)',
                    padding: '0.2rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    transition: 'all var(--trans-fast)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(53, 215, 242, 0.25)';
                    e.currentTarget.style.borderColor = 'var(--c-cyan)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  + {tag}
                </button>
              ))}
            </div>

            {/* Botones de acción principales */}
            <div className="hero-actions">
              <button onClick={onExploreClick} className="btn btn-cyan">
                <span>Explorar Catálogo Completo</span>
                <IconChevronRight size={18} />
              </button>

              <button onClick={onLoretoClick} className="btn btn-outline">
                <span>Loreto Tiene Talento</span>
                <IconSparkles size={18} />
              </button>
            </div>

            {/* Fila de Estadísticas de la Plataforma */}
            <div className="hero-stats-row">
              <div className="hero-stat-item">
                <h4>+50<span>+</span></h4>
                <p>Convocatorias y becas activas</p>
              </div>
              <div className="hero-stat-item">
                <h4>8<span> Provincias</span></h4>
                <p>Conexión en toda la región Loreto</p>
              </div>
              <div className="hero-stat-item">
                <h4>100<span>%</span></h4>
                <p>Acceso abierto y gratuito para jóvenes</p>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Tarjeta Visual Tecnológica e Interactiva con Pestañas */}
          <div className="hero-visual-card">
            {/* Pill Flotante 1: Enfoque Talento Femenino */}
            <div className="floating-pill floating-pill-1">
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(157, 78, 221, 0.3)',
                color: '#d8b4fe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <IconAward size={18} />
              </div>
              <div>
                <div style={{ color: '#d8b4fe', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  Prioridad Regional
                </div>
                <div>Mujeres en STEM y Liderazgo</div>
              </div>
            </div>

            {/* Tarjeta Principal de Presentación con Selector de Pestañas */}
            <div className="hero-main-card">
              {/* Pestañas de Convocatorias en el Hero */}
              <div style={{
                display: 'flex',
                gap: '0.4rem',
                marginBottom: '1.25rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: '0.75rem'
              }}>
                {['Beca STEM', 'Bio-Emprendimiento', 'Bootcamp IA'].map((tabLabel, idx) => (
                  <button
                    key={tabLabel}
                    onClick={() => setActiveFeatureTab(idx)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: activeFeatureTab === idx ? 'rgba(53, 215, 242, 0.2)' : 'transparent',
                      color: activeFeatureTab === idx ? 'var(--c-cyan)' : 'var(--text-light-muted)',
                      fontWeight: 600,
                      fontSize: '0.78rem',
                      border: activeFeatureTab === idx ? '1px solid rgba(53, 215, 242, 0.4)' : '1px solid transparent',
                      transition: 'all var(--trans-fast)'
                    }}
                  >
                    {tabLabel}
                  </button>
                ))}
              </div>

              <div className="hero-card-header">
                <div style={{
                  width: 52,
                  height: 52,
                  borderRadius: 'var(--radius-md)',
                  background: `linear-gradient(135deg, var(--c-bright-blue), ${currentFeature.accentColor})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--c-white)',
                  boxShadow: `0 8px 20px ${currentFeature.accentColor}30`
                }}>
                  {currentFeature.icon}
                </div>

                <span style={{
                  background: 'rgba(53, 215, 242, 0.15)',
                  color: currentFeature.accentColor,
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  border: `1px solid ${currentFeature.accentColor}40`
                }}>
                  {currentFeature.badge}
                </span>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <span style={{ color: currentFeature.accentColor, fontSize: '0.825rem', fontWeight: 600 }}>
                  📍 {currentFeature.location}
                </span>
                <h3 style={{ color: '#fff', fontSize: '1.25rem', marginTop: '0.35rem', lineHeight: 1.3 }}>
                  {currentFeature.title}
                </h3>
              </div>

              <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                {currentFeature.description}
              </p>

              <div style={{
                background: 'rgba(7, 21, 47, 0.6)',
                borderRadius: 'var(--radius-md)',
                padding: '0.9rem 1rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '1.25rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                  <span style={{ color: 'var(--text-light-muted)' }}>Modalidad:</span>
                  <span style={{ color: 'var(--c-cyan)', fontWeight: 600 }}>{currentFeature.modality}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-light-muted)' }}>Beneficio:</span>
                  <span style={{ color: '#00C49F', fontWeight: 700 }}>{currentFeature.benefit}</span>
                </div>
              </div>

              <button
                onClick={() => onOpenFeatureDetails(currentFeature.id)}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Ver requisitos y postular</span>
                <IconChevronRight size={16} />
              </button>
            </div>

            {/* Pill Flotante 2: Alcance Global */}
            <div className="floating-pill floating-pill-2">
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(0, 196, 159, 0.25)',
                color: '#00C49F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <IconGlobe size={18} />
              </div>
              <div>
                <div style={{ color: '#00C49F', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  Alcance
                </div>
                <div>Loreto • Perú • Internacional</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
