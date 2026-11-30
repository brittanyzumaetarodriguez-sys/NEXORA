import React from 'react';
import { IconSparkles } from './Icons';

export const Footer = ({ onNavigate, onShowToast }) => {
  const handleSocialClick = (network) => {
    onShowToast(`Canal de ${network}: Espacio reservado para el lanzamiento oficial.`);
  };

  return (
    <footer style={{
      backgroundColor: '#050E20',
      color: '#FFFFFF',
      borderTop: '1px solid rgba(53, 215, 242, 0.2)',
      paddingTop: '4.5rem',
      paddingBottom: '2.5rem'
    }}>
      <div className="container">
        {/* Grilla Principal del Footer */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '3rem',
          marginBottom: '3.5rem'
        }}>
          {/* Columna 1: Marca y Propósito */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                background: 'linear-gradient(135deg, #1769FF, #35D7F2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(53, 215, 242, 0.35)'
              }}>
                <IconSparkles size={20} className="text-white" />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                NEXORA<span style={{ color: 'var(--c-cyan)' }}>.</span>
              </span>
            </div>

            <p style={{
              color: 'var(--c-cyan)',
              fontSize: '0.925rem',
              fontWeight: 600,
              fontStyle: 'italic',
              marginBottom: '1rem',
              lineHeight: 1.4
            }}>
              «Tu origen no limita tu futuro; las oportunidades pueden llevarte más lejos»
            </p>

            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Plataforma digital dedicada a visibilizar y conectar el talento juvenil de Loreto con becas, 
              emprendimiento, tecnología y liderazgo global.
            </p>

            {/* Redes Sociales Reservadas */}
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {['Facebook', 'Instagram', 'TikTok', 'YouTube', 'LinkedIn'].map((net) => (
                <button
                  key={net}
                  onClick={() => handleSocialClick(net)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: 'var(--c-cyan)',
                    padding: '0.4rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    transition: 'all var(--trans-fast)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(53, 215, 242, 0.2)';
                    e.currentTarget.style.borderColor = 'var(--c-cyan)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  }}
                >
                  {net}
                </button>
              ))}
            </div>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Navegación Rápida
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li>
                <a href="#hero" onClick={(e) => { e.preventDefault(); onNavigate('hero'); }} style={{ color: 'var(--text-light-muted)' }}>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#oportunidades" onClick={(e) => { e.preventDefault(); onNavigate('oportunidades'); }} style={{ color: 'var(--text-light-muted)' }}>
                  Buscador de Convocatorias
                </a>
              </li>
              <li>
                <a href="#categorias" onClick={(e) => { e.preventDefault(); onNavigate('categorias'); }} style={{ color: 'var(--text-light-muted)' }}>
                  6 Categorías Formativas
                </a>
              </li>
              <li>
                <a href="#loreto" onClick={(e) => { e.preventDefault(); onNavigate('loreto'); }} style={{ color: 'var(--text-light-muted)' }}>
                  Loreto También Tiene Talento
                </a>
              </li>
              <li>
                <a href="#historias" onClick={(e) => { e.preventDefault(); onNavigate('historias'); }} style={{ color: 'var(--text-light-muted)' }}>
                  Historias e Inspiración
                </a>
              </li>
              <li>
                <a href="#edades" onClick={(e) => { e.preventDefault(); onNavigate('edades'); }} style={{ color: 'var(--text-light-muted)' }}>
                  Oportunidades Según tu Edad
                </a>
              </li>
              <li>
                <a href="#nosotros" onClick={(e) => { e.preventDefault(); onNavigate('nosotros'); }} style={{ color: 'var(--text-light-muted)' }}>
                  Sobre Nosotros
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Categorías */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Áreas de Interés
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-light-muted)' }}>
              <li>🎓 Becas Universitarias y Escolares</li>
              <li>🚀 Bio-Emprendimiento Amazónico</li>
              <li>💻 Tecnología, IA y Robótica</li>
              <li>👑 Liderazgo y Mujeres en STEM</li>
              <li>🏆 Concursos y Hackathones</li>
              <li>🌍 Intercambios Internacionales</li>
            </ul>
          </div>

          {/* Columna 4: Alcance y Contacto */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Alcance Territorial
            </h4>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem' }}>
              Con cobertura informativa para Maynas, Alto Amazonas, Loreto, Requena, Ucayali, Mariscal Ramón Castilla, Datem del Marañón y Putumayo.
            </p>
            <div style={{
              background: 'rgba(23, 105, 255, 0.15)',
              border: '1px solid rgba(23, 105, 255, 0.3)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem',
              fontSize: '0.8rem',
              color: 'var(--c-cyan)'
            }}>
              ✨ Especial visibilidad al talento femenino y al liderazgo juvenil de la Amazonía.
            </div>
          </div>
        </div>

        {/* Barra Inferior de Derechos y Disclaimer */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.825rem',
          color: 'var(--text-light-muted)'
        }}>
          <div>
            © 2026 <strong>NEXORA</strong>. Todos los derechos reservados.
          </div>

          <div style={{ fontStyle: 'italic', textAlign: 'right' }}>
            Desarrollado con compromiso educativo para la juventud de Loreto.
          </div>
        </div>
      </div>
    </footer>
  );
};
