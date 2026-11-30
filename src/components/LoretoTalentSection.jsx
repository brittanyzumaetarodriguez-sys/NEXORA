import React from 'react';
import { IconSparkles, IconAward, IconGlobe, IconCpu, IconChevronRight } from './Icons';

export const LoretoTalentSection = ({ onExploreClick }) => {
  return (
    <section id="loreto" className="section section-navy">
      <div className="container">
        {/* Encabezado */}
        <div className="section-header">
          <div className="section-badge badge-cyan">
            <IconSparkles size={16} />
            <span>Orgullo y Futuro Amazónico</span>
          </div>
          <h2 className="section-title" style={{ color: '#FFFFFF' }}>
            Loreto También Tiene Talento: De la Selva para el Mundo
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Nacer o crecer a orillas de los ríos amazónicos no es un límite, sino una fuente inagotable
            de resiliencia, creatividad y perspectiva única ante los retos del planeta.
          </p>
        </div>

        {/* Tarjeta Destacada con Mensaje Motivador */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(23, 105, 255, 0.2) 0%, rgba(53, 215, 242, 0.1) 100%)',
          border: '1.5px solid rgba(53, 215, 242, 0.3)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-card-dark)',
          marginBottom: '3rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ maxWidth: 850, margin: '0 auto', textAlign: 'center' }}>
            <span style={{
              display: 'inline-block',
              color: 'var(--c-cyan)',
              fontSize: '1rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}>
              Manifiesto NEXORA
            </span>

            <blockquote style={{
              fontSize: 'clamp(1.3rem, 2.5vw, 1.85rem)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.4,
              marginBottom: '1.5rem',
              fontFamily: 'var(--font-heading)'
            }}>
              «Tu origen geográfico nunca definirá el tamaño de tus sueños. Las herramientas, 
              la preparación y las oportunidades están aquí para llevar tu voz y tu talento tan lejos 
              como te lo propongas».
            </blockquote>

            <p style={{ color: 'var(--text-light-muted)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              Desde Maynas, Alto Amazonas, Loreto-Nauta, Requena, Ucayali, Mariscal Ramón Castilla, 
              Datem del Marañón hasta el Putumayo: en cada rincón de nuestra región hay mentes brillantes 
              listas para liderar en ciencia, bioeconomía, arte, justicia comunitaria y tecnología.
            </p>

            <button
              onClick={onExploreClick}
              className="btn btn-cyan"
              style={{ padding: '0.85rem 2.2rem' }}
            >
              <span>Acceder a las Convocatorias para Jóvenes de Loreto</span>
              <IconChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* 4 Pilares del Talento de Loreto */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem'
        }}>
          {/* Pilar 1 */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 'var(--radius-md)',
            padding: '1.75rem',
            backdropFilter: 'blur(10px)',
            transition: 'transform var(--trans-fast)'
          }}>
            <div style={{
              width: 46,
              height: 46,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(53, 215, 242, 0.15)',
              color: 'var(--c-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <IconGlobe size={24} />
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.15rem', marginBottom: '0.6rem' }}>
              Resiliencia y Creatividad Fluvial
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
              Aprender a resolver problemas en entornos desafiantes convierte a los adolescentes de la Amazonía en innovadores natos, capaces de adaptarse y liderar ante la incertidumbre.
            </p>
          </div>

          {/* Pilar 2: Enfoque Talento Femenino */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.75)',
            border: '1px solid rgba(157, 78, 221, 0.35)',
            borderRadius: 'var(--radius-md)',
            padding: '1.75rem',
            backdropFilter: 'blur(10px)',
            transition: 'transform var(--trans-fast)'
          }}>
            <div style={{
              width: 46,
              height: 46,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(157, 78, 221, 0.25)',
              color: '#d8b4fe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <IconAward size={24} />
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.15rem', marginBottom: '0.6rem' }}>
              Liderazgo de Mujeres Amazónicas
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
              Visibilizamos activamente a niñas y jóvenes mujeres en STEM, oratoria, investigación biológica y emprendimiento, derribando prejuicios y abriendo espacios de decisión.
            </p>
          </div>

          {/* Pilar 3 */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 'var(--radius-md)',
            padding: '1.75rem',
            backdropFilter: 'blur(10px)',
            transition: 'transform var(--trans-fast)'
          }}>
            <div style={{
              width: 46,
              height: 46,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(0, 196, 159, 0.2)',
              color: '#00C49F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <IconCpu size={24} />
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.15rem', marginBottom: '0.6rem' }}>
              Bioeconomía y Tecnología Sostenible
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
              La riqueza biológica de Loreto unida a la programación y la robótica crea soluciones para preservar nuestros ecosistemas y generar oportunidades económicas dignas.
            </p>
          </div>

          {/* Pilar 4 */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 'var(--radius-md)',
            padding: '1.75rem',
            backdropFilter: 'blur(10px)',
            transition: 'transform var(--trans-fast)'
          }}>
            <div style={{
              width: 46,
              height: 46,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(23, 105, 255, 0.2)',
              color: 'var(--c-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <IconSparkles size={24} />
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.15rem', marginBottom: '0.6rem' }}>
              Conexión Sin Fronteras
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.55 }}>
              NEXORA democratiza la información para que ninguna beca, fondo de financiamiento o pasantía internacional quede fuera del alcance por falta de difusión oportuna.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

