import React from 'react';
import { OPPORTUNITIES_DATA } from '../data/opportunitiesData';
import { IconHeart, IconX, IconCalendar, IconChevronRight } from './Icons';

export const FavoritesDrawer = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onClearAll,
  onOpenDetails
}) => {
  if (!isOpen) return null;

  const savedOpportunities = OPPORTUNITIES_DATA.filter((opp) => favorites.includes(opp.id));

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-content"
        style={{ maxWidth: 620 }}
        role="dialog"
        aria-modal="true"
      >
        {/* Cabecera */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'rgba(23, 105, 255, 0.15)',
              color: 'var(--c-bright-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <IconHeart size={20} fill={true} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--c-dark-blue)' }}>
                Mis Oportunidades Guardadas
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                {savedOpportunities.length} convocatoria{savedOpportunities.length === 1 ? '' : 's'} en tu lista de interés
              </p>
            </div>
          </div>

          <button onClick={onClose} className="modal-close-btn" aria-label="Cerrar">
            <IconX size={20} />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="modal-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {savedOpportunities.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {savedOpportunities.map((opp) => (
                <div
                  key={opp.id}
                  style={{
                    background: '#F8FAFC',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--c-border-light)',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <div>
                      <span style={{
                        fontSize: '0.725rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: 'var(--c-bright-blue)',
                        display: 'block',
                        marginBottom: '0.2rem'
                      }}>
                        {opp.category}
                      </span>
                      <h4 style={{ fontSize: '1.05rem', color: 'var(--c-dark-blue)', lineHeight: 1.3 }}>
                        {opp.title}
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        🏛️ {opp.institution}
                      </p>
                    </div>

                    <button
                      onClick={() => onRemoveFavorite(opp.id)}
                      style={{
                        color: '#EF4444',
                        padding: '0.3rem',
                        background: 'none',
                        borderRadius: 'var(--radius-sm)'
                      }}
                      title="Quitar de guardados"
                    >
                      <IconX size={18} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid #E2E8F0', paddingTop: '0.6rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <IconCalendar size={14} />
                      Hasta: {opp.deadline}
                    </span>

                    <button
                      onClick={() => {
                        onClose();
                        onOpenDetails(opp);
                      }}
                      style={{
                        color: 'var(--c-bright-blue)',
                        fontWeight: 700,
                        fontSize: '0.825rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <span>Ver ficha</span>
                      <IconChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: '#F1F5F9',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}>
                <IconHeart size={28} />
              </div>
              <h4 style={{ fontSize: '1.15rem', color: 'var(--c-dark-blue)', marginBottom: '0.5rem' }}>
                Aún no tienes convocatorias guardadas
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', maxWidth: 380, margin: '0 auto 1.5rem auto' }}>
                Haz clic en el icono de corazón en cualquier tarjeta de oportunidad para guardarla aquí y revisarla después.
              </p>
              <button
                onClick={onClose}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}
              >
                Explorar Oportunidades
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {savedOpportunities.length > 0 && (
          <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
            <button
              onClick={onClearAll}
              style={{
                color: '#EF4444',
                fontSize: '0.85rem',
                fontWeight: 600,
                background: 'none'
              }}
            >
              Vaciar lista de guardados
            </button>

            <button
              onClick={onClose}
              className="btn btn-primary"
              style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}
            >
              Listo
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
