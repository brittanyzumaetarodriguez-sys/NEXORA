import React, { useState, useEffect } from 'react';
import {
  IconHeart,
  IconMenu,
  IconX,
  IconUser,
  IconSparkles,
  IconStar,
  IconMapPin,
  IconUsers,
  IconBookOpen,
  IconCompass,
  IconInfo
} from './Icons';

export const Navbar = ({
  favoritesCount,
  onOpenFavorites,
  currentUser,
  unreadNotificationsCount = 0,
  onOpenUserAccount
}) => {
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
    { id: 'hero', label: 'Inicio', icon: <IconSparkles size={15} /> },
    { id: 'oportunidades', label: 'Oportunidades', icon: <IconStar size={15} /> },
    { id: 'mapa', label: 'Mapa', icon: <IconMapPin size={15} /> },
    { id: 'edades', label: 'Por edad', icon: <IconUsers size={15} /> },
    { id: 'categorias', label: 'Categorías', icon: <IconCompass size={15} /> },
    { id: 'historias', label: 'Historias', icon: <IconBookOpen size={15} /> },
    { id: 'nosotros', label: 'Sobre NEXORA', icon: <IconInfo size={15} /> }
  ];

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logotipo NEXORA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexShrink: 0 }}>
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
              className="brand-logo"
            >
              <img
                src="/images/nexora-icon.jpg"
                alt="Logo NEXORA"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 11,
                  objectFit: 'cover',
                  boxShadow: '0 4px 12px rgba(6, 78, 59, 0.18)',
                  flexShrink: 0
                }}
              />
              <div className="brand-text-group">
                <span className="brand-title">NEXORA</span>
                <span className="brand-tagline">Tu origen no limita tu futuro</span>
              </div>
            </a>
            <span className="nav-divider" />
          </div>

          {/* Navegación Desktop centrada */}
          <nav className="nav-desktop" aria-label="Menú principal">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Acciones Derecha (solo Guardados e Ingresar/Perfil) */}
          <div className="nav-actions">
            <span className="nav-divider" />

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
              onClick={onOpenUserAccount}
              className="nav-admin-btn"
              style={{
                background: currentUser ? 'var(--c-emerald-soft)' : 'var(--c-emerald-dark)',
                color: currentUser ? 'var(--c-emerald-dark)' : '#FFFFFF',
                borderColor: currentUser ? 'rgba(4, 120, 87, 0.25)' : 'var(--c-emerald-dark)'
              }}
              title={currentUser ? 'Mi perfil y notificaciones' : 'Iniciar sesión o registrarse'}
              aria-label={currentUser ? 'Mi perfil' : 'Ingresar'}
            >
              <IconUser size={16} />
              <span className="nav-fav-label">
                {currentUser ? currentUser.name.split(' ')[0] : 'Ingresar'}
              </span>
              {currentUser && unreadNotificationsCount > 0 && (
                <span className="fav-counter" style={{ background: 'var(--c-gold)', color: 'var(--c-emerald-dark)' }}>
                  {unreadNotificationsCount}
                </span>
              )}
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
                style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
              >
                {item.icon}
                <span>{item.label}</span>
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
            onClick={() => { setMobileMenuOpen(false); onOpenUserAccount(); }}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            <IconUser size={16} />
            <span>{currentUser ? `Mi Perfil (${currentUser.name.split(' ')[0]})` : 'Ingresar / Registrarme'}</span>
          </button>
        </div>
      </aside>
    </>
  );
};
