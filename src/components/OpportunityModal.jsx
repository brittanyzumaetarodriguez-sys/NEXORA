import React, { useEffect } from 'react';
import {
  IconX,
  IconHeart,
  IconExternalLink,
  IconCheckCircle,
  IconInfo,
  IconCalendar,
  IconMapPin,
  IconMonitor,
  IconUsers
} from './Icons';

export const OpportunityModal = ({
  opportunity,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
  onShowToast
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !opportunity) return null;

  const isDemoLink = !opportunity.officialLink || opportunity.officialLink === '#convocatoria-demo';

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-opp-title">
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              <span className="section-badge badge-emerald" style={{ marginBottom: 0 }}>
                {opportunity.category}
              </span>
              {opportunity.isDemo && (
                <span className="section-badge badge-gold" style={{ marginBottom: 0 }}>
                  <IconInfo size={13} />
                  <span>Dato de demostración</span>
                </span>
              )}
            </div>
            <h2 id="modal-opp-title" style={{ fontSize: '1.45rem', marginBottom: '0.25rem' }}>
              {opportunity.title}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Organiza: {opportunity.institution}
            </p>
          </div>

          <button onClick={onClose} className="modal-close-btn" aria-label="Cerrar ventana">
            <IconX size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
          {/* Meta rápida */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem',
            background: 'var(--c-cream)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--c-border)'
          }}>
            <div style={{ fontSize: '0.84rem' }}>
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <IconUsers size={14} /> Edad
              </div>
              <strong style={{ color: 'var(--c-emerald-dark)' }}>{opportunity.ageGroup}</strong>
            </div>
            <div style={{ fontSize: '0.84rem' }}>
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <IconMapPin size={14} /> Ubicación
              </div>
              <strong style={{ color: 'var(--c-emerald-dark)' }}>{opportunity.location}</strong>
            </div>
            <div style={{ fontSize: '0.84rem' }}>
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <IconMonitor size={14} /> Modalidad
              </div>
              <strong style={{ color: 'var(--c-emerald-dark)' }}>{opportunity.modality}</strong>
            </div>
            <div style={{ fontSize: '0.84rem' }}>
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <IconCalendar size={14} /> Fecha de cierre
              </div>
              <strong style={{ color: 'var(--c-emerald-dark)' }}>{opportunity.deadline}</strong>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Descripción</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
              {opportunity.description}
            </p>
          </div>

          {/* Beneficios */}
          {opportunity.benefits?.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.45rem' }}>Beneficios</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {opportunity.benefits.map((b, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    <IconCheckCircle size={16} className="text-emerald" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requisitos */}
          {opportunity.requirements?.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.45rem' }}>Requisitos</h3>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {opportunity.requirements.map((r, idx) => (
                  <li key={idx}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Documentos necesarios */}
          {opportunity.documents?.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.45rem' }}>Documentos necesarios</h3>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {opportunity.documents.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            onClick={() => onToggleFavorite(opportunity.id)}
            className="btn btn-outline"
          >
            <IconHeart size={16} fill={isFavorite} />
            <span>{isFavorite ? 'Guardado en favoritos' : 'Guardar en favoritos'}</span>
          </button>

          {isDemoLink ? (
            <button
              onClick={() => onShowToast('Esta es una convocatoria de demostración (enlace de prueba).')}
              className="btn btn-primary"
            >
              <span>Enlace oficial (Demo)</span>
              <IconExternalLink size={16} />
            </button>
          ) : (
            <a
              href={opportunity.officialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Ir al enlace oficial</span>
              <IconExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
