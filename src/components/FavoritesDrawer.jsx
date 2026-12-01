import React, { useEffect } from 'react';
import { IconX, IconHeart, IconTrash, IconChevronRight } from './Icons';

export const FavoritesDrawer = ({
  isOpen,
  onClose,
  favorites,
  opportunities,
  onRemoveFavorite,
  onClearAll,
  onOpenDetails
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const savedItems = opportunities.filter((item) => favorites.includes(item.id));

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay active"
      style={{ justifyContent: 'flex-end', padding: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Oportunidades guardadas"
        style={{
          background: 'var(--c-white)',
          width: '100%',
          maxWidth: 420,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-12px 0 36px rgba(6, 78, 59, 0.2)'
        }}
      >
        <div className="modal-header" style={{ padding: '1.25rem 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <IconHeart size={20} fill className="text-emerald" />
            <h2 style={{ fontSize: '1.2rem' }}>Mis Guardados ({savedItems.length})</h2>
          </div>
          <button onClick={onClose} className="modal-close-btn" aria-label="Cerrar guardados">
            <IconX size={18} />
          </button>
        </div>

        <div style={{ padding: '1.25rem 1.5rem', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {savedItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.35rem' }}>Aún no has guardado oportunidades</p>
              <p style={{ fontSize: '0.88rem' }}>Toca el corazón en cualquier tarjeta para tenerla siempre a la mano.</p>
            </div>
          ) : (
            savedItems.map((item) => (
              <div
                key={item.id}
                style={{
                  background: 'var(--c-cream)',
                  border: '1px solid var(--c-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--c-emerald)' }}>
                    {item.category}
                  </span>
                  <button
                    onClick={() => onRemoveFavorite(item.id)}
                    style={{ color: 'var(--text-muted)' }}
                    aria-label="Quitar de favoritos"
                  >
                    <IconTrash size={15} />
                  </button>
                </div>
                <h3 style={{ fontSize: '0.98rem' }}>{item.title}</h3>
                <button
                  onClick={() => {
                    onClose();
                    onOpenDetails(item);
                  }}
                  style={{
                    alignSelf: 'flex-start',
                    color: 'var(--c-emerald-dark)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <span>Ver detalles</span>
                  <IconChevronRight size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {savedItems.length > 0 && (
          <div className="modal-footer" style={{ padding: '1rem 1.5rem' }}>
            <button onClick={onClearAll} className="btn btn-outline" style={{ width: '100%' }}>
              Limpiar guardados
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
