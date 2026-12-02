import React from 'react';
import { IconCalendar, IconChevronRight } from './Icons';
import { OpportunityIllustration } from './Illustrations';

export const FeaturedOpportunitiesSection = ({
  opportunities,
  categories,
  onOpenDetails,
  onViewAll
}) => {
  const featuredList = opportunities.filter((o) => o.featured).slice(0, 4);

  const getCategoryStyle = (catName) => {
    const found = categories.find((c) => c.name === catName);
    return found || { bgColor: 'var(--p-mint-bg)', textColor: 'var(--p-mint-text)' };
  };

  return (
    <section className="section section-cream" style={{ paddingTop: '2.25rem', paddingBottom: '2.75rem' }}>
      <div className="container">
        {/* Cabecera con barra vertical dorada */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{ borderLeft: '4px solid var(--c-gold)', paddingLeft: '0.9rem' }}>
            <h2 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', marginBottom: '0.15rem' }}>
              Oportunidades destacadas
            </h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Becas, programas y convocatorias que no puedes perderte.
            </p>
          </div>

          <button onClick={onViewAll} className="btn btn-outline" style={{ padding: '0.5rem 1.15rem', fontSize: '0.86rem' }}>
            <span>Ver todas</span>
            <IconChevronRight size={15} />
          </button>
        </div>

        {/* 4 Tarjetas horizontales destacadas */}
        <div className="featured-grid">
          {featuredList.map((opp) => {
            const catStyle = getCategoryStyle(opp.category);
            return (
              <article key={opp.id} className="featured-card">
                <div className="featured-card-thumb" style={{ background: catStyle.bgColor }}>
                  {opp.imageUrl ? (
                    <img src={opp.imageUrl} alt={opp.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <OpportunityIllustration type={opp.illustrationKey} title={opp.title} imageUrl="" />
                  )}
                </div>

                <div className="featured-card-body">
                  <span
                    style={{
                      alignSelf: 'flex-end',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      padding: '0.18rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      background: catStyle.bgColor,
                      color: catStyle.textColor
                    }}
                  >
                    {opp.programType || opp.category}
                  </span>

                  <h3 className="featured-card-title">{opp.title}</h3>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-secondary)', minWidth: 0 }}>
                    <IconCalendar size={13} className="text-emerald" style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
                      {opp.deadline}
                    </span>
                  </div>

                  <button
                    onClick={() => onOpenDetails(opp)}
                    className="featured-card-btn"
                  >
                    <span>Ver más</span>
                    <IconChevronRight size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pill inferior Loreto centrado */}
        <div style={{ marginTop: '1.75rem', display: 'flex', justifyContent: 'center' }}>
          <a
            href="#loreto"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1.2rem',
              borderRadius: 'var(--radius-full)',
              background: 'var(--c-gold-soft)',
              border: '1px solid rgba(245, 183, 49, 0.45)',
              color: 'var(--c-emerald-dark)',
              fontSize: '0.86rem',
              fontWeight: 700
            }}
          >
            <span>⭐ Loreto también sueña en grande</span>
            <span aria-hidden="true">🤍</span>
          </a>
        </div>
      </div>
    </section>
  );
};

