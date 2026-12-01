import React from 'react';
import { IconSparkles, IconGlobe, IconAward, IconUsers, IconChevronRight, IconMapPin } from './Icons';

export const AboutSection = () => {
  const pillars = [
    {
      title: 'Misión',
      tag: 'Acceso sin barreras',
      description: 'Democratizar el acceso a oportunidades educativas, científicas, emprendedoras y de liderazgo para la juventud de Loreto.',
      icon: <IconGlobe size={22} />,
      bg: 'var(--p-mint-bg)',
      color: 'var(--p-mint-text)',
      bar: 'var(--c-emerald-bright)'
    },
    {
      title: 'Visión',
      tag: 'Proyección global',
      description: 'Consolidar una comunidad juvenil amazónica conectada con el mundo, protagonista de innovación, ciencia y desarrollo sostenible.',
      icon: <IconAward size={22} />,
      bg: 'var(--c-gold-soft)',
      color: 'var(--c-gold-dark)',
      bar: 'var(--c-gold)'
    },
    {
      title: 'Compromiso con Loreto',
      tag: 'Inclusión y talento femenino',
      description: 'Impulsar el talento de jóvenes de las 8 provincias de Loreto, dando especial visibilidad al liderazgo de chicas en ciencia y tecnología.',
      icon: <IconUsers size={22} />,
      bg: 'var(--p-violet-bg)',
      color: 'var(--p-violet-text)',
      bar: '#6366F1'
    }
  ];

  return (
    <section id="nosotros" className="section section-cream" style={{
      background: 'radial-gradient(circle at 90% 10%, rgba(167, 243, 208, 0.25) 0%, transparent 40%), radial-gradient(circle at 5% 85%, rgba(254, 243, 199, 0.35) 0%, transparent 40%), var(--c-cream)'
    }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge badge-emerald">
            <IconSparkles size={15} />
            <span>Sobre NEXORA</span>
          </div>
          <h2 className="section-title">
            Un puente de oportunidades para Loreto
          </h2>
          <p className="section-subtitle">
            «Tu origen no limita tu futuro; las oportunidades pueden llevarte más lejos»
          </p>
        </div>

        {/* Bloque principal editorial: Historia + Fotografía Amazónica */}
        <div className="about-split-grid">
          <div style={{
            background: 'var(--c-white)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.1rem',
            border: '1.5px solid var(--c-border)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.35rem'
          }}>
            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--c-emerald)',
                background: 'var(--c-emerald-soft)',
                padding: '0.25rem 0.7rem',
                borderRadius: 'var(--radius-full)',
                marginBottom: '0.5rem'
              }}>
                ¿Qué es NEXORA?
              </span>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}>
                Ecosistema juvenil que conecta talento con futuro
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                NEXORA es una plataforma educativa y tecnológica creada para acercar becas, concursos, cursos, mentorías e incubadoras a adolescentes y jóvenes de <strong>12 a 28 años</strong> de Loreto.
              </p>
            </div>

            <div style={{ height: 1, background: 'var(--c-border)' }} />

            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--c-gold-dark)',
                background: 'var(--c-gold-soft)',
                padding: '0.25rem 0.7rem',
                borderRadius: 'var(--radius-full)',
                marginBottom: '0.5rem'
              }}>
                ¿Por qué nace el proyecto?
              </span>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                Muchos jóvenes con enorme potencial en la Amazonía pierden convocatorias clave por falta de información centralizada y clara. NEXORA cierra esa brecha reuniendo cada oportunidad de forma visual, rápida y accesible.
              </p>
            </div>

            <div style={{
              marginTop: 'auto',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.65rem',
              paddingTop: '0.5rem'
            }}>
              <a href="#oportunidades" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.86rem' }}>
                <span>Explorar oportunidades</span>
                <IconChevronRight size={15} />
              </a>
              <a href="#mapa" className="btn btn-outline" style={{ padding: '0.6rem 1.25rem', fontSize: '0.86rem' }}>
                <IconMapPin size={15} className="text-emerald" />
                <span>Ver mapa de Loreto</span>
              </a>
            </div>
          </div>

          {/* Tarjeta Visual Derecha con Fotografía y Métricas */}
          <div style={{
            position: 'relative',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            minHeight: 360,
            boxShadow: 'var(--shadow-lg)',
            border: '1.5px solid var(--c-border)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            background: 'linear-gradient(180deg, rgba(6, 78, 59, 0.1) 0%, rgba(6, 78, 59, 0.88) 100%), url(/images/loreto-amazon.jpg) center/cover no-repeat'
          }}>
            <div style={{
              position: 'absolute',
              top: 18,
              left: 18,
              background: 'rgba(255, 255, 255, 0.94)',
              color: 'var(--c-emerald-dark)',
              padding: '0.4rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.78rem',
              fontWeight: 700,
              boxShadow: 'var(--shadow-sm)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}>
              <IconSparkles size={14} className="text-gold" />
              <span>Desde la Amazonía al Mundo</span>
            </div>

            <div style={{ padding: '1.75rem', color: '#FFFFFF' }}>
              <p style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 700,
                lineHeight: 1.35,
                marginBottom: '1.15rem'
              }}>
                Creemos en el talento que nace junto a nuestros ríos y bosques.
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.65rem'
              }}>
                {[
                  { num: '12–28', label: 'Años' },
                  { num: '8', label: 'Provincias' },
                  { num: '100%', label: 'Accesible' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: 'rgba(255, 255, 255, 0.14)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.22)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.65rem 0.5rem',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--c-gold-soft)' }}>
                      {stat.num}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: 600 }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Misión, Visión y Compromiso */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '1.35rem'
        }}>
          {pillars.map((pillar) => (
            <article key={pillar.title} className="about-pillar-card">
              <div style={{ height: 5, background: pillar.bar, borderRadius: '999px 999px 0 0', margin: '-1.65rem -1.65rem 1.25rem -1.65rem' }} />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
                <div style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: pillar.bg,
                  color: pillar.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {pillar.icon}
                </div>

                <span style={{
                  background: pillar.bg,
                  color: pillar.color,
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.24rem 0.7rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  {pillar.tag}
                </span>
              </div>

              <h3 style={{ fontSize: '1.18rem', marginBottom: '0.45rem' }}>{pillar.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.91rem', lineHeight: 1.6 }}>
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
