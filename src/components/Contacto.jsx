import React from 'react';

export const Contacto = () => {
  return (
    <section className="bg-miro-orange text-miro-dark min-h-[60vh] w-full flex flex-col md:flex-row justify-between items-center px-8 md:px-16 lg:px-24 py-20 relative overflow-hidden">
      
      {/* Contenido Izquierda: Frase masiva tipográfica */}
      <div className="flex-1 z-10 mb-12 md:mb-0">
        <span className="text-miro-dark font-heading uppercase tracking-widest text-xs font-bold block mb-4">
          // ¿TIENES UN PROYECTO?
        </span>
        <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.85] tracking-tighter font-bold max-w-2xl">
          Hagamos <br /> algo que <br /> sea inevitable<span className="text-miro-light">.</span>
        </h2>
      </div>

      {/* Contenido Derecha: Explicativo y botón brutalista */}
      <div className="flex-1 w-full max-w-md z-10 flex flex-col gap-8 md:pl-12">
        <p className="font-body text-miro-dark text-lg md:text-xl font-medium leading-relaxed">
          Buscamos marcas valientes dispuestas a romper el molde. Si eres una de ellas, nuestro equipo está listo para empezar.
        </p>
        
        <a 
          href="mailto:hola@miro.agency"
          className="bg-miro-dark text-white font-heading font-bold uppercase text-sm tracking-widest px-8 py-5 flex items-center justify-between group hover:bg-neutral-900 transition-colors duration-300 shadow-2xl"
        >
          Iniciar conversación 
          <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
        </a>
      </div>

      {/* Marca de agua orgánica en la esquina inferior */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-miro-dark opacity-5 rounded-full pointer-events-none"></div>
      
    </section>
  );
};