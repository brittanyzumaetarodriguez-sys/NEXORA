import React, { useState } from 'react';
import { STORIES_DATA } from '../data/storiesData';
import { IconAward, IconCheckCircle, IconMapPin } from './Icons';

export const StoriesSection = () => {
  const [activeStoryId, setActiveStoryId] = useState(STORIES_DATA[0].id);

  const activeStory = STORIES_DATA.find(s => s.id === activeStoryId) || STORIES_DATA[0];

  return (
    <section id="historias" className="section section-white">
      <div className="container">
        {/* Encabezado */}
        <div className="section-header">
          <div className="section-badge badge-women">
            <IconAward size={16} />
            <span>Inspiración Juvenil</span>
          </div>
          <h2 className="section-title">
            Historias que Demuestran que Sí es Posible
          </h2>
          <p className="section-subtitle">
            Conoce casos ilustrativos que representan la fuerza, la inventiva y el liderazgo de las y los jóvenes 
            en la ciencia, el emprendimiento, la educación y la comunidad amazónica.
          </p>
        </div>

        {/* Nota de Transparencia de Prototipo */}
        <div style={{
          textAlign: 'center',
          fontSize: '0.825rem',
          color: 'var(--text-secondary)',
          fontStyle: 'italic',
          marginBottom: '2.5rem'
        }}>
          * Casos ilustrativos de orientación formativa y motivación para el prototipo de NEXORA.
        </div>

        {/* Selector de Pestañas por Categoría de Historia */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0.6rem',
          marginBottom: '2.5rem'
        }}>
          {STORIES_DATA.map((story) => {
            const isActive = story.id === activeStoryId;
            return (
              <button
                key={story.id}
                onClick={() => setActiveStoryId(story.id)}
                style={{
                  padding: '0.65rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  background: isActive ? 'var(--c-dark-blue)' : '#F1F5F9',
                  color: isActive ? 'var(--c-cyan)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  border: isActive ? '1px solid var(--c-bright-blue)' : '1px solid transparent',
                  boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
                  transition: 'all var(--trans-fast)'
                }}
              >
                {story.tag}
              </button>
            );
          })}
        </div>

        {/* Detalle de la Historia Activa */}
        <div style={{
          background: 'linear-gradient(135deg, #07152F 0%, #0B2145 100%)',
          color: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 1fr) 2fr',
          gap: '2.5rem',
          alignItems: 'center',
          border: '1.5px solid rgba(53, 215, 242, 0.25)',
          position: 'relative'
        }}>
          {/* Columna Izquierda: Perfil y Avatar Simulado */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: 'var(--radius-md)',
            padding: '2rem',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{
              width: 86,
              height: 86,
              borderRadius: '50%',
              background: `linear-gradient(135deg, var(--c-bright-blue), ${activeStory.badgeColor})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '2rem',
              fontWeight: 800,
              margin: '0 auto 1.25rem auto',
              boxShadow: `0 8px 24px ${activeStory.badgeColor}40`
            }}>
              {activeStory.name.charAt(0)}
            </div>

            <span style={{
              display: 'inline-block',
              background: `rgba(255, 255, 255, 0.12)`,
              color: activeStory.badgeColor,
              padding: '0.25rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '0.6rem'
            }}>
              {activeStory.tag}
            </span>

            <h3 style={{ color: '#FFFFFF', fontSize: '1.4rem', marginBottom: '0.25rem' }}>
              {activeStory.name}
            </h3>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              color: 'var(--c-cyan)',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '0.5rem'
            }}>
              <IconMapPin size={15} />
              <span>{activeStory.location} ({activeStory.age})</span>
            </div>

            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.85rem' }}>
              {activeStory.role}
            </p>
          </div>

          {/* Columna Derecha: Cita y Trayectoria */}
          <div>
            <div style={{
              fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
              fontStyle: 'italic',
              color: 'var(--c-cyan)',
              marginBottom: '1.5rem',
              lineHeight: 1.5,
              fontWeight: 600
            }}>
              «{activeStory.quote}»
            </div>

            <p style={{
              color: 'var(--text-light-muted)',
              fontSize: '1rem',
              lineHeight: 1.7,
              marginBottom: '1.75rem'
            }}>
              {activeStory.bio}
            </p>

            <div style={{
              background: 'rgba(53, 215, 242, 0.12)',
              borderLeft: `4px solid ${activeStory.badgeColor}`,
              borderRadius: 'var(--radius-sm)',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{ color: activeStory.badgeColor, flexShrink: 0 }}>
                <IconCheckCircle size={22} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', display: 'block' }}>
                  Logro Clave Inspirador:
                </span>
                <span style={{ fontSize: '0.925rem', color: '#FFFFFF', fontWeight: 600 }}>
                  {activeStory.keyAchievement}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
