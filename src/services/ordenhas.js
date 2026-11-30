const API_BASE_URL = "https://fazenda-digital-api.onrender.com/api/v1";
export const FAZENDA_ID_PADRAO = "00000000-0000-0000-0000-000000000001";

export const ordenhaService = {
  async listar(filtros = {}) {
    const {
      fazendaId = FAZENDA_ID_PADRAO,
      animalId,
      dataInicial,
      dataFinal,
      page = 0,
      size = 20,
    } = typeof filtros === "string" ? { fazendaId: filtros } : filtros || {};

    const url = new URL(`${API_BASE_URL}/ordenhas`);
    url.searchParams.set("fazendaId", fazendaId);
    url.searchParams.set("page", page);
    url.searchParams.set("size", size);

    if (animalId) url.searchParams.set("animalId", animalId);
    if (dataInicial) url.searchParams.set("dataInicial", dataInicial);
    if (dataFinal) url.searchParams.set("dataFinal", dataFinal);

    const res = await fetch(url.toString());
    if (!res.ok) {
      const erroJson = await res.json().catch(() => ({}));
      throw new Error(erroJson.message || "Erro ao buscar histórico de ordenhas.");
    }

    const dados = await res.json();
    return Array.isArray(dados) ? dados : dados.content || [];
  },

  async criar(dadosOrdenha) {
    const res = await fetch(`${API_BASE_URL}/ordenhas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dadosOrdenha),
    });

    if (res.status === 201) {
      return res.json().catch(() => ({}));
    }

    const erroJson = await res.json().catch(() => ({}));

    if (res.status === 400) {
      throw new Error(
        erroJson.message ||
          "Dados inválidos. Verifique a quantidade em litros ou o turno."
      );
    }

    if (res.status === 409) {
      throw new Error(
        erroJson.message ||
          "Já existe uma ordenha registrada para este animal na mesma data e turno."
      );
    }

    throw new Error(erroJson.message || "Erro ao registrar a ordenha.");
  },

  async deletar(id, fazendaId = FAZENDA_ID_PADRAO) {
    const url = new URL(`${API_BASE_URL}/ordenhas/${id}`);
    url.searchParams.set("fazendaId", fazendaId);

    const res = await fetch(url.toString(), {
      method: "DELETE",
    });

    if (!res.ok) {
      const erroJson = await res.json().catch(() => ({}));
      throw new Error(erroJson.message || "Erro ao excluir o registro de ordenha.");
    }
  },
};