import React, { useEffect } from 'react';
import {
  IconX,
  IconHeart,
  IconExternalLink,
  IconCheckCircle,
  IconShare,
  IconInfo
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
      if (e.key === 'Escape') {
        onClose();
      }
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

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      onShowToast("¡Enlace de la convocatoria copiado al portapapeles!");
    } else {
      onShowToast("Comparte esta convocatoria con tus amigos.");
    }
  };

  const handleApplyClick = () => {
    onShowToast(`Abriendo portal oficial de: ${opportunity.title}`);
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content" role="dialog" aria-modal="true">
        {/* Cabecera del Modal */}
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              <span style={{
                background: 'rgba(23, 105, 255, 0.1)',
                color: 'var(--c-bright-blue)',
                padding: '0.25rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase'
              }}>
                {opportunity.category}
              </span>

              <span style={{
                background: '#F1F5F9',
                color: 'var(--c-navy)',
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>
                📍 {opportunity.scopeDetail}
              </span>

              {opportunity.womenFocus && (
                <span style={{
                  background: 'rgba(157, 78, 221, 0.15)',
                  color: '#7B2CBF',
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}>
                  ✨ Mujeres STEM / Liderazgo
                </span>
              )}
            </div>

            <h2 style={{ fontSize: '1.5rem', color: 'var(--c-dark-blue)', lineHeight: 1.3 }}>
              {opportunity.title}
            </h2>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600, marginTop: '0.25rem' }}>
              Organizado por: <strong>{opportunity.institution}</strong>
            </div>
          </div>

          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Cerrar ventana"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="modal-body">
          {/* Ficha Rápida de Datos Clave */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem',
            background: 'var(--c-light-gray)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            marginBottom: '1.75rem'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Fecha Límite:</span>
              <strong style={{ color: '#E65100', fontSize: '0.9rem' }}>📅 {opportunity.deadline}</strong>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Modalidad:</span>
              <strong style={{ color: 'var(--c-navy)', fontSize: '0.9rem' }}>🖥️ {opportunity.modality}</strong>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Edad Recomendada:</span>
              <strong style={{ color: 'var(--c-navy)', fontSize: '0.9rem' }}>👥 {opportunity.ageGroup}</strong>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Tipo:</span>
              <strong style={{ color: 'var(--c-bright-blue)', fontSize: '0.9rem' }}>🎯 {opportunity.programType}</strong>
            </div>
          </div>

          {/* Descripción Completa */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--c-dark-blue)', marginBottom: '0.5rem' }}>
              Descripción de la Oportunidad
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.975rem' }}>
              {opportunity.description}
            </p>
          </div>

          {/* Requisitos */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--c-dark-blue)', marginBottom: '0.75rem' }}>
              Requisitos para Postular
            </h3>
            <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
              {opportunity.requirements.map((req, idx) => (
                <li key={idx} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  marginBottom: '0.6rem',
                  fontSize: '0.925rem',
                  color: 'var(--text-primary)'
                }}>
                  <span style={{ color: 'var(--c-bright-blue)', marginTop: 2 }}>
                    <IconCheckCircle size={18} />
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Beneficios Incluidos */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--c-dark-blue)', marginBottom: '0.75rem' }}>
              Beneficios que Otorga
            </h3>
            <div style={{
              background: 'rgba(0, 196, 159, 0.08)',
              border: '1px solid rgba(0, 196, 159, 0.25)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem'
            }}>
              <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                {opportunity.benefits.map((ben, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.6rem',
                    marginBottom: '0.5rem',
                    fontSize: '0.925rem',
                    color: 'var(--c-navy)'
                  }}>
                    <span style={{ color: '#00C49F', marginTop: 2 }}>✓</span>
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pasos para la postulación */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--c-dark-blue)', marginBottom: '0.75rem' }}>
              Paso a Paso para Participar
            </h3>
            <ol style={{ paddingLeft: '1.25rem', margin: 0, color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
              {opportunity.applicationSteps.map((step, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem' }}>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Aviso sobre datos demostrativos */}
          <div style={{
            background: '#FFFBEB',
            border: '1px solid #FDE68A',
            borderRadius: 'var(--radius-sm)',
            padding: '0.75rem 1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            fontSize: '0.825rem',
            color: '#92400E'
          }}>
            <IconInfo size={18} />
            <span>
              <strong>Nota de Transparencia:</strong> Esta convocatoria es un modelo demostrativo referencial creado para el diseño de la experiencia de usuario en NEXORA.
            </span>
          </div>
        </div>

        {/* Pie del Modal con Acciones */}
        <div className="modal-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Guardar Favorito */}
            <button
              onClick={() => onToggleFavorite(opportunity.id)}
              className="btn btn-outline-dark"
              style={{ padding: '0.65rem 1rem', fontSize: '0.875rem' }}
            >
              <IconHeart size={18} fill={isFavorite} />
              <span>{isFavorite ? 'Guardado' : 'Guardar en Favoritos'}</span>
            </button>

            {/* Compartir */}
            <button
              onClick={handleShare}
              className="btn btn-outline-dark"
              style={{ padding: '0.65rem 1rem', fontSize: '0.875rem' }}
              title="Compartir enlace"
            >
              <IconShare size={18} />
              <span>Compartir</span>
            </button>
          </div>

          {/* Enlace Oficial Simulado */}
          <a
            href={opportunity.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleApplyClick}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.9rem' }}
          >
            <span>Ir a la Página Oficial de Postulación</span>
            <IconExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};
