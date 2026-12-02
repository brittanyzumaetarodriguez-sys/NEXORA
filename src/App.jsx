import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedOpportunitiesSection } from './components/FeaturedOpportunitiesSection';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { OpportunitiesMapSection } from './components/OpportunitiesMapSection';
import { AgeGroupsSection } from './components/AgeGroupsSection';
import { CategoriesSection } from './components/CategoriesSection';
import { LoretoTalentSection } from './components/LoretoTalentSection';
import { StoriesSection } from './components/StoriesSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { OpportunityModal } from './components/OpportunityModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { AdminPanel } from './components/AdminPanel';
import { IconCheckCircle } from './components/Icons';
import { OPPORTUNITIES_DATA } from './data/opportunitiesData';
import { STORIES_DATA } from './data/storiesData';
import { CATEGORIES_DATA } from './data/categoriesData';
import { dataService } from './services/dataService';

export function App() {
  const [opportunities, setOpportunities] = useState(OPPORTUNITIES_DATA);
  const [stories, setStories] = useState(STORIES_DATA);
  const [categories, setCategories] = useState(CATEGORIES_DATA);

  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedLocation, setSelectedLocation] = useState('Todas');
  const [selectedAge, setSelectedAge] = useState('Todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeOpportunity, setActiveOpportunity] = useState(null);
  const [activeStory, setActiveStory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [accessToken, setAccessToken] = useState(null);

  const [favorites, setFavorites] = useState([]);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    dataService.fetchAll().then((res) => {
      setOpportunities(res.opportunities);
      setStories(res.stories);
      setCategories(res.categories);
    });
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3200);
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -76;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        showToast('Oportunidad retirada de favoritos.');
        return prev.filter((item) => item !== id);
      }
      showToast('Oportunidad guardada en favoritos.');
      return [...prev, id];
    });
  };

  const handleQuickSearch = (keyword) => {
    setSearchTerm(keyword);
    scrollToSection('oportunidades');
  };

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    scrollToSection('oportunidades');
    showToast(`Filtrando por: ${categoryName}`);
  };

  // Handlers del Panel de Administración
  const handleSaveOpportunity = async (opp, isNew) => {
    try {
      const res = await dataService.saveOpportunity(opp, accessToken, isNew);
      setOpportunities((prev) =>
        isNew ? [res.data, ...prev] : prev.map((item) => (item.id === opp.id ? res.data : item))
      );
      showToast(isNew ? 'Oportunidad agregada.' : 'Oportunidad actualizada.');
    } catch {
      showToast('Error guardando oportunidad.');
    }
  };

  const handleDeleteOpportunity = async (id) => {
    try {
      await dataService.deleteOpportunity(id, accessToken);
      setOpportunities((prev) => prev.filter((item) => item.id !== id));
      showToast('Oportunidad eliminada.');
    } catch {
      showToast('Error eliminando oportunidad.');
    }
  };

  const handleToggleFeatured = (id) => {
    setOpportunities((prev) =>
      prev.map((item) => (item.id === id ? { ...item, featured: !item.featured } : item))
    );
    showToast('Estado destacado actualizado.');
  };

  const handleSaveStory = (story, isNew) => {
    setStories((prev) =>
      isNew ? [story, ...prev] : prev.map((item) => (item.id === story.id ? story : item))
    );
    showToast(isNew ? 'Historia agregada.' : 'Historia actualizada.');
  };

  const handleDeleteStory = (id) => {
    setStories((prev) => prev.filter((item) => item.id !== id));
    showToast('Historia eliminada.');
  };

  const handleAddCategory = (cat) => {
    setCategories((prev) => [...prev, cat]);
    showToast('Categoría agregada.');
  };

  const handleDeleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Categoría eliminada.');
  };

  return (
    <div className="nexora-app">
      <Navbar
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onQuickSearchClick={() => scrollToSection('oportunidades')}
        onOpenAdmin={() => setIsAdminOpen(true)}
        isAdminAuth={isAdminAuth}
      />

      <main>
        <Hero
          onQuickSearch={handleQuickSearch}
          onSelectQuickTile={(tile) => {
            if (tile.location) {
              setSelectedLocation(tile.location);
              setSelectedCategory('Todas');
            } else {
              setSelectedCategory(tile.category);
              setSelectedLocation('Todas');
            }
            scrollToSection('oportunidades');
            showToast(`Explorando: ${tile.label}`);
          }}
        />

        <FeaturedOpportunitiesSection
          opportunities={opportunities}
          categories={categories}
          onOpenDetails={(opp) => {
            setActiveOpportunity(opp);
            setIsModalOpen(true);
          }}
          onViewAll={() => scrollToSection('oportunidades')}
        />

        <OpportunitiesSection
          opportunities={opportunities}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          selectedAge={selectedAge}
          onAgeChange={setSelectedAge}
          onOpenDetails={(opp) => {
            setActiveOpportunity(opp);
            setIsModalOpen(true);
          }}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        <OpportunitiesMapSection
          onSelectOpportunity={(oppId) => {
            const found = opportunities.find((o) => o.id === oppId);
            if (found) {
              setActiveOpportunity(found);
              setIsModalOpen(true);
            }
          }}
          onFilterByScope={(scope) => {
            setSelectedLocation(scope);
            scrollToSection('oportunidades');
            showToast(`Mostrando oportunidades para: ${scope}`);
          }}
        />

        <CategoriesSection
          categories={categories}
          onSelectCategory={handleSelectCategory}
        />

        <AgeGroupsSection
          onSelectAge={(ageRange) => {
            setSelectedAge(ageRange);
            scrollToSection('oportunidades');
            showToast(`Mostrando programas para: ${ageRange}`);
          }}
        />

        <LoretoTalentSection
          stories={stories}
          onStoriesClick={() => scrollToSection('historias')}
          onReadStory={(story) => setActiveStory(story)}
        />

        <StoriesSection
          stories={stories}
          activeStory={activeStory}
          onSelectStory={setActiveStory}
        />

        <AboutSection />
      </main>

      <Footer onNavigate={scrollToSection} />

      <OpportunityModal
        opportunity={activeOpportunity}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isFavorite={activeOpportunity ? favorites.includes(activeOpportunity.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onShowToast={showToast}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        opportunities={opportunities}
        onRemoveFavorite={(id) => {
          setFavorites((prev) => prev.filter((item) => item !== id));
          showToast('Eliminado de favoritos.');
        }}
        onClearAll={() => {
          setFavorites([]);
          showToast('Lista de favoritos vaciada.');
        }}
        onOpenDetails={(opp) => {
          setActiveOpportunity(opp);
          setIsModalOpen(true);
        }}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        isAdminAuth={isAdminAuth}
        accessToken={accessToken}
        onAuthSuccess={(token) => {
          setAccessToken(token);
          setIsAdminAuth(true);
        }}
        onLogout={() => {
          setAccessToken(null);
          setIsAdminAuth(false);
          showToast('Sesión de administrador cerrada.');
        }}
        opportunities={opportunities}
        stories={stories}
        categories={categories}
        onSaveOpportunity={handleSaveOpportunity}
        onDeleteOpportunity={handleDeleteOpportunity}
        onToggleFeatured={handleToggleFeatured}
        onSaveStory={handleSaveStory}
        onDeleteStory={handleDeleteStory}
        onAddCategory={handleAddCategory}
        onDeleteCategory={handleDeleteCategory}
        onShowToast={showToast}
      />

      <div className={`toast-notice ${toastVisible ? 'show' : ''}`} role="alert">
        <IconCheckCircle size={19} style={{ color: 'var(--c-gold)' }} />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}

export default App;
