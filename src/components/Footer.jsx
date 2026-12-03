import React from 'react';

export const Footer = ({ onNavigate }) => {
  return (
    <footer style={{
      background: 'var(--c-emerald-dark)',
      color: '#FFFFFF',
      padding: '3rem 0 2rem'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.14)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img
              src="/images/nexora-icon.jpg"
              alt="Logo NEXORA"
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                objectFit: 'cover',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
              }}
            />
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.3rem' }}>NEXORA</div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.78)' }}>
                «Tu origen no limita tu futuro; las oportunidades pueden llevarte más lejos»
              </div>
            </div>
          </div>

          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.88rem' }}>
            {[
              { id: 'hero', label: 'Inicio' },
              { id: 'oportunidades', label: 'Oportunidades' },
              { id: 'mapa', label: 'Mapa' },
              { id: 'categorias', label: 'Categorías' },
              { id: 'historias', label: 'Historias' },
              { id: 'nosotros', label: 'Sobre nosotros' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); onNavigate(link.id); }}
                style={{ color: 'rgba(255, 255, 255, 0.85)', fontWeight: 600 }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div style={{
          paddingTop: '1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.75rem',
          fontSize: '0.8rem',
          color: 'rgba(255, 255, 255, 0.72)'
        }}>
          <span>NEXORA • Plataforma juvenil para Loreto (12 a 28 años)</span>
          <span>Región Loreto, Perú • «Tu origen no limita tu futuro»</span>
        </div>
      </div>
    </footer>
  );
};
