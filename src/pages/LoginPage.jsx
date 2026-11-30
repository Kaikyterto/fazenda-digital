import React, { useState } from "react";
import { Link } from "react-router-dom";
// Ajuste o import conforme o serviço de autenticação do seu projeto
// import { authService } from "../services/auth";

export function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro("");
    setLoading(true);

    try {
      const payload = { email, senha };
      console.log("Autenticando usuário:", payload);

      // Exemplo de integração com o seu backend:
      // const response = await authService.login(payload);
      // if (onLoginSuccess) onLoginSuccess(response);

      // Simulação de resposta (remova ao conectar sua API)
      await new Promise((resolve) => setTimeout(resolve, 600));
      if (onLoginSuccess) onLoginSuccess({ email });
    } catch (err) {
      console.error("Erro ao realizar login:", err);
      const mensagemErro =
        err.response?.data?.message ||
        err.message ||
        "Credenciais inválidas. Verifique seu e-mail e senha.";
      setErro(mensagemErro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Cabeçalho / Identidade do Sistema */}
        <div className="text-center space-y-2">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-wider border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b]">
            Gestão Agropecuária
          </span>
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
            Acessar Fazenda
          </h1>
          <p className="text-sm text-zinc-600 font-medium">
            Entre com suas credenciais para gerenciar o rebanho.
          </p>
        </div>

        {/* Card de Login */}
        <form
          onSubmit={handleLogin}
          className="bg-white border-2 border-zinc-900 shadow-[6px_6px_0px_0px_#18181b] p-8 rounded-xl space-y-5"
        >
          {erro && (
            <div className="p-3 bg-rose-50 border-2 border-zinc-900 rounded-lg text-rose-700 text-xs font-bold shadow-[2px_2px_0px_0px_#18181b]">
              {erro}
            </div>
          )}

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

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="senha"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-700"
              >
                Senha
              </label>
              <a
                href="#recuperar-senha"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Fluxo de recuperação de senha");
                }}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                Esqueceu a senha?
              </a>
            </div>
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

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 border-2 border-zinc-900 rounded cursor-pointer"
              />
              <span className="text-xs font-bold text-zinc-700">
                Manter conectado
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-400 text-white font-black uppercase tracking-wider text-sm border-2 border-zinc-900 rounded-lg shadow-[3px_3px_0px_0px_#18181b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            {loading ? "Entrando..." : "Entrar no Sistema"}
          </button>

          <div className="pt-3 border-t-2 border-zinc-100 text-center space-y-2.5">
            <p className="text-xs font-medium text-zinc-600">
              Ainda não possui uma conta?
            </p>
            <Link
              to="/cadastro"
              className="w-full py-2.5 bg-white hover:bg-zinc-50 text-zinc-900 font-black uppercase tracking-wider text-xs border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center"
            >
              Criar conta
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}