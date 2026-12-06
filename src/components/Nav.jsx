import { Link, useLocation, useNavigate } from "react-router-dom";
// Ajuste o caminho do import do seu componente Logo:
import { Logo } from "./Logo"; 

export function Nav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b-2 border-zinc-900 px-6 py-4 mb-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        
        {/* Logo clicável */}
        <div 
          onClick={() => navigate("/animais")} 
          className="cursor-pointer inline-flex items-center"
        >
          <Logo size="lg" />
        </div>
        
        {/* Links de Navegação */}
        <div className="flex flex-wrap gap-3">
          <Link 
            to="/animais" 
            className={`px-4 py-2 font-bold text-sm border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] transition-all ${
              location.pathname === "/animais" 
                ? "bg-emerald-600 text-white" 
                : "bg-white text-zinc-900 hover:bg-zinc-50"
            }`}
          >
            Animais
          </Link>

          <Link 
            to="/ordenhas" 
            className={`px-4 py-2 font-bold text-sm border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] transition-all ${
              location.pathname === "/ordenhas" 
                ? "bg-emerald-600 text-white" 
                : "bg-white text-zinc-900 hover:bg-zinc-50"
            }`}
          >
            Ordenhas
          </Link>
          <Link
            to="/camera"
            className={`px-4 py-2 font-bold text-sm border-2 border-zinc-900 rounded-lg shadow-[2px_2px_0px_0px_#18181b] transition-all ${
              location.pathname === "/camera"
                ? "bg-emerald-600 text-white"
                : "bg-white text-zinc-900 hover:bg-zinc-50"
            }`}
          >
            Câmera
          </Link>
        </div>

      </div>
    </nav>
  );
}