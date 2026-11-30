import React from 'react';
import { CATEGORIES_DATA } from '../data/categoriesData';
import {
  IconGraduation,
  IconRocket,
  IconCpu,
  IconAward,
  IconTrophy,
  IconGlobe,
  IconChevronRight,
  IconSparkles
} from './Icons';

const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'graduation-cap':
      return <IconGraduation size={26} />;
    case 'rocket':
      return <IconRocket size={26} />;
    case 'cpu':
      return <IconCpu size={26} />;
    case 'award':
      return <IconAward size={26} />;
    case 'trophy':
      return <IconTrophy size={26} />;
    case 'globe':
      return <IconGlobe size={26} />;
    default:
      return <IconSparkles size={26} />;
  }
};

export const CategoriesSection = ({ onSelectCategory }) => {
  return (
    <section id="categorias" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge badge-blue">
            <IconSparkles size={16} />
            <span>Áreas de Oportunidad</span>
          </div>
          <h2 className="section-title">
            Explora las 6 Categorías Formativas de NEXORA
          </h2>
          <p className="section-subtitle">
            Diseñadas para acompañar cada vocación: desde financiamiento educativo y retos científicos
            hasta bio-negocios y cumbres juveniles globales.
          </p>
        </div>

        {/* Grilla de 6 Categorías */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.75rem'
        }}>
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.name)}
              style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                border: '1.5px solid var(--c-border-light)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all var(--trans-base)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                e.currentTarget.style.borderColor = cat.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                e.currentTarget.style.borderColor = 'var(--c-border-light)';
              }}
            >
              {/* Barra superior de acento */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: cat.accent
              }} />

              {/* Cabecera de la tarjeta */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{
                  width: 52,
                  height: 52,
                  borderRadius: 'var(--radius-md)',
                  background: `rgba(${cat.accent === '#1769FF' ? '23, 105, 255' : cat.accent === '#35D7F2' ? '53, 215, 242' : '0, 196, 159'}, 0.12)`,
                  color: cat.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 4px 12px ${cat.accent}20`
                }}>
                  {getCategoryIcon(cat.icon)}
                </div>

                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--c-light-gray)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--c-border-light)'
                }}>
                  {cat.badge}
                </span>
              </div>

              {/* Título y descripción */}
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem', color: 'var(--c-dark-blue)' }}>
                {cat.name}
              </h3>

              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.925rem',
                lineHeight: 1.55,
                marginBottom: '1.5rem',
                flexGrow: 1
              }}>
                {cat.description}
              </p>

              {/* Ejemplos de Convocatorias en la Categoría */}
              <div style={{
                background: 'var(--c-light-gray)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.75rem 1rem',
                marginBottom: '1.25rem'
              }}>
                <span style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>
                  Ejemplos en esta categoría:
                </span>
                <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0, fontSize: '0.825rem', color: 'var(--c-dark-blue)' }}>
                  {cat.sampleOpportunities.map((sample, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                      <span style={{ color: cat.accent, fontWeight: 'bold' }}>•</span>
                      <span>{sample}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botón de acceso */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: 'var(--c-bright-blue)',
                fontWeight: 600,
                fontSize: '0.9rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--c-border-light)'
              }}>
                <span>Ver oportunidades de {cat.name}</span>
                <IconChevronRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

