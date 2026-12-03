import React, { useState } from 'react';
import { PROVINCES_DATA, NATIONAL_REGIONS_DATA, GLOBAL_HUBS_DATA } from '../data/provincesData';
import {
  IconMapPin,
  IconGlobe,
  IconSparkles,
  IconChevronRight,
  IconAward
} from './Icons';

export const OpportunitiesMapSection = ({ onSelectOpportunity, onFilterByScope }) => {
  const [mapScope, setMapScope] = useState('loreto'); // 'loreto' | 'nacional' | 'internacional'
  const [selectedProvinceId, setSelectedProvinceId] = useState('maynas');

  const selectedProvince = PROVINCES_DATA.find((p) => p.id === selectedProvinceId) || PROVINCES_DATA[0];

  return (
    <section id="mapa" className="section section-mint">
      <div className="container">
        {/* Encabezado */}
        <div className="section-header">
          <div className="section-badge badge-emerald">
            <IconMapPin size={15} />
            <span>Mapa Interactivo NEXORA</span>
          </div>
          <h2 className="section-title">
            Explora oportunidades desde tu territorio
          </h2>
          <p className="section-subtitle">
            Haz clic en cualquiera de las 8 provincias de Loreto, explora las macro-regiones del Perú o descubre conexiones globales.
          </p>
        </div>

        {/* Pestañas de Ámbito */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '2.25rem',
          flexWrap: 'wrap'
        }}>
          {[
            { id: 'loreto', label: '8 Provincias de Loreto', icon: <IconMapPin size={16} /> },
            { id: 'nacional', label: 'Perú Nacional', icon: <IconAward size={16} /> },
            { id: 'internacional', label: 'Nodos Globales', icon: <IconGlobe size={16} /> }
          ].map((tab) => {
            const active = mapScope === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMapScope(tab.id)}
                className={`btn ${active ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem' }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* VISTA 1: MAPA INTERACTIVO DE LORETO (8 PROVINCIAS) */}
        {mapScope === 'loreto' && (
          <div className="map-grid">
            {/* Lienzo del Mapa Vectorial Esmeralda */}
            <div style={{
              background: 'linear-gradient(145deg, #064E3B 0%, #046C4E 65%, #065F46 100%)',
              borderRadius: 'var(--radius-xl)',
              padding: '1.5rem',
              boxShadow: 'var(--shadow-lg)',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--c-gold-soft)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <IconSparkles size={15} />
                  <span>Toca una provincia en el mapa fluvial:</span>
                </span>
                <span style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  background: 'rgba(255, 255, 255, 0.14)',
                  padding: '0.22rem 0.7rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  8 Provincias Conectadas
                </span>
              </div>

              <div style={{
                position: 'relative',
                width: '100%',
                height: 410,
                background: 'radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.22) 0%, rgba(4, 47, 36, 0.65) 100%)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                overflow: 'hidden'
              }}>
                <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
                  {/* Silueta territorial de Loreto */}
                  <path
                    d="M 15 35 Q 25 20, 50 15 Q 75 12, 85 30 Q 95 48, 88 65 Q 78 80, 55 90 Q 30 85, 20 65 Q 10 50, 15 35 Z"
                    fill="rgba(167, 243, 208, 0.08)"
                    stroke="rgba(245, 183, 49, 0.45)"
                    strokeWidth="0.8"
                    strokeDasharray="2 1.5"
                  />
                  {/* Red fluvial */}
                  <path d="M 18 48 Q 30 45, 48 55" fill="none" stroke="#6EE7B7" strokeWidth="1.2" strokeOpacity="0.75" />
                  <path d="M 44 85 Q 46 72, 48 55" fill="none" stroke="#6EE7B7" strokeWidth="1.2" strokeOpacity="0.75" />
                  <path d="M 48 55 Q 56 46, 68 48 Q 80 54, 88 62" fill="none" stroke="#F5B731" strokeWidth="1.6" strokeOpacity="0.9" />
                  <path d="M 45 18 Q 62 20, 80 26" fill="none" stroke="#A7F3D0" strokeWidth="1.1" strokeOpacity="0.7" />

                  <text x="68" y="43" fill="#FEF3C7" fontSize="2.8" fontStyle="italic" fontWeight="600">Río Amazonas</text>
                  <text x="22" y="42" fill="#A7F3D0" fontSize="2.4">R. Marañón</text>
                  <text x="49" y="78" fill="#A7F3D0" fontSize="2.4">R. Ucayali</text>
                  <text x="56" y="15" fill="#A7F3D0" fontSize="2.4">R. Putumayo</text>
                </svg>

                {/* Pines Interactivos */}
                {PROVINCES_DATA.map((prov) => {
                  const isSelected = prov.id === selectedProvinceId;
                  return (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setSelectedProvinceId(prov.id)}
                      className={`map-pin-btn ${isSelected ? 'selected' : ''}`}
                      style={{
                        left: `${prov.coordinates.x}%`,
                        top: `${prov.coordinates.y}%`
                      }}
                      aria-label={`Seleccionar provincia ${prov.name}`}
                    >
                      <span className="map-pin-dot" />
                      <span className="map-pin-label">{prov.name}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.85rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--c-gold)', display: 'inline-block' }} />
                  Provincia seleccionada
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: 14, height: 3, background: 'var(--c-gold)', display: 'inline-block' }} />
                  Cuencas fluviales de Loreto
                </span>
              </div>
            </div>

            {/* Panel de Detalles de la Provincia */}
            <div style={{
              background: 'var(--c-white)',
              borderRadius: 'var(--radius-xl)',
              padding: '1.85rem',
              border: '1.5px solid var(--c-border)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                <div>
                  <span className="section-badge badge-gold" style={{ marginBottom: '0.4rem' }}>
                    {selectedProvince.badge} • Loreto
                  </span>
                  <h3 style={{ fontSize: '1.55rem' }}>Provincia de {selectedProvince.name}</h3>
                  <div style={{ fontSize: '0.88rem', color: 'var(--c-emerald)', fontWeight: 700 }}>
                    Capital: {selectedProvince.capital}
                  </div>
                </div>

                <div style={{
                  background: 'var(--c-emerald-soft)',
                  border: '1px solid rgba(4, 120, 87, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.45rem 0.85rem',
                  textAlign: 'center',
                  flexShrink: 0
                }}>
                  <strong style={{ fontSize: '1.25rem', color: 'var(--c-emerald-dark)', display: 'block', lineHeight: 1.1 }}>
                    {selectedProvince.activeOpportunitiesCount}
                  </strong>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--c-emerald)' }}>
                    OPORTUNIDADES
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {selectedProvince.description}
              </p>

              <div style={{
                background: 'var(--c-cream)',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem 1rem',
                border: '1px solid var(--c-border)',
                fontSize: '0.84rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Cuenca fluvial:</span>
                  <strong style={{ color: 'var(--c-emerald-dark)', textAlign: 'right' }}>{selectedProvince.river}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Enfoque clave:</span>
                  <strong style={{ color: 'var(--c-emerald)', textAlign: 'right' }}>{selectedProvince.keyFocus}</strong>
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                  Convocatorias destacadas en esta provincia
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {selectedProvince.highlightOpportunities.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSelectOpportunity(item.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.7rem 0.9rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--c-cream)',
                        border: '1px solid var(--c-border)',
                        textAlign: 'left',
                        transition: 'all var(--trans-fast)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--c-emerald)';
                        e.currentTarget.style.background = 'var(--c-emerald-soft)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--c-border)';
                        e.currentTarget.style.background = 'var(--c-cream)';
                      }}
                    >
                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--c-emerald-dark)' }}>
                        {item.title}
                      </span>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        background: 'var(--p-mint-bg)',
                        color: 'var(--p-mint-text)',
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-full)',
                        whiteSpace: 'nowrap'
                      }}>
                        {item.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onFilterByScope('Loreto')}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <span>Ver oportunidades en Loreto</span>
                <IconChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* VISTA 2: MACRO-REGIONES DE PERÚ */}
        {mapScope === 'nacional' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.35rem'
          }}>
            {NATIONAL_REGIONS_DATA.map((reg) => (
              <div
                key={reg.id}
                style={{
                  background: 'var(--c-white)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.65rem',
                  border: '1.5px solid var(--c-border)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="section-badge badge-emerald" style={{ marginBottom: 0 }}>Perú</span>
                  <strong style={{ color: 'var(--c-emerald-dark)', fontSize: '0.9rem' }}>
                    {reg.opportunitiesCount} opciones
                  </strong>
                </div>
                <h3 style={{ fontSize: '1.15rem' }}>{reg.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Cobertura: {reg.coverage}
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>
                  {reg.focus}
                </p>
                <button
                  onClick={() => onFilterByScope('Perú')}
                  className="btn btn-outline"
                  style={{ width: '100%', padding: '0.52rem 1rem', fontSize: '0.84rem' }}
                >
                  <span>Explorar alcance Perú</span>
                  <IconChevronRight size={15} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* VISTA 3: NODOS GLOBALES */}
        {mapScope === 'internacional' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.35rem'
          }}>
            {GLOBAL_HUBS_DATA.map((hub) => (
              <div
                key={hub.id}
                style={{
                  background: 'var(--c-white)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.65rem',
                  border: '1.5px solid var(--c-border)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem'
                }}
              >
                <span className="section-badge badge-gold" style={{ alignSelf: 'flex-start', marginBottom: 0 }}>
                  <IconGlobe size={13} /> Internacional
                </span>
                <h3 style={{ fontSize: '1.18rem' }}>{hub.region}</h3>
                <ul style={{ paddingLeft: '1.15rem', fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1 }}>
                  {hub.programs.map((prog, idx) => (
                    <li key={idx}>{prog}</li>
                  ))}
                </ul>
                <div style={{
                  background: 'var(--c-emerald-soft)',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem',
                  color: 'var(--c-emerald-dark)',
                  fontWeight: 600
                }}>
                  {hub.benefits}
                </div>
                <button
                  onClick={() => onFilterByScope('Internacional')}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.55rem 1rem', fontSize: '0.85rem' }}
                >
                  <span>Ver oportunidades globales</span>
                  <IconChevronRight size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
