import React, { useState } from 'react';
import { PROVINCES_DATA, NATIONAL_REGIONS_DATA, GLOBAL_HUBS_DATA } from '../data/provincesData';
import {
  IconMapPin,
  IconGlobe,
  IconFlag,
  IconSparkles,
  IconChevronRight
} from './Icons';

export const OpportunitiesMapSection = ({ onSelectOpportunity, onFilterByProvince }) => {
  const [mapScope, setMapScope] = useState('loreto'); // 'loreto' | 'nacional' | 'internacional'
  const [selectedProvinceId, setSelectedProvinceId] = useState('maynas');

  const selectedProvince = PROVINCES_DATA.find(p => p.id === selectedProvinceId) || PROVINCES_DATA[0];

  return (
    <section id="mapa" className="section section-dark" style={{ background: '#050F24' }}>
      <div className="container">
        {/* Encabezado de la Sección */}
        <div className="section-header">
          <div className="section-badge badge-cyan">
            <IconMapPin size={16} />
            <span>Cartografía Educativa Juvenil</span>
          </div>
          <h2 className="section-title" style={{ color: '#FFFFFF' }}>
            Mapa Interactivo de Oportunidades
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Explora las convocatorias según tu ubicación: navega por las 8 provincias de Loreto, 
            las macro-regiones del Perú y los centros de becas internacionales.
          </p>
        </div>

        {/* Conmutador de Ámbito del Mapa */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setMapScope('loreto')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.75rem 1.4rem',
              borderRadius: 'var(--radius-full)',
              background: mapScope === 'loreto' ? 'var(--c-bright-blue)' : 'rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: mapScope === 'loreto' ? '1.5px solid var(--c-cyan)' : '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: mapScope === 'loreto' ? '0 4px 20px rgba(23, 105, 255, 0.4)' : 'none',
              transition: 'all var(--trans-fast)'
            }}
          >
            <IconMapPin size={18} />
            <span>8 Provincias de Loreto</span>
          </button>

          <button
            onClick={() => setMapScope('nacional')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.75rem 1.4rem',
              borderRadius: 'var(--radius-full)',
              background: mapScope === 'nacional' ? 'var(--c-bright-blue)' : 'rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: mapScope === 'nacional' ? '1.5px solid var(--c-cyan)' : '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: mapScope === 'nacional' ? '0 4px 20px rgba(23, 105, 255, 0.4)' : 'none',
              transition: 'all var(--trans-fast)'
            }}
          >
            <IconFlag size={18} />
            <span>Macro-Regiones de Perú</span>
          </button>

          <button
            onClick={() => setMapScope('internacional')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.75rem 1.4rem',
              borderRadius: 'var(--radius-full)',
              background: mapScope === 'internacional' ? 'var(--c-bright-blue)' : 'rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: mapScope === 'internacional' ? '1.5px solid var(--c-cyan)' : '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: mapScope === 'internacional' ? '0 4px 20px rgba(23, 105, 255, 0.4)' : 'none',
              transition: 'all var(--trans-fast)'
            }}
          >
            <IconGlobe size={18} />
            <span>Nodos Globales e Intercambios</span>
          </button>
        </div>

        {/* VISTA 1: MAPA REGIONAL DE LORETO (8 PROVINCIAS) */}
        {mapScope === 'loreto' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(320px, 1.25fr) minmax(300px, 0.95fr)',
            gap: '2rem',
            alignItems: 'stretch'
          }}>
            {/* Mapa Ilustrado SVG de Loreto */}
            <div style={{
              background: 'linear-gradient(145deg, #07152F 0%, #0B2145 100%)',
              border: '1.5px solid rgba(53, 215, 242, 0.25)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              boxShadow: 'var(--shadow-card-dark)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--c-cyan)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <IconSparkles size={16} />
                  <span>Haz clic en un punto fluvial para explorar su provincia:</span>
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-light-muted)', background: 'rgba(255, 255, 255, 0.08)', padding: '0.2rem 0.6rem', borderRadius: 20 }}>
                  8 Provincias Activas
                </span>
              </div>

              {/* Contenedor del Mapa Vectorial */}
              <div style={{
                position: 'relative',
                width: '100%',
                height: 440,
                background: 'radial-gradient(ellipse at center, rgba(11, 33, 69, 0.8) 0%, rgba(7, 21, 47, 0.95) 100%)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                overflow: 'hidden'
              }}>
                <svg
                  viewBox="0 0 100 100"
                  style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
                >
                  {/* Contorno simplificado del departamento de Loreto */}
                  <path
                    d="M 15 35 Q 25 20, 50 15 Q 75 12, 85 30 Q 95 48, 88 65 Q 78 80, 55 90 Q 30 85, 20 65 Q 10 50, 15 35 Z"
                    fill="rgba(23, 105, 255, 0.07)"
                    stroke="rgba(53, 215, 242, 0.3)"
                    strokeWidth="0.8"
                    strokeDasharray="2 1.5"
                  />

                  {/* Red Fluvial: Río Marañón */}
                  <path
                    d="M 18 48 Q 30 45, 48 55"
                    fill="none"
                    stroke="#1769FF"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                  />
                  {/* Red Fluvial: Río Ucayali */}
                  <path
                    d="M 44 85 Q 46 72, 48 55"
                    fill="none"
                    stroke="#1769FF"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                  />
                  {/* Red Fluvial: Río Amazonas que nace de la confluencia en Nauta hacia Iquitos y la frontera */}
                  <path
                    d="M 48 55 Q 56 46, 68 48 Q 80 54, 88 62"
                    fill="none"
                    stroke="#35D7F2"
                    strokeWidth="1.8"
                    strokeOpacity="0.9"
                  />
                  {/* Red Fluvial: Río Putumayo en la frontera norte */}
                  <path
                    d="M 45 18 Q 62 20, 80 26"
                    fill="none"
                    stroke="#35D7F2"
                    strokeWidth="1.1"
                    strokeOpacity="0.6"
                  />

                  {/* Etiquetas de Ríos */}
                  <text x="70" y="44" fill="#35D7F2" fontSize="2.8" opacity="0.8" fontStyle="italic">Río Amazonas</text>
                  <text x="22" y="43" fill="#1769FF" fontSize="2.4" opacity="0.8">R. Marañón</text>
                  <text x="49" y="78" fill="#1769FF" fontSize="2.4" opacity="0.8">R. Ucayali</text>
                  <text x="56" y="16" fill="#35D7F2" fontSize="2.4" opacity="0.7">R. Putumayo</text>
                </svg>

                {/* Marcadores Interactivos (Pulsing Pins) para cada Provincia */}
                {PROVINCES_DATA.map((prov) => {
                  const isSelected = prov.id === selectedProvinceId;

                  return (
                    <div
                      key={prov.id}
                      onClick={() => setSelectedProvinceId(prov.id)}
                      style={{
                        position: 'absolute',
                        left: `${prov.coordinates.x}%`,
                        top: `${prov.coordinates.y}%`,
                        transform: 'translate(-50%, -50%)',
                        cursor: 'pointer',
                        zIndex: isSelected ? 10 : 5,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        transition: 'all var(--trans-fast)'
                      }}
                    >
                      {/* Círculo pulsante */}
                      <div style={{
                        width: isSelected ? 24 : 16,
                        height: isSelected ? 24 : 16,
                        borderRadius: '50%',
                        background: isSelected ? 'var(--c-cyan)' : 'var(--c-bright-blue)',
                        border: '2px solid #FFFFFF',
                        boxShadow: isSelected
                          ? '0 0 16px rgba(53, 215, 242, 0.9), 0 0 30px rgba(23, 105, 255, 0.6)'
                          : '0 2px 8px rgba(0, 0, 0, 0.5)',
                        transition: 'all var(--trans-fast)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {isSelected && (
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#07152F' }} />
                        )}
                      </div>

                      {/* Etiqueta del nombre de la provincia */}
                      <span style={{
                        marginTop: 4,
                        padding: '0.15rem 0.45rem',
                        borderRadius: 4,
                        background: isSelected ? 'var(--c-cyan)' : 'rgba(7, 21, 47, 0.85)',
                        color: isSelected ? 'var(--c-dark-blue)' : '#FFFFFF',
                        fontSize: isSelected ? '0.75rem' : '0.68rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.4)',
                        border: isSelected ? 'none' : '1px solid rgba(255, 255, 255, 0.15)'
                      }}>
                        {prov.name}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Leyenda del Mapa */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-light-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--c-cyan)', display: 'inline-block' }} />
                  <span>Provincia Seleccionada</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: 12, height: 3, background: 'var(--c-cyan)', display: 'inline-block' }} />
                  <span>Cuencas y Vías Fluviales</span>
                </div>
              </div>
            </div>

            {/* Panel de Detalles de la Provincia Seleccionada */}
            <div style={{
              background: 'rgba(11, 33, 69, 0.8)',
              border: '1.5px solid rgba(53, 215, 242, 0.3)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              boxShadow: 'var(--shadow-card-dark)',
              display: 'flex',
              flexDirection: 'column',
              backdropFilter: 'blur(16px)'
            }}>
              {/* Cabecera del Panel */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: selectedProvince.accent,
                    letterSpacing: '0.05em'
                  }}>
                    {selectedProvince.badge} • Loreto
                  </span>
                  <h3 style={{ fontSize: '1.75rem', color: '#FFFFFF', marginTop: '0.2rem' }}>
                    Provincia de {selectedProvince.name}
                  </h3>
                  <div style={{ color: 'var(--c-cyan)', fontSize: '0.9rem', fontWeight: 600 }}>
                    Capital: <strong>{selectedProvince.capital}</strong>
                  </div>
                </div>

                <div style={{
                  background: 'rgba(23, 105, 255, 0.2)',
                  border: '1px solid rgba(53, 215, 242, 0.4)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.5rem 0.85rem',
                  textAlign: 'center',
                  flexShrink: 0
                }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', display: 'block' }}>
                    {selectedProvince.activeOpportunitiesCount}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: 'var(--c-cyan)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Convocatorias
                  </span>
                </div>
              </div>

              {/* Descripción */}
              <p style={{ color: 'var(--text-light-muted)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {selectedProvince.description}
              </p>

              {/* Cuenca Fluvial y Enfoque */}
              <div style={{
                background: 'rgba(7, 21, 47, 0.7)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.9rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '1.5rem',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-light-muted)' }}>Vía / Cuenca Fluvial:</span>
                  <span style={{ color: 'var(--c-cyan)', fontWeight: 600 }}>{selectedProvince.river}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-light-muted)' }}>Área Prioritaria:</span>
                  <span style={{ color: '#00C49F', fontWeight: 600 }}>{selectedProvince.keyFocus}</span>
                </div>
              </div>

              {/* Oportunidades Destacadas en esta Provincia */}
              <div style={{ marginBottom: '1.5rem', flexGrow: 1 }}>
                <h4 style={{ fontSize: '0.85rem', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Convocatorias con acceso para jóvenes de {selectedProvince.name}:
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {selectedProvince.highlightOpportunities.map((opp) => (
                    <div
                      key={opp.id}
                      onClick={() => onSelectOpportunity(opp.id)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.75rem 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all var(--trans-fast)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(53, 215, 242, 0.15)';
                        e.currentTarget.style.borderColor = 'var(--c-cyan)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '0.7rem', color: selectedProvince.accent, fontWeight: 700, display: 'block' }}>
                          {opp.tag}
                        </span>
                        <span style={{ fontSize: '0.875rem', color: '#FFFFFF', fontWeight: 600 }}>
                          {opp.title}
                        </span>
                      </div>

                      <div style={{ color: 'var(--c-cyan)', flexShrink: 0 }}>
                        <IconChevronRight size={18} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botón de Acción Directo */}
              <button
                onClick={() => onFilterByProvince(selectedProvince.name)}
                className="btn btn-cyan"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Ver todas las opciones en {selectedProvince.name}</span>
                <IconChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* VISTA 2: MAPA NACIONAL (PERÚ) */}
        {mapScope === 'nacional' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem'
          }}>
            {NATIONAL_REGIONS_DATA.map((region) => (
              <div
                key={region.id}
                style={{
                  background: 'rgba(11, 33, 69, 0.7)',
                  border: '1.5px solid rgba(23, 105, 255, 0.3)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(23, 105, 255, 0.25)',
                    color: 'var(--c-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IconFlag size={22} />
                  </div>
                  <span style={{
                    background: 'rgba(53, 215, 242, 0.15)',
                    color: 'var(--c-cyan)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 20,
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}>
                    {region.opportunitiesCount} Convocatorias
                  </span>
                </div>

                <h3 style={{ color: '#FFFFFF', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                  {region.name}
                </h3>
                <p style={{ color: 'var(--c-cyan)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                  {region.coverage}
                </p>
                <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>
                  {region.focus}
                </p>

                <button
                  onClick={() => onFilterByProvince('Perú')}
                  className="btn btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Ver Oportunidades Nacionales</span>
                  <IconChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* VISTA 3: MAPA INTERNACIONAL (MUNDIAL) */}
        {mapScope === 'internacional' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {GLOBAL_HUBS_DATA.map((hub) => (
              <div
                key={hub.id}
                style={{
                  background: 'rgba(11, 33, 69, 0.7)',
                  border: '1.5px solid rgba(0, 196, 159, 0.35)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(0, 196, 159, 0.2)',
                    color: '#00C49F',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IconGlobe size={24} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#00C49F', fontWeight: 700, textTransform: 'uppercase' }}>
                      Nodo Internacional
                    </span>
                    <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem' }}>
                      {hub.region}
                    </h3>
                  </div>
                </div>

                <div style={{ marginBottom: '1.25rem', flexGrow: 1 }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-light-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '0.5rem' }}>
                    Programas Referenciales:
                  </span>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.875rem', color: '#FFFFFF' }}>
                    {hub.programs.map((prog, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
                        <span style={{ color: '#00C49F' }}>✓</span>
                        <span>{prog}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{
                  background: 'rgba(7, 21, 47, 0.8)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  fontSize: '0.8rem',
                  color: 'var(--c-cyan)',
                  marginBottom: '1.25rem',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  🌟 Cobertura: <strong>{hub.benefits}</strong>
                </div>

                <button
                  onClick={() => onFilterByProvince('Internacional')}
                  className="btn btn-cyan"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Ver Becas Internacionales</span>
                  <IconChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
