import React from 'react';
import {
  IconGraduation,
  IconRocket,
  IconCpu,
  IconAward,
  IconTrophy,
  IconUsers,
  IconChevronRight,
  IconSparkles
} from './Icons';

const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'graduation-cap':
      return <IconGraduation size={24} />;
    case 'rocket':
      return <IconRocket size={24} />;
    case 'cpu':
      return <IconCpu size={24} />;
    case 'award':
      return <IconAward size={24} />;
    case 'users':
      return <IconUsers size={24} />;
    case 'trophy':
      return <IconTrophy size={24} />;
    default:
      return <IconSparkles size={24} />;
  }
};

export const CategoriesSection = ({ categories, onSelectCategory }) => {
  return (
    <section id="categorias" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge badge-emerald">
            <IconSparkles size={15} />
            <span>Categorías NEXORA</span>
          </div>
          <h2 className="section-title">
            Explora según tus intereses
          </h2>
          <p className="section-subtitle">
            Haz clic en cualquier categoría para filtrar al instante las oportunidades disponibles.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.35rem'
        }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.name)}
              style={{
                textAlign: 'left',
                background: 'var(--c-cream)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                border: '1.5px solid var(--c-border)',
                boxShadow: 'var(--shadow-xs)',
                transition: 'all var(--trans-base)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                e.currentTarget.style.borderColor = 'var(--c-emerald)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-xs)';
                e.currentTarget.style.borderColor = 'var(--c-border)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: '14px',
                  background: cat.bgColor,
                  color: cat.textColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getCategoryIcon(cat.icon)}
                </div>

                <span style={{
                  background: cat.bgColor,
                  color: cat.textColor,
                  padding: '0.25rem 0.7rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.72rem',
                  fontWeight: 700
                }}>
                  {cat.badge}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{cat.name}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {cat.description}
                </p>
              </div>

              <div style={{
                marginTop: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--c-emerald)',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>
                <span>Ver oportunidades</span>
                <IconChevronRight size={15} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
