import React, { useState, useMemo } from 'react';
import {
  IconSearch,
  IconCalendar,
  IconMapPin,
  IconHeart,
  IconChevronRight,
  IconSparkles,
  IconUsers,
  IconMonitor,
  IconInfo,
  IconRefresh
} from './Icons';
import { OpportunityIllustration } from './Illustrations';

export const OpportunitiesSection = ({
  opportunities,
  categories,
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  selectedLocation = 'Todas',
  onLocationChange,
  selectedAge = 'Todas',
  onAgeChange,
  onOpenDetails,
  favorites,
  onToggleFavorite
}) => {
  const [internalAge, setInternalAge] = useState('Todas');
  const [internalLocation, setInternalLocation] = useState('Todas');
  const [selectedProgramType, setSelectedProgramType] = useState('Todos');
  const [selectedModality, setSelectedModality] = useState('Todas');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const activeAge = onAgeChange ? selectedAge : internalAge;
  const setAge = onAgeChange || setInternalAge;
  const activeLocation = onLocationChange ? selectedLocation : internalLocation;
  const setLocation = onLocationChange || setInternalLocation;

  const categoryStyleMap = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      map[cat.name] = cat;
    });
    return map;
  }, [categories]);

  const ageOptions = useMemo(() => {
    const unique = Array.from(new Set(opportunities.map((o) => o.ageGroup).filter(Boolean)));
    return ['Todas', ...unique];
  }, [opportunities]);

  const locationOptions = useMemo(() => {
    const unique = Array.from(new Set(opportunities.map((o) => o.location).filter(Boolean)));
    return ['Todas', ...unique];
  }, [opportunities]);

  const programTypeOptions = useMemo(() => {
    const unique = Array.from(new Set(opportunities.map((o) => o.programType).filter(Boolean)));
    return ['Todos', ...unique];
  }, [opportunities]);

  const filteredOpportunities = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return opportunities.filter((item) => {
      const matchesSearch =
        q === '' ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        (item.programType && item.programType.toLowerCase().includes(q));

      const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
      const matchesAge = activeAge === 'Todas' || item.ageGroup === activeAge;
      const matchesLocation = activeLocation === 'Todas' || item.location === activeLocation;
      const matchesProgramType = selectedProgramType === 'Todos' || item.programType === selectedProgramType;
      const matchesModality = selectedModality === 'Todas' || item.modality === selectedModality;
      const matchesFeatured = !featuredOnly || item.featured === true;

      return matchesSearch && matchesCategory && matchesAge && matchesLocation && matchesProgramType && matchesModality && matchesFeatured;
    });
  }, [opportunities, searchTerm, selectedCategory, activeAge, activeLocation, selectedProgramType, selectedModality, featuredOnly]);

  const hasActiveFilters =
    searchTerm !== '' ||
    selectedCategory !== 'Todas' ||
    activeAge !== 'Todas' ||
    activeLocation !== 'Todas' ||
    selectedProgramType !== 'Todos' ||
    selectedModality !== 'Todas' ||
    featuredOnly;

  const handleClearFilters = () => {
    onSearchChange('');
    onCategoryChange('Todas');
    setAge('Todas');
    setLocation('Todas');
    setSelectedProgramType('Todos');
    setSelectedModality('Todas');
    setFeaturedOnly(false);
  };

  return (
    <section id="oportunidades" className="section section-cream">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <div className="section-badge badge-emerald">
            <IconSparkles size={15} />
            <span>Explora Oportunidades</span>
          </div>
          <h2 className="section-title">
            Oportunidades pensadas para tu futuro
          </h2>
          <p className="section-subtitle">
            Filtra por categoría, edad, ubicación o modalidad y guarda tus favoritas.
          </p>

          {/* Aviso de fuentes oficiales + ejemplos demo */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '1rem',
            padding: '0.45rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'var(--c-emerald-soft)',
            border: '1px solid rgba(4, 120, 87, 0.25)',
            color: 'var(--c-emerald-dark)',
            fontSize: '0.8rem',
            fontWeight: 600
          }}>
            <IconInfo size={15} className="text-emerald" />
            <span>Incluye convocatorias oficiales del Perú (PRONABEC, CONCYTEC, ProInnóvate, Embajada EE.UU.) y ejemplos demo</span>
          </div>
        </div>

        {/* Buscador y Filtros sin recargar página */}
        <div className="filters-bar">
          <div className="filters-grid">
            <div className="filter-input-wrap">
              <span className="filter-input-icon">
                <IconSearch size={16} />
              </span>
              <input
                type="text"
                className="filter-input"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar por nombre o palabra clave..."
                aria-label="Buscar oportunidades por nombre o palabra clave"
              />
            </div>

            <select
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filtrar por categoría"
            >
              <option value="Todas">Categoría: Todas</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>

            <select
              className="filter-select"
              value={activeAge}
              onChange={(e) => setAge(e.target.value)}
              aria-label="Filtrar por edad"
            >
              {ageOptions.map((age) => (
                <option key={age} value={age}>
                  {age === 'Todas' ? 'Edad: Todas' : age}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={selectedProgramType}
              onChange={(e) => setSelectedProgramType(e.target.value)}
              aria-label="Filtrar por tipo de programa o beca"
            >
              {programTypeOptions.map((pt) => (
                <option key={pt} value={pt}>
                  {pt === 'Todos' ? 'Tipo de programa: Todos' : pt}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={activeLocation}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Filtrar por país o ubicación"
            >
              {locationOptions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'Todas' ? 'País / Ubicación: Todos' : loc}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={selectedModality}
              onChange={(e) => setSelectedModality(e.target.value)}
              aria-label="Filtrar por modalidad"
            >
              <option value="Todas">Modalidad: Todas</option>
              <option value="Presencial">Presencial</option>
              <option value="Virtual">Virtual</option>
              <option value="Híbrida">Híbrida</option>
            </select>

            <button
              type="button"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters}
              className="btn btn-outline"
              style={{
                padding: '0.58rem 1rem',
                fontSize: '0.84rem',
                opacity: hasActiveFilters ? 1 : 0.55,
                cursor: hasActiveFilters ? 'pointer' : 'default'
              }}
            >
              <IconRefresh size={15} />
              <span>Limpiar</span>
            </button>
          </div>

          {/* Chips rápidos interactivos */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.9rem', paddingTop: '0.85rem', borderTop: '1px solid var(--c-border)', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '0.25rem' }}>
              Accesos rápidos:
            </span>
            <button
              type="button"
              onClick={() => setFeaturedOnly((v) => !v)}
              className={`btn ${featuredOnly ? 'btn-gold' : 'btn-outline'}`}
              style={{ padding: '0.32rem 0.8rem', fontSize: '0.78rem' }}
            >
              ⭐ Destacadas
            </button>
            {['Loreto', 'Perú', 'Internacional'].map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocation(activeLocation === loc ? 'Todas' : loc)}
                className={`btn ${activeLocation === loc ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '0.32rem 0.8rem', fontSize: '0.78rem' }}
              >
                {loc}
              </button>
            ))}
            <span style={{ marginLeft: 'auto', fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-emerald)' }}>
              {filteredOpportunities.length} {filteredOpportunities.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>
        </div>

        {/* Grilla de tarjetas */}
        {filteredOpportunities.length === 0 ? (
          <div style={{
            background: 'var(--c-white)',
            border: '1px dashed var(--c-border-strong)',
            borderRadius: 'var(--radius-lg)',
            padding: '3rem 1.5rem',
            textAlign: 'center'
          }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No encontramos oportunidades con esos filtros</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Prueba limpiando los filtros o usando otra palabra clave.
            </p>
            <button onClick={handleClearFilters} className="btn btn-primary">
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="opp-cards-grid">
            {filteredOpportunities.map((opp) => {
              const catStyle = categoryStyleMap[opp.category] || {
                bgColor: 'var(--p-mint-bg)',
                blobColor: 'var(--p-mint-blob)',
                textColor: 'var(--p-mint-text)'
              };
              const isFav = favorites.includes(opp.id);

              return (
                <article key={opp.id} className="opp-card">
                  {/* Lado izquierdo: información esencial */}
                  <div className="opp-card-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                      <span
                        className="opp-cat-pill"
                        style={{ background: catStyle.bgColor, color: catStyle.textColor }}
                      >
                        {opp.category}
                      </span>
                      <span style={{
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        background: opp.isDemo ? 'var(--c-gold-soft)' : 'var(--c-emerald-soft)',
                        color: opp.isDemo ? 'var(--c-gold-dark)' : 'var(--c-emerald-dark)'
                      }}>
                        {opp.isDemo ? 'Demo' : 'Oficial'}
                      </span>
                    </div>

                    <h3 className="opp-card-title">{opp.title}</h3>
                    <p className="opp-card-desc">{opp.shortDescription}</p>

                    <div className="opp-card-meta">
                      <div className="opp-meta-item" title="Edad requerida">
                        <IconUsers size={13} className="text-emerald" />
                        <span>{opp.ageGroup}</span>
                      </div>
                      <div className="opp-meta-item" title="Ubicación">
                        <IconMapPin size={13} className="text-emerald" />
                        <span>{opp.location}</span>
                      </div>
                      <div className="opp-meta-item" title="Modalidad">
                        <IconMonitor size={13} className="text-emerald" />
                        <span>{opp.modality}</span>
                      </div>
                      <div className="opp-meta-item" title="Fecha límite">
                        <IconCalendar size={13} className="text-emerald" />
                        <span>{opp.deadline}</span>
                      </div>
                    </div>

                    <div className="opp-card-actions">
                      <button
                        onClick={() => onOpenDetails(opp)}
                        className="opp-ver-mas-btn"
                      >
                        <span>Ver más</span>
                        <IconChevronRight size={14} />
                      </button>

                      <button
                        onClick={() => onToggleFavorite(opp.id)}
                        className={`opp-fav-btn ${isFav ? 'active' : ''}`}
                        aria-label={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                        title={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                      >
                        <IconHeart size={16} fill={isFav} />
                      </button>
                    </div>
                  </div>

                  {/* Lado derecho: forma orgánica pastel + imagen/ilustración */}
                  <div className="opp-card-visual">
                    <div
                      className="opp-card-blob"
                      style={{ background: catStyle.blobColor }}
                    />
                    <div className="opp-card-img-wrap">
                      <OpportunityIllustration
                        type={opp.illustrationKey}
                        title={opp.title}
                        imageUrl={opp.imageUrl}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
