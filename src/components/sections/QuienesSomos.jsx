import React from 'react';

export const QuienesSomos = () => {
  return (
    <section className="bg-miro-dark text-miro-light min-h-[80vh] w-full flex flex-col md:flex-row relative overflow-hidden py-24 px-8 md:px-16 lg:px-24 border-b border-neutral-900">
      
      {/* Lado Izquierdo: Bloque de Texto (Alineado a la izquierda) */}
      <div className="flex-1 flex flex-col justify-center z-10 md:pr-12">
        <span className="text-miro-orange font-heading uppercase tracking-widest text-xs font-bold block mb-6">
          // QUIÉNES SOMOS
        </span>
        
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl uppercase leading-[0.95] tracking-tighter font-bold max-w-xl mb-8">
          Somos una agencia creativa con mirada cinematográfica y enfoque estratégico.
        </h2>
        
        <p className="font-body text-neutral-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
          Ayudamos a marcas y negocios a construir su identidad, comunicar con propósito y lograr resultados reales a través de contenido que genera impacto.
        </p>

        <a 
          href="#nosotros" 
          className="font-body font-bold uppercase text-xs tracking-widest border-b-2 border-miro-light pb-1 w-fit hover:text-miro-orange hover:border-miro-orange transition-all duration-300"
        >
          Conocer más sobre nosotros &nbsp; →
        </a>
      </div>

      {/* Lado Derecho: Marca de agua geométrica en el fondo oscuro */}
      <div className="flex-1 relative hidden md:flex items-center justify-center">
        <div className="absolute right-[-20%] w-[140%] h-[140%] opacity-5 pointer-events-none text-white">
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="100" cy="100" r="80" />
            <circle cx="100" cy="100" r="60" />
            <circle cx="100" cy="100" r="40" />
          </svg>
        </div>
      </div>

    </section>
  );
};