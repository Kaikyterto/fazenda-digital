// src/services/auth.js
import { apiFetch, FAZENDA_PADRAO_ID } from "./api";

export const TOKEN_STORAGE_KEY = "fazenda_token";
export const USER_STORAGE_KEY = "fazenda_usuario";

export const ROLES = {
  ADMIN: "admin",
  FAZENDEIRO: "fazendeiro",
  OPERADOR: "operador",
  VETERINARIO: "veterinario",
};

function salvarSessao(authData) {
  if (authData?.token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, authData.token);
  }
  if (authData) {
    const usuario = {
      id: authData.id,
      fazendaId: authData.fazendaId || FAZENDA_PADRAO_ID,
      nome: authData.nome,
      email: authData.email,
      role: authData.role,
      tipo: authData.tipo || "Bearer",
    };
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(usuario));
  }
}

export const authService = {
  /**
   * POST /api/v1/auth/login (200 OK)
   */
  async login(email, senha) {
    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: email?.trim().toLowerCase(),
        senha,
      }),
    });
    salvarSessao(data);
    return data;
  },

  /**
   * POST /api/v1/auth/register (201 Created)
   */
  async register({
    nome,
    email,
    senha,
    role = ROLES.OPERADOR,
    fazendaId = FAZENDA_PADRAO_ID,
  }) {
    const data = await apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        nome: nome?.trim(),
        email: email?.trim().toLowerCase(),
        senha,
        role,
        fazendaId: fazendaId || FAZENDA_PADRAO_ID,
      }),
    });
    salvarSessao(data);
    return data;
  },

  /**
   * GET /api/v1/auth/me (200 OK)
   * Valida o token atual e sincroniza os dados do utilizador na sessão local.
   */
  async me() {
    const usuario = await apiFetch("/auth/me", { method: "GET" });
    if (usuario) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(usuario));
    }
    return usuario;
  },

  /**
   * Limpa o token JWT e os dados do utilizador armazenados localmente.
   */
  logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  },

  /**
   * Retorna o utilizador guardado no localStorage (ou null se não existir).
   */
  getUsuarioAtual() {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  /**
   * Retorna o token JWT atual.
   */
  getToken() {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  },

  /**
   * Indica se existe token armazenado.
   */
  estaAutenticado() {
    return Boolean(localStorage.getItem(TOKEN_STORAGE_KEY));
  },

  /**
   * Verifica se o utilizador atual possui uma das roles permitidas (RBAC).
   */
  temPermissao(rolesPermitidas = []) {
    const usuario = this.getUsuarioAtual();
    if (!usuario?.role) return false;
    return rolesPermitidas.includes(usuario.role);
  },
};