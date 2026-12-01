import React, { useState } from 'react';
import {
  IconX,
  IconShield,
  IconPlus,
  IconEdit,
  IconTrash,
  IconStar,
  IconInfo
} from './Icons';
import { dataService, isSupabaseConfigured } from '../services/dataService';

const EMPTY_OPP = {
  id: '',
  title: '',
  shortDescription: '',
  description: '',
  category: 'Tecnología y ciencia',
  ageGroup: '15–17 años',
  location: 'Loreto',
  modality: 'Virtual',
  deadline: '',
  institution: '',
  illustrationKey: 'science',
  imageUrl: '',
  benefitsText: '',
  requirementsText: '',
  documentsText: '',
  officialLink: '',
  featured: false,
  isDemo: true
};

const EMPTY_STORY = {
  id: '',
  name: '',
  age: '',
  location: 'Loreto',
  tag: 'Ciencia y Tecnología',
  title: '',
  shortDescription: '',
  fullStory: '',
  achievement: '',
  imageUrl: '',
  isDemo: true
};

export const AdminPanel = ({
  isOpen,
  onClose,
  isAdminAuth,
  accessToken,
  onAuthSuccess,
  onLogout,
  opportunities,
  stories,
  categories,
  onSaveOpportunity,
  onDeleteOpportunity,
  onToggleFeatured,
  onSaveStory,
  onDeleteStory,
  onAddCategory,
  onDeleteCategory,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState('opportunities');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Formularios
  const [editingOpp, setEditingOpp] = useState(null);
  const [editingStory, setEditingStory] = useState(null);
  const [newCatName, setNewCatName] = useState('');
  const [newCatBadge, setNewCatBadge] = useState('Nueva');
  const [newCatDesc, setNewCatDesc] = useState('');

  if (!isOpen) return null;

  const handleRealLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const result = await dataService.signInAdmin(email, password);
    setAuthLoading(false);
    if (result.ok) {
      onAuthSuccess(result.accessToken);
      onShowToast('Sesión iniciada correctamente.');
    } else {
      setAuthError(result.error);
    }
  };

  const handleOppSubmit = async (e) => {
    e.preventDefault();
    const isNew = !editingOpp.id;
    const payload = {
      ...editingOpp,
      id: editingOpp.id || `opp-${Date.now()}`,
      benefits: editingOpp.benefitsText.split('\n').map((s) => s.trim()).filter(Boolean),
      requirements: editingOpp.requirementsText.split('\n').map((s) => s.trim()).filter(Boolean),
      documents: editingOpp.documentsText.split('\n').map((s) => s.trim()).filter(Boolean)
    };
    delete payload.benefitsText;
    delete payload.requirementsText;
    delete payload.documentsText;

    await onSaveOpportunity(payload, isNew);
    setEditingOpp(null);
  };

  const handleStorySubmit = (e) => {
    e.preventDefault();
    const isNew = !editingStory.id;
    const payload = {
      ...editingStory,
      id: editingStory.id || `story-${Date.now()}`,
      avatarBg: 'var(--p-mint-bg)',
      avatarColor: 'var(--p-mint-text)'
    };
    onSaveStory(payload, isNew);
    setEditingStory(null);
  };

  const handleCategorySubmit = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    onAddCategory({
      id: `cat-${Date.now()}`,
      name: newCatName.trim(),
      badge: newCatBadge.trim() || 'Categoría',
      description: newCatDesc.trim() || 'Categoría administrada desde el panel NEXORA.',
      icon: 'sparkles',
      bgColor: 'var(--p-mint-bg)',
      blobColor: 'var(--p-mint-blob)',
      textColor: 'var(--p-mint-text)'
    });
    setNewCatName('');
    setNewCatDesc('');
  };

  const inputStyle = {
    width: '100%',
    padding: '0.6rem 0.85rem',
    borderRadius: 'var(--radius-sm)',
    border: '1.5px solid var(--c-border)',
    background: 'var(--c-cream)',
    fontSize: '0.9rem'
  };

  return (
    <div
      className="modal-overlay active"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content" role="dialog" aria-modal="true" style={{ maxWidth: 940 }}>
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'var(--c-emerald-dark)',
              color: 'var(--c-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <IconShield size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.3rem' }}>Panel de Administración NEXORA</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {isSupabaseConfigured
                  ? 'Conectado a Supabase (PostgreSQL + Auth)'
                  : 'Modo Demo sin servidor (cambios temporales en memoria)'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isAdminAuth && (
              <button onClick={onLogout} className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}>
                Cerrar sesión
              </button>
            )}
            <button onClick={onClose} className="modal-close-btn" aria-label="Cerrar panel">
              <IconX size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {!isAdminAuth ? (
            <div style={{ maxWidth: 460, margin: '0.5rem auto' }}>
              <div style={{
                background: 'var(--c-gold-soft)',
                border: '1px solid rgba(245, 183, 49, 0.5)',
                borderRadius: 'var(--radius-md)',
                padding: '0.9rem 1rem',
                fontSize: '0.84rem',
                color: 'var(--c-gold-dark)',
                marginBottom: '1.25rem',
                display: 'flex',
                gap: '0.55rem'
              }}>
                <IconInfo size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  {isSupabaseConfigured
                    ? 'Inicia sesión con tu cuenta de administrador registrada en Supabase Auth.'
                    : 'Para producción, configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para usar autenticación real. En este entorno puedes abrir la vista previa demo.'}
                </span>
              </div>

              {isSupabaseConfigured ? (
                <form onSubmit={handleRealLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Correo administrador</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={inputStyle}
                      placeholder="admin@nexora.pe"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Contraseña</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  {authError && <p style={{ color: '#B91C1C', fontSize: '0.84rem', fontWeight: 600 }}>{authError}</p>}
                  <button type="submit" disabled={authLoading} className="btn btn-primary" style={{ width: '100%' }}>
                    {authLoading ? 'Verificando...' : 'Ingresar al panel'}
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => onAuthSuccess(null)}
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Abrir Panel en Modo Demo (vista previa)
                </button>
              )}
            </div>
          ) : (
            <div>
              {/* Tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '0.85rem' }}>
                {[
                  { id: 'opportunities', label: `Oportunidades (${opportunities.length})` },
                  { id: 'stories', label: `Historias (${stories.length})` },
                  { id: 'categories', label: `Categorías (${categories.length})` },
                  { id: 'config', label: 'Base de datos y Seguridad' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.45rem 1rem', fontSize: '0.84rem' }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB OPORTUNIDADES */}
              {activeTab === 'opportunities' && (
                <div>
                  {!editingOpp ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.05rem' }}>Gestionar oportunidades</h3>
                        <button
                          onClick={() => setEditingOpp({ ...EMPTY_OPP })}
                          className="btn btn-primary"
                          style={{ padding: '0.45rem 1rem', fontSize: '0.84rem' }}
                        >
                          <IconPlus size={15} />
                          <span>Agregar oportunidad</span>
                        </button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {opportunities.map((opp) => (
                          <div
                            key={opp.id}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '1rem',
                              padding: '0.85rem 1rem',
                              background: 'var(--c-cream)',
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--c-border)'
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--c-emerald-dark)' }}>
                                {opp.title}
                              </div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                {opp.category} • {opp.ageGroup} • {opp.modality}
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
                              <button
                                onClick={() => onToggleFeatured(opp.id)}
                                className="nav-icon-btn"
                                title={opp.featured ? 'Quitar destacado' : 'Destacar oportunidad'}
                                style={{ color: opp.featured ? 'var(--c-gold-dark)' : 'var(--text-muted)' }}
                              >
                                <IconStar size={16} fill={opp.featured} />
                              </button>
                              <button
                                onClick={() => setEditingOpp({
                                  ...opp,
                                  benefitsText: (opp.benefits || []).join('\n'),
                                  requirementsText: (opp.requirements || []).join('\n'),
                                  documentsText: (opp.documents || []).join('\n')
                                })}
                                className="nav-icon-btn"
                                title="Editar"
                              >
                                <IconEdit size={15} />
                              </button>
                              <button
                                onClick={() => onDeleteOpportunity(opp.id)}
                                className="nav-icon-btn"
                                title="Eliminar"
                                style={{ color: '#B91C1C' }}
                              >
                                <IconTrash size={15} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleOppSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Nombre de la oportunidad *</label>
                        <input required style={inputStyle} value={editingOpp.title} onChange={(e) => setEditingOpp({ ...editingOpp, title: e.target.value })} />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Descripción breve (máx. 2 líneas) *</label>
                        <input required style={inputStyle} value={editingOpp.shortDescription} onChange={(e) => setEditingOpp({ ...editingOpp, shortDescription: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Categoría</label>
                        <select style={inputStyle} value={editingOpp.category} onChange={(e) => setEditingOpp({ ...editingOpp, category: e.target.value })}>
                          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Modalidad</label>
                        <select style={inputStyle} value={editingOpp.modality} onChange={(e) => setEditingOpp({ ...editingOpp, modality: e.target.value })}>
                          <option value="Presencial">Presencial</option>
                          <option value="Virtual">Virtual</option>
                          <option value="Híbrida">Híbrida</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Edad requerida</label>
                        <input style={inputStyle} value={editingOpp.ageGroup} onChange={(e) => setEditingOpp({ ...editingOpp, ageGroup: e.target.value })} placeholder="Ej. 15–17 años" />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Ubicación</label>
                        <input style={inputStyle} value={editingOpp.location} onChange={(e) => setEditingOpp({ ...editingOpp, location: e.target.value })} placeholder="Ej. Loreto / Perú / Internacional" />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Fecha límite</label>
                        <input style={inputStyle} value={editingOpp.deadline} onChange={(e) => setEditingOpp({ ...editingOpp, deadline: e.target.value })} placeholder="Ej. 30 de Agosto" />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Institución organizadora</label>
                        <input style={inputStyle} value={editingOpp.institution} onChange={(e) => setEditingOpp({ ...editingOpp, institution: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>URL de imagen (opcional)</label>
                        <input style={inputStyle} value={editingOpp.imageUrl} onChange={(e) => setEditingOpp({ ...editingOpp, imageUrl: e.target.value })} placeholder="https://..." />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Ilustración base</label>
                        <select style={inputStyle} value={editingOpp.illustrationKey} onChange={(e) => setEditingOpp({ ...editingOpp, illustrationKey: e.target.value })}>
                          <option value="science">Ciencia</option>
                          <option value="vocational">Vocacional / Liderazgo</option>
                          <option value="startup">Emprendimiento</option>
                          <option value="scholarship">Becas</option>
                          <option value="writing">Escritura / Mujeres</option>
                          <option value="contest">Concurso / Trofeo</option>
                        </select>
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Descripción completa</label>
                        <textarea rows={3} style={inputStyle} value={editingOpp.description} onChange={(e) => setEditingOpp({ ...editingOpp, description: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Beneficios (1 por línea)</label>
                        <textarea rows={3} style={inputStyle} value={editingOpp.benefitsText} onChange={(e) => setEditingOpp({ ...editingOpp, benefitsText: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Requisitos (1 por línea)</label>
                        <textarea rows={3} style={inputStyle} value={editingOpp.requirementsText} onChange={(e) => setEditingOpp({ ...editingOpp, requirementsText: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Documentos (1 por línea)</label>
                        <textarea rows={2} style={inputStyle} value={editingOpp.documentsText} onChange={(e) => setEditingOpp({ ...editingOpp, documentsText: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Enlace oficial</label>
                        <input style={inputStyle} value={editingOpp.officialLink} onChange={(e) => setEditingOpp({ ...editingOpp, officialLink: e.target.value })} placeholder="https://..." />
                      </div>

                      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                        <button type="button" onClick={() => setEditingOpp(null)} className="btn btn-outline">Cancelar</button>
                        <button type="submit" className="btn btn-primary">Guardar oportunidad</button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB HISTORIAS */}
              {activeTab === 'stories' && (
                <div>
                  {!editingStory ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.05rem' }}>Gestionar historias juveniles</h3>
                        <button
                          onClick={() => setEditingStory({ ...EMPTY_STORY })}
                          className="btn btn-primary"
                          style={{ padding: '0.45rem 1rem', fontSize: '0.84rem' }}
                        >
                          <IconPlus size={15} />
                          <span>Agregar historia</span>
                        </button>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {stories.map((st) => (
                          <div
                            key={st.id}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '0.85rem 1rem',
                              background: 'var(--c-cream)',
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--c-border)'
                            }}
                          >
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{st.name} — {st.title}</div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{st.tag} • {st.location}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.4rem' }}>
                              <button onClick={() => setEditingStory(st)} className="nav-icon-btn" title="Editar"><IconEdit size={15} /></button>
                              <button onClick={() => onDeleteStory(st.id)} className="nav-icon-btn" title="Eliminar" style={{ color: '#B91C1C' }}><IconTrash size={15} /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleStorySubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Nombre *</label>
                        <input required style={inputStyle} value={editingStory.name} onChange={(e) => setEditingStory({ ...editingStory, name: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Edad</label>
                        <input style={inputStyle} value={editingStory.age} onChange={(e) => setEditingStory({ ...editingStory, age: e.target.value })} placeholder="18 años" />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Título de la historia *</label>
                        <input required style={inputStyle} value={editingStory.title} onChange={(e) => setEditingStory({ ...editingStory, title: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>URL de fotografía (opcional)</label>
                        <input style={inputStyle} value={editingStory.imageUrl} onChange={(e) => setEditingStory({ ...editingStory, imageUrl: e.target.value })} placeholder="https://..." />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Descripción breve *</label>
                        <input required style={inputStyle} value={editingStory.shortDescription} onChange={(e) => setEditingStory({ ...editingStory, shortDescription: e.target.value })} />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Historia completa</label>
                        <textarea rows={3} style={inputStyle} value={editingStory.fullStory} onChange={(e) => setEditingStory({ ...editingStory, fullStory: e.target.value })} />
                      </div>
                      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                        <button type="button" onClick={() => setEditingStory(null)} className="btn btn-outline">Cancelar</button>
                        <button type="submit" className="btn btn-primary">Guardar historia</button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB CATEGORÍAS */}
              {activeTab === 'categories' && (
                <div>
                  <form onSubmit={handleCategorySubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    <input
                      required
                      style={{ ...inputStyle, flex: 1, minWidth: 180 }}
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="Nombre de nueva categoría"
                    />
                    <input
                      style={{ ...inputStyle, width: 140 }}
                      value={newCatBadge}
                      onChange={(e) => setNewCatBadge(e.target.value)}
                      placeholder="Etiqueta"
                    />
                    <input
                      style={{ ...inputStyle, flex: 1, minWidth: 200 }}
                      value={newCatDesc}
                      onChange={(e) => setNewCatDesc(e.target.value)}
                      placeholder="Descripción breve"
                    />
                    <button type="submit" className="btn btn-primary" style={{ padding: '0.55rem 1.1rem' }}>
                      <IconPlus size={15} /> Agregar
                    </button>
                  </form>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        style={{
                          background: 'var(--c-cream)',
                          border: '1px solid var(--c-border)',
                          borderRadius: 'var(--radius-md)',
                          padding: '0.85rem 1rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{cat.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{cat.badge}</div>
                        </div>
                        <button onClick={() => onDeleteCategory(cat.id)} className="nav-icon-btn" style={{ color: '#B91C1C' }} title="Eliminar">
                          <IconTrash size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB CONFIGURACIÓN / BD */}
              {activeTab === 'config' && (
                <div style={{ background: 'var(--c-cream)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--c-border)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>Persistencia permanente y seguridad en producción</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                    Estado actual: <strong>{isSupabaseConfigured && accessToken ? 'Conectado con Supabase Auth' : 'Modo Demo en memoria'}</strong>.
                  </p>
                  <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>Crea un proyecto gratuito en <strong>Supabase</strong> y ejecuta el archivo <code>supabase/schema.sql</code>.</li>
                    <li>Copia <code>.env.example</code> a <code>.env</code> y completa <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code>.</li>
                    <li>Crea tu usuario administrador en <strong>Supabase Authentication → Users</strong>.</li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

