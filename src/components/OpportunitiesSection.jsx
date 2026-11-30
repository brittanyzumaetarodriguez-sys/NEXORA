import React, { useState, useMemo } from 'react';
import { OPPORTUNITIES_DATA } from '../data/opportunitiesData';
import { CATEGORIES_DATA } from '../data/categoriesData';
import {
  IconSearch,
  IconCalendar,
  IconMapPin,
  IconHeart,
  IconExternalLink,
  IconSparkles,
  IconAward,
  IconX
} from './Icons';

export const OpportunitiesSection = ({
  selectedCategory,
  onCategoryChange,
  searchTerm: controlledSearchTerm = '',
  onSearchChange,
  selectedScope: controlledScope = 'Todos',
  onScopeChange,
  onOpenDetails,
  favorites,
  onToggleFavorite
}) => {
  const [internalSearchTerm, setInternalSearchTerm] = useState('');
  const [internalScope, setInternalScope] = useState('Todos');
  const [selectedAge, setSelectedAge] = useState('Todas');
  const [selectedModality, setSelectedModality] = useState('Todas');
  const [selectedProgramType, setSelectedProgramType] = useState('Todos');
  const [womenFocusOnly, setWomenFocusOnly] = useState(false);

  const activeSearchTerm = onSearchChange ? controlledSearchTerm : internalSearchTerm;
  const setSearchTerm = onSearchChange || setInternalSearchTerm;

  const activeScope = onScopeChange ? controlledScope : internalScope;
  const setSelectedScope = onScopeChange || setInternalScope;

  // Filtrado reactivo de datos
  const filteredOpportunities = useMemo(() => {
    return OPPORTUNITIES_DATA.filter((item) => {
      // Búsqueda por texto (nombre, descripción, institución, etiquetas, alcance)
      const matchesSearch = activeSearchTerm.trim() === '' ||
        item.title.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        item.institution.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        item.scopeDetail.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(activeSearchTerm.toLowerCase()));

      // Categoría
      const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;

      // Alcance
      const matchesScope = activeScope === 'Todos' || item.scope === activeScope;

      // Edad
      const matchesAge = selectedAge === 'Todas' || item.ageGroup === selectedAge;

      // Modalidad
      const matchesModality = selectedModality === 'Todas' || item.modality === selectedModality;

      // Tipo de programa
      const matchesProgramType = selectedProgramType === 'Todos' || item.programType === selectedProgramType;

      // Enfoque femenino
      const matchesWomen = !womenFocusOnly || item.womenFocus === true;

      return matchesSearch && matchesCategory && matchesScope && matchesAge && matchesModality && matchesProgramType && matchesWomen;
    });
  }, [activeSearchTerm, selectedCategory, activeScope, selectedAge, selectedModality, selectedProgramType, womenFocusOnly]);

  const handleResetFilters = () => {
    setSearchTerm('');
    onCategoryChange('Todas');
    setSelectedScope('Todos');
    setSelectedAge('Todas');
    setSelectedModality('Todas');
    setSelectedProgramType('Todos');
    setWomenFocusOnly(false);
  };

  const hasActiveFilters = activeSearchTerm !== '' ||
    selectedCategory !== 'Todas' ||
    activeScope !== 'Todos' ||
    selectedAge !== 'Todas' ||
    selectedModality !== 'Todas' ||
    selectedProgramType !== 'Todos' ||
    womenFocusOnly;

  return (
    <section id="oportunidades" className="section section-light">
      <div className="container">
        {/* Encabezado de la sección */}
        <div className="section-header">
          <div className="section-badge badge-blue">
            <IconSparkles size={16} />
            <span>Convocatorias Abiertas</span>
          </div>
          <h2 className="section-title">
            Encuentra la Oportunidad que Impulsará tu Futuro
          </h2>
          <p className="section-subtitle">
            Explora becas, talleres, concursos, intercambios y fondos para jóvenes de Loreto. 
            Utiliza el buscador y los filtros para encontrar la opción perfecta para tu edad y perfil.
          </p>
        </div>

        {/* Caja de Búsqueda y Filtros Interactivos */}
        <div style={{
          background: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          boxShadow: 'var(--shadow-md)',
          border: '1.5px solid var(--c-border-light)',
          marginBottom: '2.5rem'
        }}>
          {/* Fila 1: Input de Búsqueda Principal */}
          <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
            <div style={{
              position: 'absolute',
              left: '1.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--c-bright-blue)',
              pointerEvents: 'none'
            }}>
              <IconSearch size={22} />
            </div>

            <input
              type="text"
              value={activeSearchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Escribe el nombre de la beca, tema, institución o palabra clave (ej. Robótica, STEM, Selva, Nauta)..."
              style={{
                width: '100%',
                padding: '1.1rem 3.5rem 1.1rem 3.5rem',
                borderRadius: 'var(--radius-md)',
                border: '2px solid #E2E8F0',
                background: '#F8FAFC',
                color: 'var(--c-dark-blue)',
                fontSize: '1.05rem',
                outline: 'none',
                transition: 'border-color var(--trans-fast)'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--c-bright-blue)'}
              onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
            />

            {activeSearchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                style={{
                  position: 'absolute',
                  right: '1.25rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-secondary)',
                  padding: 4
                }}
                title="Limpiar búsqueda"
              >
                <IconX size={20} />
              </button>
            )}
          </div>

          {/* Fila 2: Cuadrícula de Selectores de Filtro */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            {/* Filtro: Categoría */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-dark-blue)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                Categoría
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: 'var(--c-dark-blue)',
                  fontWeight: 500
                }}
              >
                <option value="Todas">Todas las categorías</option>
                {CATEGORIES_DATA.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Filtro: Alcance */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-dark-blue)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                Alcance Geográfico
              </label>
              <select
                value={activeScope}
                onChange={(e) => setSelectedScope(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: 'var(--c-dark-blue)',
                  fontWeight: 500
                }}
              >
                <option value="Todos">Todos los alcances</option>
                <option value="Loreto">Regional (Loreto)</option>
                <option value="Perú">Nacional (Perú)</option>
                <option value="Internacional">Internacional (Mundial)</option>
              </select>
            </div>

            {/* Filtro: Edad recomendada */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-dark-blue)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                Edad Recomendada
              </label>
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: 'var(--c-dark-blue)',
                  fontWeight: 500
                }}
              >
                <option value="Todas">Cualquier edad</option>
                <option value="12 a 14 años">12 a 14 años (Secundaria temprana)</option>
                <option value="15 a 17 años">15 a 17 años (Secundaria / Vocación)</option>
                <option value="18 años a más">18 años a más (Superior / Jóvenes)</option>
              </select>
            </div>

            {/* Filtro: Modalidad */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-dark-blue)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                Modalidad
              </label>
              <select
                value={selectedModality}
                onChange={(e) => setSelectedModality(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: 'var(--c-dark-blue)',
                  fontWeight: 500
                }}
              >
                <option value="Todas">Todas las modalidades</option>
                <option value="Presencial">Presencial</option>
                <option value="Virtual">100% Virtual</option>
                <option value="Híbrida">Híbrida</option>
              </select>
            </div>

            {/* Filtro: Tipo de Programa */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-dark-blue)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                Tipo de Programa
              </label>
              <select
                value={selectedProgramType}
                onChange={(e) => setSelectedProgramType(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #CBD5E1',
                  background: '#FFFFFF',
                  color: 'var(--c-dark-blue)',
                  fontWeight: 500
                }}
              >
                <option value="Todos">Todos los tipos</option>
                <option value="Beca completa / parcial">Beca completa / parcial</option>
                <option value="Taller / Bootcamp">Taller / Bootcamp</option>
                <option value="Concurso / Hackathon">Concurso / Hackathon</option>
                <option value="Incubadora / Fondo Semilla">Incubadora / Fondo Semilla</option>
                <option value="Pasantía / Intercambio">Pasantía / Intercambio</option>
                <option value="Voluntariado / Liderazgo">Voluntariado / Liderazgo</option>
              </select>
            </div>
          </div>

          {/* Fila 3: Botón de visibilidad mujeres y reset */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid #E2E8F0'
          }}>
            {/* Toggle de Enfoque Femenino */}
            <button
              onClick={() => setWomenFocusOnly(!womenFocusOnly)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                background: womenFocusOnly ? 'rgba(157, 78, 221, 0.15)' : '#F1F5F9',
                border: womenFocusOnly ? '1.5px solid #9D4EDD' : '1px solid #CBD5E1',
                color: womenFocusOnly ? '#7B2CBF' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.875rem',
                transition: 'all var(--trans-fast)'
              }}
            >
              <IconAward size={18} />
              <span>Convocatorias con Enfoque Mujeres en STEM & Liderazgo</span>
              {womenFocusOnly && <span style={{ color: '#7B2CBF', fontWeight: 800 }}>✓</span>}
            </button>

            {/* Contador y Reset */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Mostrando <strong>{filteredOpportunities.length}</strong> de {OPPORTUNITIES_DATA.length} convocatorias
              </span>

              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  style={{
                    color: 'var(--c-bright-blue)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    textDecoration: 'underline'
                  }}
                >
                  Restablecer filtros
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mensaje Informativo / Disclaimer sobre convocatorias demostrativas */}
        <div style={{
          background: 'rgba(23, 105, 255, 0.08)',
          border: '1px solid rgba(23, 105, 255, 0.25)',
          borderRadius: 'var(--radius-md)',
          padding: '0.9rem 1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.875rem',
          color: 'var(--c-navy)'
        }}>
          <span style={{ fontWeight: 700, color: 'var(--c-bright-blue)' }}>ℹ Aviso Demostrativo:</span>
          <span>
            Las convocatorias presentadas a continuación son ejemplos estructurados con propósitos educativos y de orientación vocacional en la plataforma de prototipo NEXORA.
          </span>
        </div>

        {/* Grilla de Oportunidades */}
        {filteredOpportunities.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.75rem'
          }}>
            {filteredOpportunities.map((opp) => {
              const isFav = favorites.includes(opp.id);

              return (
                <div
                  key={opp.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 'var(--radius-lg)',
                    border: '1.5px solid var(--c-border-light)',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    transition: 'all var(--trans-base)',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    e.currentTarget.style.borderColor = 'rgba(23, 105, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'var(--c-border-light)';
                  }}
                >
                  {/* Barra de Etiquetas Superiores */}
                  <div style={{
                    padding: '1.25rem 1.5rem 0.5rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem'
                  }}>
                    <span style={{
                      background: 'rgba(23, 105, 255, 0.1)',
                      color: 'var(--c-bright-blue)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase'
                    }}>
                      {opp.category}
                    </span>

                    {/* Botón Favorito */}
                    <button
                      onClick={() => onToggleFavorite(opp.id)}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: isFav ? 'rgba(23, 105, 255, 0.15)' : '#F1F5F9',
                        color: isFav ? 'var(--c-bright-blue)' : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all var(--trans-fast)'
                      }}
                      title={isFav ? "Quitar de guardados" : "Guardar en favoritos"}
                    >
                      <IconHeart size={18} fill={isFav} />
                    </button>
                  </div>

                  {/* Cuerpo Principal de la Tarjeta */}
                  <div style={{ padding: '0.5rem 1.5rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    {/* Título */}
                    <h3 style={{
                      fontSize: '1.2rem',
                      lineHeight: 1.35,
                      color: 'var(--c-dark-blue)',
                      marginBottom: '0.5rem',
                      fontWeight: 700
                    }}>
                      {opp.title}
                    </h3>

                    {/* Institución organizadora */}
                    <p style={{
                      fontSize: '0.825rem',
                      color: 'var(--text-secondary)',
                      fontWeight: 600,
                      marginBottom: '0.9rem'
                    }}>
                      🏛️ {opp.institution}
                    </p>

                    {/* Descripción breve */}
                    <p style={{
                      fontSize: '0.925rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                      marginBottom: '1.25rem',
                      flexGrow: 1
                    }}>
                      {opp.description}
                    </p>

                    {/* Metadatos en formato píldora */}
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginBottom: '1.25rem'
                    }}>
                      {/* Alcance */}
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.78rem',
                        background: '#F1F5F9',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--c-navy)',
                        fontWeight: 600
                      }}>
                        <IconMapPin size={14} />
                        {opp.scopeDetail}
                      </span>

                      {/* Modalidad */}
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.78rem',
                        background: '#F1F5F9',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--c-navy)',
                        fontWeight: 600
                      }}>
                        🖥️ {opp.modality}
                      </span>

                      {/* Edad */}
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.78rem',
                        background: '#F1F5F9',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--c-navy)',
                        fontWeight: 600
                      }}>
                        👥 {opp.ageGroup}
                      </span>

                      {/* Badge Mujeres STEM si aplica */}
                      {opp.womenFocus && (
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.78rem',
                          background: 'rgba(157, 78, 221, 0.12)',
                          color: '#7B2CBF',
                          padding: '0.25rem 0.65rem',
                          borderRadius: 'var(--radius-sm)',
                          fontWeight: 700
                        }}>
                          <IconAward size={14} />
                          Enfoque Mujeres
                        </span>
                      )}
                    </div>

                    {/* Resumen de Requisito clave */}
                    <div style={{
                      background: '#F8FAFC',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.75rem',
                      marginBottom: '1.25rem',
                      borderLeft: '3px solid var(--c-bright-blue)'
                    }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--c-dark-blue)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                        Requisito Clave:
                      </div>
                      <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                        ✓ {opp.requirements[0]}
                      </div>
                    </div>

                    {/* Fecha Límite */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.825rem',
                      color: '#E65100',
                      fontWeight: 600,
                      marginBottom: '1.25rem'
                    }}>
                      <IconCalendar size={16} />
                      <span>Postulaciones hasta: <strong>{opp.deadline}</strong></span>
                    </div>

                    {/* Botones de Acción */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.75rem' }}>
                      <button
                        onClick={() => onOpenDetails(opp)}
                        className="btn btn-primary"
                        style={{ padding: '0.7rem 1rem', fontSize: '0.875rem', justifyContent: 'center' }}
                      >
                        Ver Detalles Completos
                      </button>

                      <a
                        href={opp.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-dark"
                        style={{ padding: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Enlace oficial demostrativo"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenDetails(opp);
                        }}
                      >
                        <IconExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Estado Vacío cuando ningún resultado coincide */
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            padding: '4rem 2rem',
            textAlign: 'center',
            border: '2px dashed #CBD5E1',
            maxWidth: 600,
            margin: '0 auto'
          }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: '#F1F5F9',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}>
              <IconSearch size={32} />
            </div>

            <h3 style={{ fontSize: '1.35rem', color: 'var(--c-dark-blue)', marginBottom: '0.75rem' }}>
              No se encontraron oportunidades con los filtros seleccionados
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Prueba cambiando la palabra de búsqueda, seleccionando otra categoría o limpiando los filtros para ver todas las convocatorias.
            </p>

            <button
              onClick={handleResetFilters}
              className="btn btn-primary"
            >
              Restablecer todos los filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
