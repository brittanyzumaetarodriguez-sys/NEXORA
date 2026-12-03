import React, { useState, useEffect } from 'react';
import {
  IconX,
  IconUser,
  IconMail,
  IconLock,
  IconCheckCircle,
  IconSparkles,
  IconInfo
} from './Icons';
import { dataService, isSupabaseConfigured } from '../services/dataService';

const LORETO_PROVINCES = [
  'Maynas (Iquitos)',
  'Alto Amazonas (Yurimaguas)',
  'Loreto (Nauta)',
  'Requena',
  'Ucayali (Contamana)',
  'Mariscal Ramón Castilla',
  'Datem del Marañón',
  'Putumayo'
];

export const AuthModal = ({ isOpen, onClose, onAuthComplete, onShowToast }) => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('17');
  const [province, setProvince] = useState('Maynas (Iquitos)');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);
    if (mode === 'register') {
      const res = await dataService.signUpUser(email, password, {
        fullName,
        age,
        province
      });
      setLoading(false);
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      onAuthComplete({
        name: fullName.trim() || email.split('@')[0],
        email,
        age: `${age} años`,
        province,
        bio: 'Joven de Loreto explorando nuevas oportunidades educativas y tecnológicas.'
      });
      onShowToast('¡Cuenta creada! Ahora puedes elegir tus intereses.');
      onClose();
    } else {
      if (isSupabaseConfigured) {
        const res = await dataService.signInAdmin(email, password);
        setLoading(false);
        if (!res.ok) {
          setErrorMsg(res.error);
          return;
        }
        onAuthComplete({
          name: res.user?.user_metadata?.fullName || email.split('@')[0],
          email,
          age: res.user?.user_metadata?.age ? `${res.user.user_metadata.age} años` : '18 años',
          province: res.user?.user_metadata?.province || 'Maynas (Iquitos)',
          bio: 'Explorando becas, concursos y programas en NEXORA.'
        });
      } else {
        setLoading(false);
        onAuthComplete({
          name: email.split('@')[0],
          email,
          age: '18 años',
          province: 'Maynas (Iquitos)',
          bio: 'Explorando becas, concursos y programas en NEXORA.'
        });
      }
      onShowToast('¡Bienvenido de nuevo a NEXORA!');
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay active"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content" role="dialog" aria-modal="true" style={{ maxWidth: 820 }}>
        <div className="nx-auth-split">
          {/* Panel Izquierdo Esmeralda */}
          <div className="nx-auth-aside">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
                <img
                  src="/images/nexora-icon.jpg"
                  alt="NEXORA"
                  style={{ width: 38, height: 38, borderRadius: 10, objectFit: 'cover' }}
                />
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem' }}>
                  NEXORA
                </span>
              </div>

              <h2 style={{ color: '#FFFFFF', fontSize: '1.5rem', marginBottom: '0.6rem', lineHeight: 1.2 }}>
                {mode === 'login' ? 'Conecta con tu próximo gran paso' : 'Crea tu perfil juvenil en Loreto'}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.55 }}>
                Personaliza tus intereses y recibe avisos de becas, concursos e intercambios.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.84rem' }}>
              {[
                'Guarda convocatorias en favoritos',
                'Elige tus categorías de interés',
                'Alertas por correo antes del cierre'
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.92)' }}>
                  <IconCheckCircle size={16} style={{ color: 'var(--c-gold)', flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Panel Derecho Formulario */}
          <div className="nx-auth-form-pane">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div className="nx-tabs-bar">
                <button
                  type="button"
                  onClick={() => { setMode('login'); setErrorMsg(''); }}
                  className={`nx-tab-btn ${mode === 'login' ? 'active' : ''}`}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('register'); setErrorMsg(''); }}
                  className={`nx-tab-btn ${mode === 'register' ? 'active' : ''}`}
                >
                  Crear cuenta
                </button>
              </div>

              <button onClick={onClose} className="modal-close-btn" aria-label="Cerrar ventana">
                <IconX size={18} />
              </button>
            </div>

            {!isSupabaseConfigured && (
              <div style={{
                background: 'var(--c-gold-soft)',
                border: '1px solid rgba(245, 183, 49, 0.45)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.55rem 0.8rem',
                fontSize: '0.78rem',
                color: 'var(--c-gold-dark)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}>
                <IconInfo size={15} style={{ flexShrink: 0 }} />
                <span>Modo vista previa local (sin backend Supabase configurado).</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {mode === 'register' && (
                <div className="nx-field-group">
                  <label className="nx-label" htmlFor="auth-name">Nombre completo</label>
                  <div className="nx-input-wrap">
                    <span className="nx-input-icon"><IconUser size={16} /></span>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="nx-input with-icon"
                      placeholder="Ej. Valeria Ríos"
                    />
                  </div>
                </div>
              )}

              <div className="nx-field-group">
                <label className="nx-label" htmlFor="auth-email">Correo electrónico</label>
                <div className="nx-input-wrap">
                  <span className="nx-input-icon"><IconMail size={16} /></span>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="nx-input with-icon"
                    placeholder="tu-correo@ejemplo.com"
                  />
                </div>
              </div>

              <div className="nx-field-group">
                <label className="nx-label" htmlFor="auth-pass">Contraseña</label>
                <div className="nx-input-wrap">
                  <span className="nx-input-icon"><IconLock size={16} /></span>
                  <input
                    id="auth-pass"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="nx-input with-icon"
                    placeholder="Mínimo 6 caracteres"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <div style={{ display: 'grid', gridTemplateColumns: '0.42fr 0.58fr', gap: '0.75rem' }}>
                  <div className="nx-field-group">
                    <label className="nx-label" htmlFor="auth-age">Edad</label>
                    <input
                      id="auth-age"
                      type="number"
                      min="12"
                      max="28"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="nx-input"
                    />
                  </div>
                  <div className="nx-field-group">
                    <label className="nx-label" htmlFor="auth-prov">Provincia (Loreto)</label>
                    <select
                      id="auth-prov"
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="nx-input"
                    >
                      {LORETO_PROVINCES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div style={{ color: '#B91C1C', fontSize: '0.82rem', fontWeight: 600 }}>
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '0.25rem' }}
              >
                <IconSparkles size={16} />
                <span>
                  {loading
                    ? 'Procesando...'
                    : mode === 'login'
                      ? 'Ingresar a NEXORA'
                      : 'Crear mi cuenta'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

