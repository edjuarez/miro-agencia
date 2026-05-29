import React from 'react';
import { Hero } from "./components/Hero.jsx";
import { Manifesto } from './components/Manifesto.jsx';
import { Services } from './components/Services.js';
import { QuienesSomos } from './components/sections/quienessomos.jsx';
import { QueHacemos } from './components/sections/quehacemos.jsx';
import { Filosofia } from './components/sections/filosofia.jsx';
import { Servicios } from './components/sections/servicios.jsx';
import { Contacto } from './components/Contacto.jsx';
import { Footer } from './components/Footer.jsx';

function App() {
  return (
    <main className="relative min-h-screen">
      {/* Navbar Minimalista */}
      <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 py-8">
        <div className="font-heading text-3xl font-bold tracking-tighter text-miro-dark">MIRO</div>
        <div className="hidden md:flex gap-8 font-body font-bold uppercase text-xs tracking-widest items-center">
          <a href="#" className="hover:text-miro-orange transition-colors">Inicio</a>
          <a href="#" className="hover:text-miro-orange transition-colors">Qué hacemos</a>
          <a href="#" className="hover:text-miro-orange transition-colors">Quiénes somos</a>
          <a href="#" className="hover:text-miro-orange transition-colors">Contacto</a>
          <button className="bg-miro-dark text-white px-5 py-2.5 hover:bg-miro-orange transition-colors">Hablemos</button>
        </div>
      </nav>

      {/* Sección Inicial */}
      <Hero />
      <QuienesSomos />
      <QueHacemos />
      <Filosofia />
      <Servicios />
      <Contacto />
      <Footer />
      {/* <Manifesto />
      <Services /> */}
    </main>
  );
}

export default App;