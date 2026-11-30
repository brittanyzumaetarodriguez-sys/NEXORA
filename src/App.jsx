import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { OpportunitiesMapSection } from './components/OpportunitiesMapSection';
import { CategoriesSection } from './components/CategoriesSection';
import { LoretoTalentSection } from './components/LoretoTalentSection';
import { StoriesSection } from './components/StoriesSection';
import { ExploreWorldSection } from './components/ExploreWorldSection';
import { AgeGroupsSection } from './components/AgeGroupsSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { OpportunityModal } from './components/OpportunityModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { IconCheckCircle } from './components/Icons';
import { OPPORTUNITIES_DATA } from './data/opportunitiesData';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedScope, setSelectedScope] = useState('Todos');
  const [activeOpportunity, setActiveOpportunity] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Cargar favoritos desde localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('nexora_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Guardar favoritos en localStorage cuando cambian
  useEffect(() => {
    try {
      localStorage.setItem('nexora_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage", e);
    }
  }, [favorites]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3200);
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        showToast("Oportunidad retirada de tus guardados.");
        return prev.filter((item) => item !== id);
      } else {
        showToast("¡Oportunidad guardada con éxito en tus favoritos!");
        return [...prev, id];
      }
    });
  };

  const handleRemoveFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item !== id));
    showToast("Oportunidad eliminada de guardados.");
  };

  const handleClearFavorites = () => {
    setFavorites([]);
    showToast("Lista de oportunidades guardadas vaciada.");
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -75;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Búsqueda rápida desde el Hero o Navbar
  const handleQuickSearch = (keyword) => {
    setSearchTerm(keyword);
    scrollToSection('oportunidades');
    if (keyword.trim()) {
      showToast(`Buscando: "${keyword}"`);
    }
  };

  // Abrir ficha por ID (desde el Hero o desde el Mapa)
  const handleOpenById = (opportunityId) => {
    const found = OPPORTUNITIES_DATA.find(o => o.id === opportunityId);
    if (found) {
      setActiveOpportunity(found);
      setIsModalOpen(true);
    }
  };

  // Filtrar catálogo por provincia o ámbito desde el mapa
  const handleFilterByProvince = (provinceName) => {
    if (provinceName === 'Perú') {
      setSelectedScope('Perú');
      setSearchTerm('');
    } else if (provinceName === 'Internacional') {
      setSelectedScope('Internacional');
      setSearchTerm('');
    } else {
      setSelectedScope('Loreto');
      setSearchTerm(provinceName);
    }
    scrollToSection('oportunidades');
    showToast(`Mostrando oportunidades para: ${provinceName}`);
  };

  const handleSelectCategoryFromGrid = (categoryName) => {
    setSelectedCategory(categoryName);
    scrollToSection('oportunidades');
    showToast(`Filtrando oportunidades por: ${categoryName}`);
  };

  const handleSelectScope = (scopeId) => {
    setSelectedScope(scopeId);
    scrollToSection('oportunidades');
    showToast(`Mostrando oportunidades de alcance: ${scopeId}`);
  };

  const handleSelectAge = (ageRange) => {
    scrollToSection('oportunidades');
    showToast(`Mostrando oportunidades para el rango: ${ageRange}`);
  };

  const handleOpenDetails = (opp) => {
    setActiveOpportunity(opp);
    setIsModalOpen(true);
  };

  const handleCloseDetails = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="nexora-app">
      {/* 1. Navbar con indicador de estado y acceso rápido */}
      <Navbar
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onQuickSearchClick={() => scrollToSection('oportunidades')}
      />

      {/* 2. Sección Inicio (Hero Banner Mejorado con Buscador y Tabs) */}
      <Hero
        onExploreClick={() => scrollToSection('oportunidades')}
        onLoretoClick={() => scrollToSection('loreto')}
        onQuickSearch={handleQuickSearch}
        onOpenFeatureDetails={handleOpenById}
      />

      {/* 3. Sección Oportunidades (Buscador y Tarjetas sincronizadas) */}
      <OpportunitiesSection
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedScope={selectedScope}
        onScopeChange={setSelectedScope}
        onOpenDetails={handleOpenDetails}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* 4. NUEVO: Mapa Interactivo de Oportunidades (8 Provincias de Loreto, Perú y Global) */}
      <OpportunitiesMapSection
        onSelectOpportunity={handleOpenById}
        onFilterByProvince={handleFilterByProvince}
      />

      {/* 5. Sección Categorías (6 Áreas Formativas) */}
      <CategoriesSection
        onSelectCategory={handleSelectCategoryFromGrid}
      />

      {/* 6. Sección Loreto También Tiene Talento */}
      <LoretoTalentSection
        onExploreClick={() => scrollToSection('oportunidades')}
      />

      {/* 7. Sección Historias e Inspiración */}
      <StoriesSection />

      {/* 8. Sección Explora el Mundo (Alcance Territorial) */}
      <ExploreWorldSection
        onSelectScope={handleSelectScope}
      />

      {/* 9. Sección Oportunidades según la Edad */}
      <AgeGroupsSection
        onSelectAge={handleSelectAge}
      />

      {/* 10. Sección Sobre Nosotros */}
      <AboutSection />

      {/* 11. Pie de Página */}
      <Footer
        onNavigate={scrollToSection}
        onShowToast={showToast}
      />

      {/* Modal de Detalles de Oportunidad */}
      <OpportunityModal
        opportunity={activeOpportunity}
        isOpen={isModalOpen}
        onClose={handleCloseDetails}
        isFavorite={activeOpportunity ? favorites.includes(activeOpportunity.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onShowToast={showToast}
      />

      {/* Drawer de Favoritos */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFavorite={handleRemoveFavorite}
        onClearAll={handleClearFavorites}
        onOpenDetails={handleOpenDetails}
      />

      {/* Notificación Toast Flotante */}
      <div className={`toast-notice ${toastVisible ? 'show' : ''}`} role="alert">
        <IconCheckCircle size={20} className="text-cyan" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}

export default App;
