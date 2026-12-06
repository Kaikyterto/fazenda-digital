// src/services/animais.js
import { apiFetch, FAZENDA_PADRAO_ID } from "./api";
import { authService } from "./auth";

function normalizarPayloadAnimal(dadosAnimal = {}, { incluirFazendaPadrao = false } = {}) {
  const usuario = authService.getUsuarioAtual();
  const payload = { ...dadosAnimal };

  if (payload.fazendaId == null || payload.fazendaId === "") {
    if (incluirFazendaPadrao) {
      payload.fazendaId = usuario?.fazendaId || FAZENDA_PADRAO_ID;
    } else if (usuario?.fazendaId) {
      payload.fazendaId = usuario.fazendaId;
    }
  }

  if (typeof payload.sexo === "string") {
    payload.sexo = payload.sexo
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  if (typeof payload.status === "string") {
    payload.status = payload.status
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "_");
  }

  return payload;
}

export const animalService = {
  async listar() {
    return apiFetch("/animals");
  },

  async buscarPorId(id) {
    if (!id) {
      throw new Error("ID do animal é obrigatório.");
    }
    return apiFetch(`/animals/${id}`);
  },

  async criar(dadosAnimal) {
    const payload = normalizarPayloadAnimal(dadosAnimal, { incluirFazendaPadrao: true });
    return apiFetch("/animals", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async atualizar(id, dadosAnimal) {
    if (!id) {
      throw new Error("ID do animal é obrigatório para atualizar.");
    }
    const payload = normalizarPayloadAnimal(dadosAnimal);
    return apiFetch(`/animals/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  async deletar(id) {
    if (!id) {
      throw new Error("ID do animal é obrigatório para remover.");
    }
    return apiFetch(`/animals/${id}`, {
      method: "DELETE",
    });
  },
};