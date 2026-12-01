import React from 'react';
import { AGE_GROUPS_DATA } from '../data/ageGroupsData';
import { IconSparkles, IconCompass, IconBriefcase, IconChevronRight, IconCheckCircle } from './Icons';

export const AgeGroupsSection = ({ onSelectAge }) => {
  const getAgeIcon = (icon) => {
    switch (icon) {
      case 'sparkles':
        return <IconSparkles size={22} />;
      case 'compass':
        return <IconCompass size={22} />;
      case 'briefcase':
        return <IconBriefcase size={22} />;
      default:
        return <IconSparkles size={22} />;
    }
  };

  return (
    <section id="edades" className="section section-cream">
      <div className="container">
        <div className="section-header">
          <div className="section-badge badge-emerald">
            <IconCompass size={15} />
            <span>Encuentra tu programa</span>
          </div>
          <h2 className="section-title">
            Oportunidades pensadas según tu edad
          </h2>
          <p className="section-subtitle">
            Elige tu rango de edad para descubrir las becas, semilleros y programas diseñados para tu etapa actual.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {AGE_GROUPS_DATA.map((group) => (
            <article
              key={group.id}
              style={{
                background: 'var(--c-white)',
                borderRadius: 'var(--radius-xl)',
                padding: '1.85rem',
                border: '1.5px solid var(--c-border)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                transition: 'transform var(--trans-base), box-shadow var(--trans-base)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: group.bgColor,
                  color: group.textColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getAgeIcon(group.icon)}
                </div>

                <span style={{
                  padding: '0.32rem 0.9rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--c-emerald-dark)',
                  color: '#FFFFFF',
                  fontSize: '0.82rem',
                  fontWeight: 800
                }}>
                  {group.rangeTitle}
                </span>
              </div>

              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--c-emerald)', marginBottom: '0.2rem' }}>
                  {group.stage}
                </div>
                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.4rem' }}>{group.tagline}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {group.description}
                </p>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1 }}>
                {group.keyFocus.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <IconCheckCircle size={15} className="text-emerald" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelectAge(group.id)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <span>Ver programas ({group.rangeTitle})</span>
                <IconChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
