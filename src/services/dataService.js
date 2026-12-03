// Servicio de datos y autenticación para NEXORA
// Soporta integración real con Supabase (PostgreSQL + Auth) mediante variables de entorno:
//   VITE_SUPABASE_URL
//   VITE_SUPABASE_ANON_KEY
// Si no están configuradas, funciona en Modo Demo en memoria (sin simular persistencia en servidor).

import { OPPORTUNITIES_DATA } from '../data/opportunitiesData';
import { STORIES_DATA } from '../data/storiesData';
import { CATEGORIES_DATA } from '../data/categoriesData';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '') || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const buildHeaders = (accessToken) => ({
  'Content-Type': 'application/json',
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`
});

export const dataService = {
  // Cargar estado inicial (desde Supabase si está configurado, o datos de demostración)
  async fetchAll() {
    if (!isSupabaseConfigured) {
      return {
        opportunities: OPPORTUNITIES_DATA,
        stories: STORIES_DATA,
        categories: CATEGORIES_DATA,
        mode: 'demo'
      };
    }

    try {
      const [oppRes, storyRes, catRes] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/opportunities?select=*&order=created_at.desc`, { headers: buildHeaders() }),
        fetch(`${SUPABASE_URL}/rest/v1/stories?select=*&order=created_at.desc`, { headers: buildHeaders() }),
        fetch(`${SUPABASE_URL}/rest/v1/categories?select=*&order=name.asc`, { headers: buildHeaders() })
      ]);

      if (!oppRes.ok || !storyRes.ok || !catRes.ok) {
        throw new Error('Error consultando Supabase');
      }

      const [opportunities, stories, categories] = await Promise.all([
        oppRes.json(),
        storyRes.json(),
        catRes.json()
      ]);

      return {
        opportunities: opportunities.length ? opportunities : OPPORTUNITIES_DATA,
        stories: stories.length ? stories : STORIES_DATA,
        categories: categories.length ? categories : CATEGORIES_DATA,
        mode: 'supabase'
      };
    } catch {
      return {
        opportunities: OPPORTUNITIES_DATA,
        stories: STORIES_DATA,
        categories: CATEGORIES_DATA,
        mode: 'demo'
      };
    }
  },

  // Autenticación real de usuario / administrador contra Supabase Auth
  async signInAdmin(email, password) {
    if (!isSupabaseConfigured) {
      return {
        ok: false,
        error: 'Supabase no está configurado. Usa las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para habilitar autenticación real.'
      };
    }

    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY
        },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error_description || data.msg || 'Credenciales inválidas' };
      }
      return {
        ok: true,
        accessToken: data.access_token,
        user: data.user
      };
    } catch {
      return { ok: false, error: 'No se pudo conectar con el servidor de autenticación.' };
    }
  },

  async signUpUser(email, password, metadata = {}) {
    if (!isSupabaseConfigured) {
      return {
        ok: true,
        mode: 'demo',
        user: { email, user_metadata: metadata }
      };
    }

    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY
        },
        body: JSON.stringify({ email, password, data: metadata })
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error_description || data.msg || 'No se pudo completar el registro.' };
      }
      return {
        ok: true,
        mode: 'supabase',
        accessToken: data.access_token || null,
        user: data.user || { email, user_metadata: metadata }
      };
    } catch {
      return { ok: false, error: 'No se pudo conectar con el servidor de registro.' };
    }
  },

  // CRUD persistente en Supabase cuando hay token activo
  async saveOpportunity(opp, accessToken, isNew) {
    if (!isSupabaseConfigured || !accessToken) return { ok: true, mode: 'demo', data: opp };
    const method = isNew ? 'POST' : 'PATCH';
    const url = isNew
      ? `${SUPABASE_URL}/rest/v1/opportunities`
      : `${SUPABASE_URL}/rest/v1/opportunities?id=eq.${encodeURIComponent(opp.id)}`;
    const res = await fetch(url, {
      method,
      headers: { ...buildHeaders(accessToken), Prefer: 'return=representation' },
      body: JSON.stringify(opp)
    });
    if (!res.ok) throw new Error('Error guardando oportunidad en base de datos');
    const saved = await res.json();
    return { ok: true, mode: 'supabase', data: saved[0] || opp };
  },

  async deleteOpportunity(id, accessToken) {
    if (!isSupabaseConfigured || !accessToken) return { ok: true, mode: 'demo' };
    const res = await fetch(`${SUPABASE_URL}/rest/v1/opportunities?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: buildHeaders(accessToken)
    });
    if (!res.ok) throw new Error('Error eliminando oportunidad en base de datos');
    return { ok: true, mode: 'supabase' };
  }
};

