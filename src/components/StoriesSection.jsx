import React, { useState } from 'react';
import { IconSparkles, IconChevronRight, IconX, IconMapPin, IconInfo } from './Icons';

export const StoriesSection = ({ stories, activeStory, onSelectStory }) => {
  const [localStory, setLocalStory] = useState(null);
  const currentStory = activeStory !== undefined ? activeStory : localStory;
  const setStory = onSelectStory || setLocalStory;

  return (
    <section id="historias" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge badge-gold">
            <IconSparkles size={15} />
            <span>Historias Juveniles</span>
          </div>
          <h2 className="section-title">
            Experiencias que inspiran a toda la región
          </h2>
          <p className="section-subtitle">
            Relatos de jóvenes que apuestan por la ciencia, el emprendimiento y el liderazgo desde Loreto.
          </p>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            marginTop: '0.85rem',
            padding: '0.35rem 0.9rem',
            borderRadius: 'var(--radius-full)',
            background: 'var(--c-cream)',
            border: '1px solid var(--c-border)',
            color: 'var(--text-secondary)',
            fontSize: '0.78rem',
            fontWeight: 600
          }}>
            <IconInfo size={14} className="text-emerald" />
            <span>Historias de demostración ilustrativas</span>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
          gap: '1.35rem'
        }}>
          {stories.map((story) => (
            <article
              key={story.id}
              style={{
                background: 'var(--c-cream)',
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--c-border)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 'var(--shadow-xs)',
                transition: 'transform var(--trans-base), box-shadow var(--trans-base)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-xs)';
              }}
            >
              {/* Cabecera visual / fotografía */}
              <div style={{
                height: 150,
                background: story.avatarBg || 'var(--p-mint-bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {story.imageUrl ? (
                  <img src={story.imageUrl} alt={story.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{
                    width: 78,
                    height: 78,
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    color: story.avatarColor || 'var(--c-emerald-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    fontWeight: 800,
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {story.name.charAt(0)}
                  </div>
                )}

                <span style={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  background: 'rgba(255, 255, 255, 0.92)',
                  color: 'var(--c-emerald-dark)',
                  padding: '0.22rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.72rem',
                  fontWeight: 700
                }}>
                  {story.tag}
                </span>
              </div>

              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {story.name} • {story.age}
                </div>
                <h3 style={{ fontSize: '1.05rem', lineHeight: 1.3 }}>{story.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {story.shortDescription}
                </p>

                <button
                  onClick={() => setStory(story)}
                  className="btn btn-outline"
                  style={{ marginTop: 'auto', width: '100%', padding: '0.52rem 1rem', fontSize: '0.84rem' }}
                >
                  <span>Leer más</span>
                  <IconChevronRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal de Historia Completa */}
      {currentStory && (
        <div
          className="modal-overlay active"
          onClick={(e) => {
            if (e.target === e.currentTarget) setStory(null);
          }}
        >
          <div className="modal-content" role="dialog" aria-modal="true" style={{ maxWidth: 620 }}>
            <div className="modal-header">
              <div>
                <span className="section-badge badge-gold" style={{ marginBottom: '0.45rem' }}>
                  {currentStory.tag} • Historia de demostración
                </span>
                <h2 style={{ fontSize: '1.35rem' }}>{currentStory.title}</h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <IconMapPin size={14} /> {currentStory.name} ({currentStory.age}) — {currentStory.location}
                </p>
              </div>
              <button onClick={() => setStory(null)} className="modal-close-btn" aria-label="Cerrar historia">
                <IconX size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                {currentStory.fullStory}
              </p>
              {currentStory.achievement && (
                <div style={{
                  background: 'var(--c-emerald-soft)',
                  border: '1px solid rgba(4, 120, 87, 0.2)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem 1rem',
                  color: 'var(--c-emerald-dark)',
                  fontWeight: 700,
                  fontSize: '0.88rem'
                }}>
                  Logro destacado: {currentStory.achievement}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
