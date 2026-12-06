import React, { useEffect, useState } from "react";
import { animalService } from "../services/animais";
import { authService, ROLES } from "../services/auth";
import { FAZENDA_PADRAO_ID } from "../services/api";
import { Nav } from "../components/Nav";

export function AnimaisPage() {
  const usuario = authService.getUsuarioAtual();
  const podeCriar = authService.temPermissao([
    ROLES.ADMIN,
    ROLES.FAZENDEIRO,
    ROLES.VETERINARIO,
  ]);
  const podeExcluir = authService.temPermissao([
    ROLES.ADMIN,
    ROLES.FAZENDEIRO,
  ]);

  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [feedback, setFeedback] = useState("");
  const [animalParaExcluir, setAnimalParaExcluir] = useState(null);

  const [nome, setNome] = useState("");
  const [brinco, setBrinco] = useState("");
  const [raca, setRaca] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [sexo, setSexo] = useState("femea");
  const [status, setStatus] = useState("em_lactacao");

  const carregarAnimais = async () => {
    try {
      setLoading(true);
      setErro("");
      const dados = await animalService.listar();
      setAnimais(Array.isArray(dados) ? dados : []);
    } catch (err) {
      setErro(err?.message || "Erro ao carregar animais.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarAnimais();
  }, []);

  const handleCadastrar = async (e) => {
    e.preventDefault();
    if (!podeCriar) {
      setErro("Seu perfil não possui permissão para cadastrar animais.");
      return;
    }

    try {
      setSalvando(true);
      setErro("");
      setFeedback("");

      const payload = {
        fazendaId: usuario?.fazendaId || FAZENDA_PADRAO_ID,
        nome: nome.trim(),
        brinco: brinco.trim(),
        raca: raca.trim(),
        dataNascimento: dataNascimento || undefined,
        sexo,
        status,
        fotoUrl: "",
      };

      await animalService.criar(payload);

      setNome("");
      setBrinco("");
      setRaca("");
      setDataNascimento("");
      setSexo("femea");
      setStatus("em_lactacao");
      setFeedback("Animal cadastrado com sucesso!");
      await carregarAnimais();
    } catch (err) {
      setErro(err?.message || "Erro ao cadastrar animal.");
    } finally {
      setSalvando(false);
    }
  };

  const confirmarExclusao = async () => {
    if (!animalParaExcluir) return;
    if (!podeExcluir) {
      setErro("Seu perfil não possui permissão para excluir animais.");
      setAnimalParaExcluir(null);
      return;
    }

    try {
      setErro("");
      setFeedback("");
      await animalService.deletar(animalParaExcluir.id);
      setAnimalParaExcluir(null);
      setFeedback("Animal removido com sucesso!");
      await carregarAnimais();
    } catch (err) {
      setErro(err?.message || "Erro ao remover o animal.");
      setAnimalParaExcluir(null);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 pb-12">
      <Nav />

      <div className="max-w-6xl mx-auto px-6 space-y-6">
        {erro && (
          <div className="p-3.5 bg-rose-50 border-2 border-zinc-900 rounded-lg text-rose-700 text-xs font-bold shadow-[2px_2px_0px_0px_#18181b]">
            {erro}
          </div>
        )}

        {feedback && (
          <div className="p-3.5 bg-emerald-50 border-2 border-zinc-900 rounded-lg text-emerald-800 text-xs font-bold shadow-[2px_2px_0px_0px_#18181b]">
            {feedback}
          </div>
        )}

        {podeCriar && (
          <form
            onSubmit={handleCadastrar}
            className="bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] p-6 rounded-xl grid grid-cols-1 md:grid-cols-7 gap-4 items-end"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Nome
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Mimosa"
                required
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Brinco
              </label>
              <input
                type="text"
                value={brinco}
                onChange={(e) => setBrinco(e.target.value)}
                placeholder="Ex: BR-1024"
                required
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Raça
              </label>
              <input
                type="text"
                value={raca}
                onChange={(e) => setRaca(e.target.value)}
                placeholder="Ex: Holandesa"
                required
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Nascimento
              </label>
              <input
                type="date"
                value={dataNascimento}
                onChange={(e) => setDataNascimento(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Sexo
              </label>
              <select
                value={sexo}
                onChange={(e) => setSexo(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              >
                <option value="femea">Fêmea</option>
                <option value="macho">Macho</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border-2 border-zinc-900 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              >
                <option value="cadastrado">Cadastrado</option>
                <option value="em_lactacao">Em Lactação</option>
                <option value="gestante">Gestante</option>
                <option value="seca">Seca</option>
                <option value="vendido">Vendido</option>
                <option value="morto">Morto</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={salvando}
              className="py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-400 text-white font-bold border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {salvando ? "Salvando..." : "+ Cadastrar"}
            </button>
          </form>
        )}

        {loading ? (
          <p className="text-zinc-600 font-medium">Carregando animais...</p>
        ) : animais.length === 0 ? (
          <p className="text-zinc-500 italic">Nenhum animal cadastrado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {animais.map((animal) => (
              <div
                key={animal.id}
                className="bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] p-5 rounded-xl flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-lg font-black text-zinc-900">
                      {animal.nome}
                    </h3>
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold border-2 border-zinc-900 rounded">
                      Brinco: {animal.brinco}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 mt-1">
                    Raça: {animal.raca}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    Sexo: {animal.sexo}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mt-2">
                    Status: {animal.status}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t-2 border-zinc-100">
                  <span className="text-xs text-zinc-400 font-mono truncate max-w-[180px]">
                    ID: {animal.id}
                  </span>

                  {podeExcluir && (
                    <button
                      type="button"
                      onClick={() => setAnimalParaExcluir(animal)}
                      className="px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] active:shadow-none transition-all cursor-pointer"
                    >
                      Excluir
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {animalParaExcluir && (
        <div className="fixed inset-0 z-50 bg-zinc-950/50 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-zinc-900 shadow-[6px_6px_0px_0px_#18181b] rounded-xl max-w-md w-full p-6 space-y-4">
            <h2 className="text-lg font-black text-zinc-900">
              Confirmar exclusão
            </h2>
            <p className="text-sm text-zinc-600">
              Deseja realmente remover o animal{" "}
              <span className="font-bold text-zinc-900">
                {animalParaExcluir.nome}
              </span>{" "}
              (Brinco: {animalParaExcluir.brinco})?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAnimalParaExcluir(null)}
                className="px-4 py-2 text-xs font-bold bg-white hover:bg-zinc-100 text-zinc-900 border-2 border-zinc-900 rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmarExclusao}
                className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] cursor-pointer"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}