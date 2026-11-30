import React from 'react';
import { IconSparkles, IconAward, IconGlobe } from './Icons';

export const AboutSection = () => {
  return (
    <section id="nosotros" className="section section-dark">
      <div className="container">
        {/* Encabezado */}
        <div className="section-header">
          <div className="section-badge badge-cyan">
            <IconSparkles size={16} />
            <span>Nuestra Identidad</span>
          </div>
          <h2 className="section-title">
            Conoce Más Sobre el Proyecto NEXORA
          </h2>
          <p className="section-subtitle">
            Un puente tecnológico y humano nacido para que ningún talento loretano se quede atrás por falta de acceso o información.
          </p>
        </div>

        {/* ¿Qué es NEXORA? */}
        <div style={{
          background: 'rgba(11, 33, 69, 0.7)',
          border: '1px solid rgba(53, 215, 242, 0.25)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          marginBottom: '3rem',
          backdropFilter: 'blur(16px)'
        }}>
          <h3 style={{ fontSize: '1.6rem', color: '#FFFFFF', marginBottom: '1rem' }}>
            ¿Qué es NEXORA?
          </h3>
          <p style={{ color: 'var(--text-light-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            <strong>NEXORA</strong> es una plataforma de articulación de oportunidades concebida como un ecosistema digital inclusivo. 
            Su misión es conectar a adolescentes y jóvenes de Loreto (Iquitos y sus 8 provincias fluviales) con oportunidades regionales, 
            nacionales e internacionales en áreas críticas para el desarrollo: becas de estudio, aceleración de emprendimientos, 
            laboratorios tecnológicos y de ciencia, concursos de innovación y programas de liderazgo formativo.
          </p>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.6rem 1.25rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(53, 215, 242, 0.15)',
            border: '1px solid rgba(53, 215, 242, 0.35)',
            color: 'var(--c-cyan)',
            fontWeight: 700,
            fontSize: '0.95rem'
          }}>
            <span>Eslogan Central:</span>
            <em>«Tu origen no limita tu futuro; las oportunidades pueden llevarte más lejos»</em>
          </div>
        </div>

        {/* Misión y Visión */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Misión */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 'var(--radius-md)',
            padding: '2rem'
          }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(23, 105, 255, 0.2)',
              color: 'var(--c-bright-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              <IconGlobe size={24} />
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.3rem', marginBottom: '0.75rem' }}>
              Nuestra Misión
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.95rem', lineHeight: 1.65 }}>
              Democratizar el acceso a oportunidades educativas, tecnológicas y profesionales para adolescentes 
              y jóvenes de la Amazonía peruana, eliminando las asimetrías de información y brindando acompañamiento 
              intuitivo que potencie sus trayectorias de vida.
            </p>
          </div>

          {/* Visión */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 'var(--radius-md)',
            padding: '2rem'
          }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(53, 215, 242, 0.2)',
              color: 'var(--c-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              <IconSparkles size={24} />
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.3rem', marginBottom: '0.75rem' }}>
              Nuestra Visión
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.95rem', lineHeight: 1.65 }}>
              Ser la plataforma de referencia en el oriente peruano donde cada estudiante loretano encuentre 
              la ruta exacta, los requisitos y la confianza para acceder a becas, emprender proyectos sostenibles 
              y convertirse en líder con impacto global desde su identidad amazónica.
            </p>
          </div>
        </div>

        {/* Objetivos y Valores */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Objetivos */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 'var(--radius-md)',
            padding: '2rem'
          }}>
            <h4 style={{ color: 'var(--c-cyan)', fontSize: '1.15rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Objetivos Estratégicos
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-light-muted)', fontSize: '0.925rem', lineHeight: 1.6 }}>
              <li style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.6rem' }}>
                <span style={{ color: 'var(--c-cyan)' }}>✓</span>
                <span>Centralizar convocatorias oficiales y verificadas en un lenguaje claro para adolescentes.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.6rem' }}>
                <span style={{ color: 'var(--c-cyan)' }}>✓</span>
                <span>Promover la participación protagónica de mujeres jóvenes en ciencia y tecnología.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.6rem' }}>
                <span style={{ color: 'var(--c-cyan)' }}>✓</span>
                <span>Incentivar el arraigo y la inversión de talento en el desarrollo sostenible de la selva.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem' }}>
                <span style={{ color: 'var(--c-cyan)' }}>✓</span>
                <span>Facilitar herramientas prácticas para preparar postulaciones sólidas y exitosas.</span>
              </li>
            </ul>
          </div>

          {/* Valores Fundamentales */}
          <div style={{
            background: 'rgba(7, 21, 47, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 'var(--radius-md)',
            padding: '2rem'
          }}>
            <h4 style={{ color: 'var(--c-cyan)', fontSize: '1.15rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Valores Institucionales
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <strong style={{ color: '#FFFFFF', display: 'block', fontSize: '0.95rem' }}>Equidad e Inclusión</strong>
                <span style={{ color: 'var(--text-light-muted)', fontSize: '0.85rem' }}>Oportunidades para todas las realidades sociales.</span>
              </div>
              <div>
                <strong style={{ color: '#FFFFFF', display: 'block', fontSize: '0.95rem' }}>Empoderamiento Femenino</strong>
                <span style={{ color: 'var(--text-light-muted)', fontSize: '0.85rem' }}>Cierre de brechas de género en STEM.</span>
              </div>
              <div>
                <strong style={{ color: '#FFFFFF', display: 'block', fontSize: '0.95rem' }}>Resiliencia Amazónica</strong>
                <span style={{ color: 'var(--text-light-muted)', fontSize: '0.85rem' }}>Orgullo e innovación con identidad cultural.</span>
              </div>
              <div>
                <strong style={{ color: '#FFFFFF', display: 'block', fontSize: '0.95rem' }}>Transparencia Absoluta</strong>
                <span style={{ color: 'var(--text-light-muted)', fontSize: '0.85rem' }}>Información clara, verificable y gratuita.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compromiso Especial con la Igualdad y Talento Femenino */}
        <div style={{
          background: 'linear-gradient(90deg, rgba(157, 78, 221, 0.25) 0%, rgba(23, 105, 255, 0.2) 100%)',
          border: '1.5px solid rgba(157, 78, 221, 0.4)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem 2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          flexWrap: 'wrap'
        }}>
          <div style={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            background: 'rgba(157, 78, 221, 0.3)',
            color: '#d8b4fe',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <IconAward size={32} />
          </div>

          <div style={{ flex: '1 1 500px' }}>
            <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem', marginBottom: '0.4rem' }}>
              Compromiso Firme con el Talento y Liderazgo de las Mujeres
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              En NEXORA creemos que cuando una mujer joven accede a la educación superior y a la ciencia, 
              toda su comunidad avanza. Destacamos y priorizamos programas con enfoque de género para cerrar 
              la brecha en carreras científicas y puestos de liderazgo en la Amazonía.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
