import React from 'react';
import { AGE_GROUPS_DATA } from '../data/ageGroupsData';
import { IconSparkles, IconCompass, IconBriefcase, IconChevronRight } from './Icons';

export const AgeGroupsSection = ({ onSelectAge }) => {
  const getAgeIcon = (icon) => {
    switch (icon) {
      case 'sparkles':
        return <IconSparkles size={24} />;
      case 'compass':
        return <IconCompass size={24} />;
      case 'briefcase':
        return <IconBriefcase size={24} />;
      default:
        return <IconSparkles size={24} />;
    }
  };

  return (
    <section id="edades" className="section section-white">
      <div className="container">
        {/* Encabezado */}
        <div className="section-header">
          <div className="section-badge badge-blue">
            <IconCompass size={16} />
            <span>Ruta de Crecimiento</span>
          </div>
          <h2 className="section-title">
            Oportunidades Diseñadas para tu Momento de Vida
          </h2>
          <p className="section-subtitle">
            Cada etapa juvenil tiene sus propios desafíos e ilusiones. Elige tu grupo de edad
            para descubrir las convocatorias pensadas especialmente para ti.
          </p>
        </div>

        {/* 3 Grupos de Edad */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {AGE_GROUPS_DATA.map((group) => (
            <div
              key={group.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem',
                border: '1.5px solid var(--c-border-light)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all var(--trans-base)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                e.currentTarget.style.borderColor = group.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                e.currentTarget.style.borderColor = 'var(--c-border-light)';
              }}
            >
              {/* Barra superior */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: group.color
              }} />

              {/* Cabecera de edad */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{
                  width: 50,
                  height: 50,
                  borderRadius: 'var(--radius-md)',
                  background: `${group.color}20`,
                  color: group.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getAgeIcon(group.icon)}
                </div>

                <span style={{
                  fontSize: '0.825rem',
                  fontWeight: 800,
                  padding: '0.35rem 0.9rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--c-dark-blue)',
                  color: 'var(--c-white)'
                }}>
                  {group.rangeTitle}
                </span>
              </div>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--c-dark-blue)', marginBottom: '0.35rem' }}>
                {group.stage}
              </h3>

              <div style={{ color: group.color, fontSize: '0.85rem', fontWeight: 600, fontStyle: 'italic', marginBottom: '1rem' }}>
                «{group.tagline}»
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>
                {group.description}
              </p>

              {/* Enfoques clave */}
              <div style={{
                background: 'var(--c-light-gray)',
                borderRadius: 'var(--radius-sm)',
                padding: '1rem',
                marginBottom: '1.25rem'
              }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--c-dark-blue)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
                  Enfoques Clave:
                </span>
                <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {group.keyFocus.map((focus, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span style={{ color: group.color }}>•</span>
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recomendación */}
              <p style={{ fontSize: '0.8rem', color: 'var(--c-navy)', fontWeight: 600, marginBottom: '1.5rem' }}>
                💡 {group.recommendation}
              </p>

              {/* Botón de filtrar */}
              <button
                onClick={() => onSelectAge(group.id)}
                className="btn btn-outline-dark"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Ver oportunidades de {group.rangeTitle}</span>
                <IconChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
