import React from 'react';
import { Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { AnimaisPage } from './pages/AnimaisPage';
import { OrdenhasPage } from './pages/OrdenhasPage'; 
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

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
        </Routes>
      </main>
    </div>
  );
}