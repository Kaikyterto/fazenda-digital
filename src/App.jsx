import { Routes, Route } from 'react-router-dom';
import { AnimaisPage } from './pages/AnimaisPage';
import { OrdenhasPage } from './pages/OrdenhasPage'; 
import { LoginPage } from './pages/LoginPage';
import { CameraPage } from './pages/CameraPage';
import { RegisterPage } from './pages/RegisterPage';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 pb-12">

      {/* Definição das Rotas */}
      <main>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<RegisterPage />} />
          <Route path="/animais" element={<AnimaisPage />} />
          <Route path="/ordenhas" element={<OrdenhasPage />} />
          <Route path="/camera" element={<CameraPage />} />
        </Routes>
      </main>
    </div>
  );
}