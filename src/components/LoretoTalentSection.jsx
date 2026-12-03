import React from 'react';
import { IconTrophy, IconChevronRight, IconSparkles, IconMapPin } from './Icons';

export const LoretoTalentSection = ({ stories, onStoriesClick, onReadStory }) => {
  const featuredYouth = stories.slice(0, 3);

  return (
    <section id="loreto" className="section section-mint">
      <div className="container">
        {/* Banner destacado inspirado en la referencia visual con fotografía real del Amazonas */}
        <div style={{
          background: 'linear-gradient(115deg, rgba(6, 78, 59, 0.94) 0%, rgba(4, 108, 78, 0.84) 55%, rgba(6, 78, 59, 0.72) 100%), url(/images/loreto-amazon.jpg) center/cover no-repeat',
          borderRadius: 'var(--radius-xl)',
          padding: '2.6rem 2.5rem',
          color: '#FFFFFF',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '2.5rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', maxWidth: '640px', zIndex: 2 }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: '16px',
              background: 'rgba(245, 183, 49, 0.16)',
              border: '1px solid rgba(245, 183, 49, 0.4)',
              color: 'var(--c-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <IconTrophy size={30} />
            </div>

            <div>
              <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', marginBottom: '0.35rem' }}>
                Loreto también tiene talento
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: '0.98rem' }}>
                Grandes ideas, jóvenes talentos y sueños que nacen en nuestra región.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', zIndex: 2 }}>
            <button onClick={onStoriesClick} className="btn btn-gold">
              <span>Conoce sus historias</span>
              <IconChevronRight size={16} />
            </button>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: '1.1rem',
              color: 'var(--c-gold-soft)'
            }}>
              ¡Tú también puedes lograrlo!
            </span>
          </div>
        </div>

        {/* Tarjetas destacadas de talento joven (Demo) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.35rem'
        }}>
          {featuredYouth.map((person) => (
            <article
              key={person.id}
              style={{
                background: 'var(--c-white)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                border: '1.5px solid var(--c-border)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                {person.imageUrl ? (
                  <img
                    src={person.imageUrl}
                    alt={person.name}
                    style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--c-emerald-bright)' }}
                  />
                ) : (
                  <div style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    background: person.avatarBg || 'var(--p-mint-bg)',
                    color: person.avatarColor || 'var(--p-mint-text)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '1.2rem',
                    flexShrink: 0
                  }}>
                    {person.name.charAt(0)}
                  </div>
                )}

                <div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.15rem' }}>{person.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <IconMapPin size={12} />
                    <span>{person.location} • {person.age}</span>
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--c-emerald-dark)' }}>
                {person.title}
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {person.shortDescription}
              </p>

              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--c-emerald-dark)',
                  background: 'var(--c-emerald-soft)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  <IconSparkles size={11} style={{ display: 'inline', marginRight: 3 }} />
                  Talento Loreto
                </span>
                <button
                  onClick={() => onReadStory(person)}
                  style={{
                    color: 'var(--c-emerald)',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <span>Leer más</span>
                  <IconChevronRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
