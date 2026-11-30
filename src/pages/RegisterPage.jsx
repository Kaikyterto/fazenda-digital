import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// Ajuste o import conforme o serviço de autenticação do seu projeto
// import { authService } from "../services/auth";

export function RegisterPage({ onRegisterSuccess }) {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [nomeFazenda, setNomeFazenda] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErro("");

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem. Verifique e tente novamente.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        nome,
        nomeFazenda,
        email,
        senha,
      };

      console.log("Cadastrando produtor:", payload);

      // Exemplo de integração com o seu backend:
      // const response = await authService.register(payload);
      // if (onRegisterSuccess) onRegisterSuccess(response);

      // Simulação de resposta (remova ao conectar sua API)
      await new Promise((resolve) => setTimeout(resolve, 600));
      
      if (onRegisterSuccess) {
        onRegisterSuccess({ nome, email });
      } else {
        navigate("/login");
      }
    } catch (err) {
      console.error("Erro ao criar conta:", err);
      const mensagemErro =
        err.response?.data?.message ||
        err.message ||
        "Não foi possível concluir o cadastro. Tente novamente.";
      setErro(mensagemErro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Cabeçalho */}
        <div className="text-center space-y-2">

          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
            Criar Conta
          </h1>
          <p className="text-sm text-zinc-600 font-medium">
            Cadastre sua fazenda para começar o controle do rebanho e ordenhas.
          </p>
        </div>

        {/* Card de Cadastro */}
        <form
          onSubmit={handleRegister}
          className="bg-white border-2 border-zinc-900 shadow-[6px_6px_0px_0px_#18181b] p-8 rounded-xl space-y-4"
        >
          {erro && (
            <div className="p-3 bg-rose-50 border-2 border-zinc-900 rounded-lg text-rose-700 text-xs font-bold shadow-[2px_2px_0px_0px_#18181b]">
              {erro}
            </div>
          )}

          <div>
            <label
              htmlFor="nome"
              className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
            >
              Seu Nome
            </label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: João da Silva"
              required
              className="w-full px-3.5 py-2.5 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-zinc-900 placeholder:text-zinc-400"
            />
          </div>

          <div>
            <label
              htmlFor="nomeFazenda"
              className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
            >
              Nome da Fazenda
            </label>
            <input
              id="nomeFazenda"
              type="text"
              value={nomeFazenda}
              onChange={(e) => setNomeFazenda(e.target.value)}
              placeholder="Ex: Fazenda Boa Vista"
              required
              className="w-full px-3.5 py-2.5 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-zinc-900 placeholder:text-zinc-400"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="produtor@fazenda.com.br"
              required
              className="w-full px-3.5 py-2.5 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-zinc-900 placeholder:text-zinc-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="senha"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
              >
                Senha
              </label>
              <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3.5 py-2.5 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-zinc-900 placeholder:text-zinc-400"
              />
            </div>

            <div>
              <label
                htmlFor="confirmarSenha"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
              >
                Confirmar Senha
              </label>
              <input
                id="confirmarSenha"
                type="password"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3.5 py-2.5 border-2 border-zinc-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-zinc-900 placeholder:text-zinc-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-400 text-white font-black uppercase tracking-wider text-sm border-2 border-zinc-900 rounded-lg shadow-[3px_3px_0px_0px_#18181b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            {loading ? "Cadastrando..." : "Finalizar Cadastro"}
          </button>
        </form>

        {/* Link para Login */}
        <p className="text-center text-xs font-medium text-zinc-600">
          Já possui uma conta?{" "}
          <Link
            to="/login"
            className="font-bold text-emerald-700 hover:underline"
          >
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  );
}