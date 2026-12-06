// src/services/ordenhas.js
import { apiFetch, FAZENDA_PADRAO_ID } from "./api";
import { authService } from "./auth";

function normalizarTurno(turno) {
  if (typeof turno !== "string") return turno;
  const limpo = turno
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (limpo === "manha") return "MANHA";
  if (limpo === "tarde") return "TARDE";
  return turno.trim().toUpperCase();
}

function normalizarPayloadOrdenha(dadosOrdenha = {}, { incluirOperador = false } = {}) {
  const usuario = authService.getUsuarioAtual();
  const fazendaId = dadosOrdenha.fazendaId || usuario?.fazendaId || FAZENDA_PADRAO_ID;

  const payload = {
    fazendaId,
    animalId: dadosOrdenha.animalId,
    dataOrdenha: dadosOrdenha.dataOrdenha,
    horaOrdenha: dadosOrdenha.horaOrdenha,
    turno: normalizarTurno(dadosOrdenha.turno),
    volumeLitros:
      dadosOrdenha.volumeLitros !== undefined && dadosOrdenha.volumeLitros !== ""
        ? Number(dadosOrdenha.volumeLitros)
        : dadosOrdenha.volumeLitros,
    temperatura:
      dadosOrdenha.temperatura !== undefined &&
      dadosOrdenha.temperatura !== "" &&
      dadosOrdenha.temperatura !== null
        ? Number(dadosOrdenha.temperatura)
        : dadosOrdenha.temperatura ?? null,
    observacao: dadosOrdenha.observacao ?? "",
  };

  if (incluirOperador || dadosOrdenha.operadorId !== undefined) {
    payload.operadorId =
      dadosOrdenha.operadorId !== undefined ? dadosOrdenha.operadorId : usuario?.id || null;
  }

  return payload;
}

export const ordenhaService = {
  async listar(filtros = {}) {
    const usuario = authService.getUsuarioAtual();
    const {
      fazendaId = usuario?.fazendaId || FAZENDA_PADRAO_ID,
      animalId,
      dataInicial,
      dataFinal,
      page = 0,
      size = 20,
      sort,
    } = typeof filtros === "string" ? { fazendaId: filtros } : filtros || {};

    const params = new URLSearchParams({
      fazendaId,
      page: String(page),
      size: String(size),
    });

    if (animalId) params.set("animalId", animalId);
    if (dataInicial) params.set("dataInicial", dataInicial);
    if (dataFinal) params.set("dataFinal", dataFinal);
    if (sort) params.set("sort", sort);

    const dados = await apiFetch(`/ordenhas?${params.toString()}`);
    return Array.isArray(dados) ? dados : dados?.content || [];
  },

  async buscarPorId(id, fazendaId) {
    if (!id) {
      throw new Error("ID da ordenha é obrigatório.");
    }
    const usuario = authService.getUsuarioAtual();
    const params = new URLSearchParams({
      fazendaId: fazendaId || usuario?.fazendaId || FAZENDA_PADRAO_ID,
    });
    return apiFetch(`/ordenhas/${id}?${params.toString()}`);
  },

  async criar(dadosOrdenha) {
    const payload = normalizarPayloadOrdenha(dadosOrdenha, { incluirOperador: true });
    return apiFetch("/ordenhas", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async atualizar(id, dadosOrdenha, fazendaId) {
    if (!id) {
      throw new Error("ID da ordenha é obrigatório para atualizar.");
    }
    const usuario = authService.getUsuarioAtual();
    const fazendaAlvo =
      fazendaId || dadosOrdenha?.fazendaId || usuario?.fazendaId || FAZENDA_PADRAO_ID;

    const payload = normalizarPayloadOrdenha({
      ...dadosOrdenha,
      fazendaId: fazendaAlvo,
    });

    const params = new URLSearchParams({ fazendaId: fazendaAlvo });
    return apiFetch(`/ordenhas/${id}?${params.toString()}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  async deletar(id, fazendaId) {
    if (!id) {
      throw new Error("ID da ordenha é obrigatório para excluir.");
    }
    const usuario = authService.getUsuarioAtual();
    const params = new URLSearchParams({
      fazendaId: fazendaId || usuario?.fazendaId || FAZENDA_PADRAO_ID,
    });

    return apiFetch(`/ordenhas/${id}?${params.toString()}`, {
      method: "DELETE",
    });
  },
};