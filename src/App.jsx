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
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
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

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('nexora_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState(() => {
    try {
      const saved = localStorage.getItem('nexora_interests');
      return saved ? JSON.parse(saved) : ['Becas y educación', 'Tecnología y ciencia'];
    } catch {
      return ['Becas y educación', 'Tecnología y ciencia'];
    }
  });
  const [notifPrefs, setNotifPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem('nexora_notif_prefs');
      return saved ? JSON.parse(saved) : { emailAlerts: true, deadlineReminders: true, weeklyDigest: false };
    } catch {
      return { emailAlerts: true, deadlineReminders: true, weeklyDigest: false };
    }
  });
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Beca 18 — PRONABEC disponible',
      message: 'Revisa los requisitos y modalidades amazónicas (CNA y EIB) en NEXORA.',
      date: 'Hoy',
      read: false,
      opportunityId: 'real-beca18'
    },
    {
      id: 'notif-2',
      title: 'StartUp Perú — Emprendimientos Innovadores',
      message: 'Convocatoria afín a tu interés en Tecnología y Emprendimiento.',
      date: 'Ayer',
      read: false,
      opportunityId: 'real-startup-peru'
    }
  ]);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('nexora_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('nexora_favorites', JSON.stringify(favorites));
    } catch { /* ignore */ }
  }, [favorites]);

  useEffect(() => {
    try {
      if (currentUser) localStorage.setItem('nexora_user', JSON.stringify(currentUser));
      else localStorage.removeItem('nexora_user');
    } catch { /* ignore */ }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('nexora_interests', JSON.stringify(selectedInterests));
    } catch { /* ignore */ }
  }, [selectedInterests]);

  useEffect(() => {
    try {
      localStorage.setItem('nexora_notif_prefs', JSON.stringify(notifPrefs));
    } catch { /* ignore */ }
  }, [notifPrefs]);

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
        currentUser={currentUser}
        unreadNotificationsCount={notifications.filter((n) => !n.read).length}
        onOpenUserAccount={() => {
          if (currentUser) {
            setIsProfileOpen(true);
          } else {
            setIsAuthOpen(true);
          }
        }}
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

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthComplete={(userObj) => {
          setCurrentUser(userObj);
          setIsProfileOpen(true);
        }}
        onShowToast={showToast}
      />

      <UserProfileModal
        key={currentUser?.email || 'guest'}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={currentUser}
        onUpdateUser={(updated) => {
          setCurrentUser(updated);
          showToast('Perfil actualizado correctamente.');
        }}
        onLogout={() => {
          setCurrentUser(null);
          setIsProfileOpen(false);
          showToast('Sesión cerrada.');
        }}
        categories={categories}
        selectedInterests={selectedInterests}
        onToggleInterest={(catName) => {
          setSelectedInterests((prev) =>
            prev.includes(catName) ? prev.filter((c) => c !== catName) : [...prev, catName]
          );
        }}
        onApplyInterestsToFeed={(catName) => {
          setSelectedCategory(catName);
          scrollToSection('oportunidades');
          showToast(`Mostrando oportunidades de ${catName}`);
        }}
        notifPrefs={notifPrefs}
        onToggleNotifPref={(key) => {
          setNotifPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
          showToast('Preferencia de notificación actualizada.');
        }}
        notifications={notifications}
        onMarkAllRead={() => {
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
          showToast('Notificaciones marcadas como leídas.');
        }}
        onOpenOpportunityById={(oppId) => {
          const found = opportunities.find((o) => o.id === oppId);
          if (found) {
            setActiveOpportunity(found);
            setIsModalOpen(true);
          }
        }}
        favoritesCount={favorites.length}
      />

      <div className={`toast-notice ${toastVisible ? 'show' : ''}`} role="alert">
        <IconCheckCircle size={19} style={{ color: 'var(--c-gold)' }} />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}

export default App;
