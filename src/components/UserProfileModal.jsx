import React, { useState, useEffect } from 'react';
import {
  IconX,
  IconUser,
  IconSparkles,
  IconBell,
  IconMail,
  IconCheckCircle,
  IconGraduation,
  IconRocket,
  IconCpu,
  IconAward,
  IconUsers,
  IconTrophy,
  IconChevronRight
} from './Icons';

const getCatIcon = (iconName) => {
  switch (iconName) {
    case 'graduation-cap': return <IconGraduation size={20} />;
    case 'rocket': return <IconRocket size={20} />;
    case 'cpu': return <IconCpu size={20} />;
    case 'award': return <IconAward size={20} />;
    case 'users': return <IconUsers size={20} />;
    case 'trophy': return <IconTrophy size={20} />;
    default: return <IconSparkles size={20} />;
  }
};

export const UserProfileModal = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  onLogout,
  categories,
  selectedInterests,
  onToggleInterest,
  onApplyInterestsToFeed,
  notifPrefs,
  onToggleNotifPref,
  notifications,
  onMarkAllRead,
  onOpenOpportunityById,
  favoritesCount
}) => {
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'interests' | 'notifications'
  const [formState, setFormState] = useState(user || { name: '', email: '', age: '', province: '', bio: '' });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateUser(formState);
  };

  return (
    <div
      className="modal-overlay active"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content" role="dialog" aria-modal="true" style={{ maxWidth: 860 }}>
        {/* Cabecera de Perfil */}
        <div className="modal-header" style={{ background: 'linear-gradient(135deg, #F3FAF6 0%, #FAF8F5 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', minWidth: 0 }}>
            <div style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              background: 'var(--c-emerald-dark)',
              color: 'var(--c-gold-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '1.35rem',
              flexShrink: 0,
              boxShadow: 'var(--shadow-sm)'
            }}>
              {(user.name || 'N').charAt(0).toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.15rem' }}>{user.name}</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.email} • {user.province}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <button onClick={onLogout} className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}>
              Salir
            </button>
            <button onClick={onClose} className="modal-close-btn" aria-label="Cerrar perfil">
              <IconX size={18} />
            </button>
          </div>
        </div>

        {/* Barra de Pestañas */}
        <div style={{ padding: '0.85rem 1.75rem 0', borderBottom: '1px solid var(--c-border)', background: 'var(--c-white)' }}>
          <div className="nx-tabs-bar" style={{ marginBottom: '0.85rem', width: 'fit-content' }}>
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`nx-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            >
              <IconUser size={15} />
              <span>Mi Perfil</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('interests')}
              className={`nx-tab-btn ${activeTab === 'interests' ? 'active' : ''}`}
            >
              <IconSparkles size={15} />
              <span>Intereses ({selectedInterests.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className={`nx-tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            >
              <IconBell size={15} />
              <span>Notificaciones {unreadCount > 0 ? `(${unreadCount})` : ''}</span>
            </button>
          </div>
        </div>

        <div className="modal-body">
          {/* TAB 1: PERFIL PERSONAL */}
          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="nx-admin-stat-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>Favoritos</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--c-emerald-dark)' }}>
                    {favoritesCount}
                  </div>
                </div>
                <div className="nx-admin-stat-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>Intereses activos</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--c-emerald)' }}>
                    {selectedInterests.length}
                  </div>
                </div>
                <div className="nx-admin-stat-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>Alertas por correo</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--c-gold-dark)' }}>
                    {notifPrefs.emailAlerts ? 'Activas' : 'Pausadas'}
                  </div>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.9rem' }}>
                <div className="nx-field-group">
                  <label className="nx-label">Nombre completo</label>
                  <input
                    className="nx-input"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                  />
                </div>
                <div className="nx-field-group">
                  <label className="nx-label">Correo electrónico</label>
                  <input
                    type="email"
                    className="nx-input"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                  />
                </div>
                <div className="nx-field-group">
                  <label className="nx-label">Edad</label>
                  <input
                    className="nx-input"
                    value={formState.age}
                    onChange={(e) => setFormState({ ...formState, age: e.target.value })}
                  />
                </div>
                <div className="nx-field-group">
                  <label className="nx-label">Provincia en Loreto</label>
                  <input
                    className="nx-input"
                    value={formState.province}
                    onChange={(e) => setFormState({ ...formState, province: e.target.value })}
                  />
                </div>
                <div className="nx-field-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="nx-label">Sobre tus metas</label>
                  <textarea
                    rows={2}
                    className="nx-input"
                    value={formState.bio}
                    onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary">
                    Guardar cambios del perfil
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: SELECCIÓN DE INTERESES */}
          {activeTab === 'interests' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.15rem' }}>Elige tus áreas de interés</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    Personaliza las convocatorias y alertas que quieres recibir en NEXORA.
                  </p>
                </div>
                {selectedInterests.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onApplyInterestsToFeed(selectedInterests[0]);
                      onClose();
                    }}
                    className="btn btn-outline"
                    style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}
                  >
                    <span>Explorar {selectedInterests[0]}</span>
                    <IconChevronRight size={14} />
                  </button>
                )}
              </div>

              <div className="nx-interests-grid">
                {categories.map((cat) => {
                  const isSelected = selectedInterests.includes(cat.name);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onToggleInterest(cat.name)}
                      className={`nx-interest-card ${isSelected ? 'selected' : ''}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <div style={{
                          width: 40,
                          height: 40,
                          borderRadius: 11,
                          background: cat.bgColor,
                          color: cat.textColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {getCatIcon(cat.icon)}
                        </div>
                        {isSelected && (
                          <IconCheckCircle size={18} className="text-emerald" />
                        )}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--c-emerald-dark)' }}>
                        {cat.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        {cat.badge}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: NOTIFICACIONES POR CORREO */}
          {activeTab === 'notifications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              {/* Preferencias de correo */}
              <div style={{
                background: 'var(--c-cream)',
                border: '1px solid var(--c-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.15rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--c-emerald-dark)' }}>
                  <IconMail size={18} className="text-emerald" />
                  <span>Preferencias de correo electrónico ({user.email})</span>
                </div>

                {[
                  {
                    key: 'emailAlerts',
                    title: 'Nuevas convocatorias según mis intereses',
                    desc: 'Recibe un aviso cuando se publiquen becas o concursos afines.'
                  },
                  {
                    key: 'deadlineReminders',
                    title: 'Recordatorios de fecha límite',
                    desc: 'Alerta 5 días antes de que cierre una oportunidad guardada.'
                  },
                  {
                    key: 'weeklyDigest',
                    title: 'Resumen semanal de Loreto',
                    desc: 'Novedades juveniles, historias y eventos en tu región.'
                  }
                ].map((pref) => {
                  const isOn = Boolean(notifPrefs[pref.key]);
                  return (
                    <div
                      key={pref.key}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        paddingTop: '0.6rem',
                        borderTop: '1px solid var(--c-border)'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--c-emerald-dark)' }}>{pref.title}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{pref.desc}</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isOn}
                        onClick={() => onToggleNotifPref(pref.key)}
                        className={`nx-switch ${isOn ? 'on' : ''}`}
                      >
                        <span className="nx-switch-knob" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Bandeja de notificaciones recibidas */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.02rem' }}>Notificaciones recientes</h3>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--c-emerald)' }}
                    >
                      Marcar todas como leídas
                    </button>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.85rem',
                        padding: '0.85rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        background: notif.read ? 'var(--c-white)' : 'var(--c-emerald-soft)',
                        border: `1px solid ${notif.read ? 'var(--c-border)' : 'rgba(4, 120, 87, 0.25)'}`
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.15rem' }}>
                          {!notif.read && (
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--c-gold)', flexShrink: 0 }} />
                          )}
                          <strong style={{ fontSize: '0.88rem', color: 'var(--c-emerald-dark)' }}>{notif.title}</strong>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{notif.message}</p>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{notif.date}</span>
                      </div>

                      {notif.opportunityId && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenOpportunityById(notif.opportunityId);
                          }}
                          className="btn btn-outline"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.76rem', flexShrink: 0 }}
                        >
                          Ver
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
