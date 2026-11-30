import React from 'react';
import { SCOPES_DATA } from '../data/scopesData';
import { IconMapPin, IconFlag, IconGlobe, IconChevronRight, IconCheckCircle } from './Icons';

export const ExploreWorldSection = ({ onSelectScope }) => {
  const getScopeIcon = (id) => {
    switch (id) {
      case 'Loreto':
        return <IconMapPin size={26} />;
      case 'Perú':
        return <IconFlag size={26} />;
      case 'Internacional':
        return <IconGlobe size={26} />;
      default:
        return <IconGlobe size={26} />;
    }
  };

  return (
    <section id="alcance" className="section section-light">
      <div className="container">
        {/* Encabezado */}
        <div className="section-header">
          <div className="section-badge badge-blue">
            <IconGlobe size={16} />
            <span>Horizontes Sin Límites</span>
          </div>
          <h2 className="section-title">
            Explora Oportunidades Según su Alcance Geográfico
          </h2>
          <p className="section-subtitle">
            Desde iniciativas con impacto directo en nuestras comunidades amazónicas hasta becas
            para recorrer el mundo con todo cubierto.
          </p>
        </div>

        {/* 3 Tarjetas de Alcance */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {SCOPES_DATA.map((scope) => (
            <div
              key={scope.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem',
                border: '1.5px solid var(--c-border-light)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all var(--trans-base)',
                position: 'relative'
              }}
            >
              {/* Cabecera */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{
                  width: 52,
                  height: 52,
                  borderRadius: 'var(--radius-md)',
                  background: `rgba(${scope.id === 'Loreto' ? '53, 215, 242' : scope.id === 'Perú' ? '23, 105, 255' : '0, 196, 159'}, 0.15)`,
                  color: scope.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getScopeIcon(scope.id)}
                </div>

                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '0.3rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--c-light-gray)',
                  color: 'var(--c-navy)'
                }}>
                  {scope.badge}
                </span>
              </div>

              <h3 style={{ fontSize: '1.35rem', color: 'var(--c-dark-blue)', marginBottom: '0.35rem' }}>
                {scope.title}
              </h3>
              <div style={{ color: scope.accent, fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem' }}>
                {scope.subtitle}
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>
                {scope.description}
              </p>

              {/* Lista de características */}
              <div style={{ marginBottom: '1.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--c-dark-blue)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
                  Tipos de Convocatorias:
                </span>
                <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {scope.features.map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span style={{ color: scope.accent }}><IconCheckCircle size={15} /></span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botón de Acción */}
              <button
                onClick={() => onSelectScope(scope.id)}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  backgroundColor: scope.accent,
                  borderColor: scope.accent,
                  color: scope.id === 'Loreto' ? 'var(--c-dark-blue)' : '#FFFFFF'
                }}
              >
                <span>{scope.actionText}</span>
                <IconChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
