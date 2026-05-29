import React from 'react';
import { MiroGraphic } from './MiroGraphic.jsx';

export const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row min-h-screen w-full">
      
      {/* Lado Izquierdo: Textos y CTAs */}
      <div className="flex-1 bg-miro-light flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20">
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-miro-dark uppercase tracking-tighter mb-8 font-bold">
          Dirección <br />
          Estratégica + <br />
          Contenido <br />
          Cinematográfico<span className="text-miro-orange">.</span>
        </h1>
        
        <p className="font-body text-lg md:text-xl text-miro-dark/80 max-w-md mb-12">
          Creamos marcas que se ven y venden mejor.
        </p>

        <div className="flex flex-wrap items-center gap-8">
          <button className="bg-miro-orange text-white font-bold px-8 py-4 uppercase text-sm tracking-widest hover:brightness-110 transition-all flex items-center gap-2">
            Hablemos <span>→</span>
          </button>
          
          <button className="font-bold uppercase text-sm tracking-widest border-b-2 border-miro-dark pb-1 hover:text-miro-orange hover:border-miro-orange transition-all flex items-center gap-2">
            Ver servicios <span>→</span>
          </button>
        </div>
      </div>

      {/* Lado Derecho: Fondo Naranja + SVG Negro */}
      <div className="flex-1 bg-miro-orange flex items-center justify-center p-12 md:p-24 relative overflow-hidden">
        <MiroGraphic className="w-full max-w-lg text-miro-dark z-10" />
        
        {/* Marca de agua decorativa de fondo */}
        <div className="absolute -bottom-10 -right-10 text-miro-dark/5 font-heading text-[12rem] select-none font-bold">
          MIRO
        </div>
      </div>

    </section>
  );
};