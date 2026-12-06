// src/services/api.js
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://fazenda-digital-api.onrender.com/api/v1";

export const FAZENDA_PADRAO_ID = "00000000-0000-0000-0000-000000000001";

const DEFAULT_TIMEOUT_MS = 60000;

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("fazenda_token");
  const { timeoutMs = DEFAULT_TIMEOUT_MS, headers: customHeaders, ...restOptions } = options;

  const headers = {
    ...(restOptions.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...restOptions,
      headers,
      signal: controller.signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("A requisição demorou além do esperado. Tente novamente em instantes.");
    }
    throw new Error("Falha de conexão com o servidor. Verifique sua rede ou tente novamente.");
  } finally {
    clearTimeout(timeoutId);
  }

  if (response.status === 401 && !endpoint.startsWith("/auth/login")) {
    localStorage.removeItem("fazenda_token");
    localStorage.removeItem("fazenda_usuario");
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const mensagem = data?.mensagem || `Erro HTTP ${response.status}`;
    throw new Error(mensagem);
  }

  return data;
}