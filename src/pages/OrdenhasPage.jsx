import React, { useEffect, useState } from "react";
import { animalService } from "../services/animais";
import { ordenhaService } from "../services/ordenhas";
import { Nav } from "../components/Nav";

const FAZENDA_ID_PADRAO = "00000000-0000-0000-0000-000000000001";

function formatarHoraParaApi(horaInput) {
  if (!horaInput) return "06:30:00";
  return horaInput.length === 5 ? `${horaInput}:00` : horaInput;
}

export function OrdenhasPage() {
  const [ordenhas, setOrdenhas] = useState([]);
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erroListagem, setErroListagem] = useState("");

  const [animalId, setAnimalId] = useState("");
  const [dataOrdenha, setDataOrdenha] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [horaOrdenha, setHoraOrdenha] = useState("06:30");
  const [turno, setTurno] = useState("manha");
  const [volumeLitros, setVolumeLitros] = useState("");
  const [temperatura, setTemperatura] = useState("");
  const [observacao, setObservacao] = useState("");

  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const animalSelecionado = animais.find((a) => a.id === animalId);
  const fazendaIdAtiva = animalSelecionado?.fazendaId || FAZENDA_ID_PADRAO;

  const carregarOrdenhas = async (
    idFazenda = fazendaIdAtiva,
    idAnimal = animalId
  ) => {
    try {
      setErroListagem("");
      const dadosOrdenhas = await ordenhaService.listar({
        fazendaId: idFazenda,
        animalId: idAnimal || undefined,
      });
      setOrdenhas(Array.isArray(dadosOrdenhas) ? dadosOrdenhas : []);
    } catch (err) {
      console.error("Erro ao listar ordenhas:", err);
      setOrdenhas([]);
      setErroListagem(
        err.message || "Não foi possível carregar o histórico de ordenhas."
      );
    }
  };

  const carregarDadosIniciais = async () => {
    try {
      setLoading(true);
      const animaisLista = await animalService.listar().catch(() => []);
      const listaFormatada = Array.isArray(animaisLista) ? animaisLista : [];
      setAnimais(listaFormatada);

      const primeiroAnimalId = listaFormatada[0]?.id || "";
      const primeiraFazendaId =
        listaFormatada[0]?.fazendaId || FAZENDA_ID_PADRAO;

      if (primeiroAnimalId && !animalId) {
        setAnimalId(primeiroAnimalId);
      }

      await carregarOrdenhas(primeiraFazendaId, animalId || primeiroAnimalId);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDadosIniciais();
  }, []);

  const handleTrocarAnimal = async (novoAnimalId) => {
    setAnimalId(novoAnimalId);
    const animal = animais.find((a) => a.id === novoAnimalId);
    await carregarOrdenhas(animal?.fazendaId || FAZENDA_ID_PADRAO, novoAnimalId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });

    const payload = {
      fazendaId: fazendaIdAtiva,
      animalId,
      dataOrdenha,
      horaOrdenha: formatarHoraParaApi(horaOrdenha),
      turno,
      volumeLitros: parseFloat(volumeLitros),
      temperatura: temperatura !== "" ? parseFloat(temperatura) : null,
      operadorId: null,
      observacao: observacao.trim(),
    };

    console.log("Enviando payload para ordenhas:", payload);

    try {
      await ordenhaService.criar(payload);
      setFeedback({
        type: "success",
        message: "Ordenha registrada com sucesso!",
      });
      setVolumeLitros("");
      setTemperatura("");
      setObservacao("");
      await carregarOrdenhas(fazendaIdAtiva, animalId);
    } catch (err) {
      console.error("Erro retornado pela API:", err);
      setFeedback({
        type: "error",
        message: err.message || "Erro ao registrar ordenha.",
      });
    }
  };

  const handleDeletar = async (id) => {
    if (confirm("Deseja realmente excluir este registro de ordenha?")) {
      try {
        await ordenhaService.deletar(id);
        await carregarOrdenhas(fazendaIdAtiva, animalId);
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const obterAnimalInfo = (ordenha) => {
    const idBusca =
      ordenha?.animalId ||
      (typeof ordenha?.animal === "object"
        ? ordenha.animal?.id
        : ordenha?.animal);

    if (!idBusca) return "Animal desconhecido";
    const animalEncontrado = animais.find((a) => a.id === idBusca);
    if (animalEncontrado) {
      return `${animalEncontrado.nome} (Brinco: ${animalEncontrado.brinco})`;
    }
    return `ID: ${idBusca}`;
  };

  const obterLitros = (ordenha) => {
    return ordenha?.volumeLitros ?? ordenha?.litros ?? "-";
  };

  const obterData = (ordenha) => {
    return ordenha?.dataOrdenha ?? ordenha?.data ?? "-";
  };

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 pb-12">
      <Nav />

      <div className="max-w-6xl mx-auto px-6 space-y-8">
        <div className="bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] p-6 rounded-xl">
          <h2 className="text-lg font-black text-zinc-900 mb-4">
            Registrar Nova Ordenha
          </h2>

          {feedback.message && (
            <div
              className={`mb-6 p-4 border-2 border-zinc-900 rounded-lg font-bold text-sm ${
                feedback.type === "success"
                  ? "bg-emerald-100 text-emerald-900"
                  : "bg-rose-100 text-rose-900"
              }`}
            >
              {feedback.message}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Animal
              </label>
              <select
                value={animalId}
                onChange={(e) => handleTrocarAnimal(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg bg-white font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              >
                {animais.length === 0 ? (
                  <option value="">Nenhum animal cadastrado</option>
                ) : (
                  animais.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nome} (Brinco: {a.brinco})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Data da Ordenha
              </label>
              <input
                type="date"
                value={dataOrdenha}
                onChange={(e) => setDataOrdenha(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Hora da Ordenha
              </label>
              <input
                type="time"
                step="1"
                value={horaOrdenha}
                onChange={(e) => setHoraOrdenha(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Turno
              </label>
              <select
                value={turno}
                onChange={(e) => setTurno(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg bg-white font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="manha">Manhã</option>
                <option value="tarde">Tarde</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Volume (Litros)
              </label>
              <input
                type="number"
                step="0.1"
                value={volumeLitros}
                onChange={(e) => setVolumeLitros(e.target.value)}
                placeholder="Ex: 15.4"
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Temperatura (°C)
              </label>
              <input
                type="number"
                step="0.1"
                value={temperatura}
                onChange={(e) => setTemperatura(e.target.value)}
                placeholder="Ex: 36"
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Observação
              </label>
              <input
                type="text"
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
                placeholder="Ex: produção normal"
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-3 pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
              >
                + Salvar Registro de Ordenha
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] p-6 rounded-xl">
          <h2 className="text-lg font-black text-zinc-900 mb-4">
            Histórico de Leite Coletado
          </h2>

          {erroListagem && (
            <div className="mb-4 p-4 bg-rose-50 border-2 border-zinc-900 rounded-lg text-rose-800 text-sm font-bold">
              {erroListagem}
            </div>
          )}

          {loading ? (
            <p className="text-zinc-600 font-medium">Carregando histórico...</p>
          ) : ordenhas.length === 0 ? (
            <p className="text-zinc-500 italic">
              Nenhum registro de ordenha encontrado.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-zinc-900 text-left bg-zinc-50">
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Data
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Hora
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Animal
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Turno
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Volume
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Temp
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700">
                      Observação
                    </th>
                    <th className="p-3 font-bold text-xs uppercase text-zinc-700 text-right">
                      Ação
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ordenhas.map((o) => (
                    <tr
                      key={o.id}
                      className="border-b border-zinc-200 hover:bg-zinc-50"
                    >
                      <td className="p-3 font-medium text-sm text-zinc-900">
                        {obterData(o)}
                      </td>
                      <td className="p-3 font-medium text-sm text-zinc-700">
                        {o.horaOrdenha || "-"}
                      </td>
                      <td className="p-3 font-medium text-sm text-zinc-900">
                        {obterAnimalInfo(o)}
                      </td>
                      <td className="p-3 font-bold text-sm text-zinc-700 capitalize">
                        {o.turno}
                      </td>
                      <td className="p-3 font-black text-sm text-emerald-700">
                        {obterLitros(o)} L
                      </td>
                      <td className="p-3 text-sm text-zinc-600">
                        {o.temperatura !== null && o.temperatura !== undefined
                          ? `${o.temperatura} °C`
                          : "-"}
                      </td>
                      <td className="p-3 text-sm text-zinc-500 italic">
                        {o.observacao || "-"}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeletar(o.id)}
                          className="px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 border-2 border-zinc-900 rounded shadow-[2px_2px_0px_0px_#18181b] active:shadow-none transition-all cursor-pointer"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
