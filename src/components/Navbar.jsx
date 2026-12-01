import React, { useState, useEffect } from 'react';
import {
  IconHeart,
  IconMenu,
  IconX,
  IconSearch,
  IconUser,
  IconInstagram,
  IconFacebook,
  IconYoutube
} from './Icons';

export const Navbar = ({ favoritesCount, onOpenFavorites, onQuickSearchClick, onOpenAdmin, isAdminAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    const handleResize = () => {
      if (window.innerWidth > 1120) setMobileMenuOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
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
      const yOffset = -76;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'hero', label: 'Inicio' },
    { id: 'oportunidades', label: 'Oportunidades' },
    { id: 'mapa', label: 'Mapa' },
    { id: 'edades', label: 'Edades' },
    { id: 'categorias', label: 'Categorías' },
    { id: 'historias', label: 'Historias' },
    { id: 'nosotros', label: 'Nosotros' }
  ];

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logotipo NEXORA */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
            className="brand-logo"
          >
            <img
              src="/images/nexora-icon.jpg"
              alt="Logo NEXORA"
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                objectFit: 'cover',
                boxShadow: '0 4px 14px rgba(6, 78, 59, 0.22)',
                flexShrink: 0
              }}
            />
            <div className="brand-text-group">
              <span className="brand-title">NEXORA</span>
              <span className="brand-tagline">Tu origen no limita tu futuro</span>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav className="nav-desktop" aria-label="Menú principal">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Acciones del Navbar y Redes Sociales (estilo Eurodesk) */}
          <div className="nav-actions">
            <div className="nav-socials" aria-label="Redes sociales de NEXORA">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-social-link" aria-label="Instagram de NEXORA" title="Instagram">
                <IconInstagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="nav-social-link" aria-label="Facebook de NEXORA" title="Facebook">
                <IconFacebook size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="nav-social-link" aria-label="YouTube de NEXORA" title="YouTube">
                <IconYoutube size={16} />
              </a>
            </div>

            <button
              onClick={onQuickSearchClick}
              className="nav-icon-btn"
              title="Buscar oportunidades"
              aria-label="Buscar oportunidades"
            >
              <IconSearch size={18} />
            </button>

            <button
              onClick={onOpenFavorites}
              className="nav-fav-btn"
              title="Ver oportunidades guardadas"
              aria-label="Ver oportunidades guardadas"
            >
              <IconHeart size={16} fill={favoritesCount > 0} />
              <span className="nav-fav-label">Guardados</span>
              {favoritesCount > 0 && <span className="fav-counter">{favoritesCount}</span>}
            </button>

            <button
              onClick={onOpenAdmin}
              className="nav-admin-btn"
              title="Acceso de administrador"
              aria-label="Acceso de administrador"
            >
              <IconUser size={16} />
              <span className="nav-admin-label">{isAdminAuth ? 'Panel Admin' : 'Admin'}</span>
            </button>

            <button
              className="hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <IconX size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop móvil */}
      <div
        className={`mobile-menu-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer móvil */}
      <aside className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} aria-label="Menú móvil">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="brand-title" style={{ fontSize: '1.3rem' }}>NEXORA</span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="modal-close-btn"
            aria-label="Cerrar menú"
          >
            <IconX size={20} />
          </button>
        </div>

        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--c-border)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenFavorites(); }}
            className="btn btn-outline"
            style={{ width: '100%' }}
          >
            <IconHeart size={16} fill={favoritesCount > 0} />
            <span>Guardados ({favoritesCount})</span>
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
            className="btn btn-gold"
            style={{ width: '100%' }}
          >
            <IconUser size={16} />
            <span>Panel Administrador</span>
          </button>
        </div>
      </aside>
    </>
  );
};
