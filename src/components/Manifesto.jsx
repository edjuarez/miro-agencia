import React from 'react';

export const Manifesto = () => {
  return (
    <section className="bg-miro-dark text-miro-light py-24 md:py-36 px-8 md:px-16 lg:px-24 flex items-center min-h-[70vh] border-y border-neutral-800">
      <div className="max-w-5xl">
        <span className="text-miro-orange font-heading uppercase tracking-widest text-xs font-bold block mb-6">
          // NUESTRA VISIÓN
        </span>
        
        <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl uppercase leading-[1.05] tracking-tighter font-bold">
          No creamos marcas para que <span className="text-neutral-500 line-through decoration-miro-orange decoration-4">encajen</span> en el ruido actual. <br />
          Diseñamos identidades que <span className="text-miro-orange">rompen el molde</span> y exigen atención inmediata.
        </h2>
        
        <p className="font-body text-neutral-400 text-lg md:text-xl max-w-2xl mt-10 leading-relaxed">
          Combinamos la precisión analítica del marketing moderno con la fuerza visual de la narrativa cinematográfica. El resultado es inevitable: marcas memorables.
        </p>
      </div>
    </section>
  );
};