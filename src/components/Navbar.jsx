import React, { useState, useEffect } from 'react';
import { IconSparkles, IconHeart, IconMenu, IconX, IconMapPin, IconSearch } from './Icons';

export const Navbar = ({ favoritesCount, onOpenFavorites, onQuickSearchClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    const handleResize = () => {
      if (window.innerWidth > 1120) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -75;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo & Marca */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
            className="brand-logo"
          >
            <div className="brand-logo-icon">
              <IconSparkles size={20} className="text-white" />
              <span className="brand-logo-dot" />
            </div>

            <span>
              NEXORA<span className="brand-accent">.</span>
            </span>
            <span className="brand-badge">Loreto</span>
          </a>

          {/* Navegación Desktop */}
          <nav className="nav-desktop" aria-label="Navegación principal">
            <ul className="nav-links">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
                  className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`}
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#oportunidades"
                  onClick={(e) => { e.preventDefault(); handleNavClick('oportunidades'); }}
                  className={`nav-link ${activeSection === 'oportunidades' ? 'active' : ''}`}
                >
                  Oportunidades
                </a>
              </li>
              <li>
                <a
                  href="#mapa"
                  onClick={(e) => { e.preventDefault(); handleNavClick('mapa'); }}
                  className={`nav-link ${activeSection === 'mapa' ? 'active' : ''}`}
                >
                  <IconMapPin size={14} className="text-cyan" />
                  <span>Mapa</span>
                </a>
              </li>
              <li>
                <a
                  href="#categorias"
                  onClick={(e) => { e.preventDefault(); handleNavClick('categorias'); }}
                  className={`nav-link ${activeSection === 'categorias' ? 'active' : ''}`}
                >
                  Categorías
                </a>
              </li>
              <li>
                <a
                  href="#loreto"
                  onClick={(e) => { e.preventDefault(); handleNavClick('loreto'); }}
                  className={`nav-link ${activeSection === 'loreto' ? 'active' : ''}`}
                >
                  Talento
                </a>
              </li>
              <li>
                <a
                  href="#historias"
                  onClick={(e) => { e.preventDefault(); handleNavClick('historias'); }}
                  className={`nav-link ${activeSection === 'historias' ? 'active' : ''}`}
                >
                  Historias
                </a>
              </li>
              <li>
                <a
                  href="#edades"
                  onClick={(e) => { e.preventDefault(); handleNavClick('edades'); }}
                  className={`nav-link ${activeSection === 'edades' ? 'active' : ''}`}
                >
                  Edades
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  onClick={(e) => { e.preventDefault(); handleNavClick('nosotros'); }}
                  className={`nav-link ${activeSection === 'nosotros' ? 'active' : ''}`}
                >
                  Nosotros
                </a>
              </li>
            </ul>
          </nav>

          {/* Acciones del Navbar */}
          <div className="nav-actions">
            <button
              onClick={onQuickSearchClick}
              className="nav-search-btn"
              title="Buscar convocatorias"
              aria-label="Buscar convocatorias"
            >
              <IconSearch size={17} />
            </button>

            <button
              onClick={onOpenFavorites}
              className="nav-fav-btn"
              title="Ver oportunidades guardadas"
              aria-label="Ver oportunidades guardadas"
            >
              <IconHeart size={15} fill={favoritesCount > 0} className={favoritesCount > 0 ? "text-cyan" : ""} />
              <span className="nav-fav-label">Guardados</span>
              {favoritesCount > 0 && (
                <span className="fav-counter">{favoritesCount}</span>
              )}
            </button>

            <button
              onClick={() => handleNavClick('oportunidades')}
              className="btn btn-cyan nav-cta-btn"
            >
              Explorar Becas
            </button>

            <button
              className="hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <IconX size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop del Menú Móvil */}
      <div
        className={`mobile-menu-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Menú Móvil Lateral */}
      <aside className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} aria-label="Menú móvil">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <div className="brand-logo" style={{ fontSize: '1.35rem' }}>
            NEXORA<span className="brand-accent">.</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: '#fff', padding: 8 }}
            aria-label="Cerrar menú"
          >
            <IconX size={22} />
          </button>
        </div>

        <div style={{
          background: 'rgba(53, 215, 242, 0.1)',
          border: '1px solid rgba(53, 215, 242, 0.25)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.65rem 0.9rem',
          fontSize: '0.8rem',
          color: 'var(--c-cyan)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00C49F', flexShrink: 0 }} />
          <span>8 Provincias de Loreto Conectadas</span>
        </div>

        <ul className="mobile-nav-links">
          <li>
            <a href="#hero" onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}>
              🏠 Inicio
            </a>
          </li>
          <li>
            <a href="#oportunidades" onClick={(e) => { e.preventDefault(); handleNavClick('oportunidades'); }}>
              🎯 Oportunidades
            </a>
          </li>
          <li>
            <a href="#mapa" onClick={(e) => { e.preventDefault(); handleNavClick('mapa'); }} style={{ color: 'var(--c-cyan)' }}>
              🗺️ Mapa de Loreto (8 Provincias)
            </a>
          </li>
          <li>
            <a href="#categorias" onClick={(e) => { e.preventDefault(); handleNavClick('categorias'); }}>
              📚 6 Categorías
            </a>
          </li>
          <li>
            <a href="#loreto" onClick={(e) => { e.preventDefault(); handleNavClick('loreto'); }}>
              🌿 Loreto Talento
            </a>
          </li>
          <li>
            <a href="#historias" onClick={(e) => { e.preventDefault(); handleNavClick('historias'); }}>
              ✨ Historias de Éxito
            </a>
          </li>
          <li>
            <a href="#edades" onClick={(e) => { e.preventDefault(); handleNavClick('edades'); }}>
              👥 Según tu Edad
            </a>
          </li>
          <li>
            <a href="#nosotros" onClick={(e) => { e.preventDefault(); handleNavClick('nosotros'); }}>
              💡 Sobre Nosotros
            </a>
          </li>
        </ul>

        <div style={{ marginTop: 'auto', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenFavorites(); }}
            className="btn btn-outline"
            style={{ width: '100%', marginBottom: '0.75rem', justifyContent: 'center' }}
          >
            <IconHeart size={18} fill={favoritesCount > 0} />
            <span>Mis Guardados ({favoritesCount})</span>
          </button>
          <button
            onClick={() => handleNavClick('oportunidades')}
            className="btn btn-cyan"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Explorar Convocatorias
          </button>
        </div>
      </aside>
    </>
  );
};
