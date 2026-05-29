import React from 'react';

export const Filosofia = () => {
  const pilares = [
    {
      title: "Propósito",
      desc: "Cada proyecto comienza con un propósito claro y una estrategia definida.",
      // Icono: Mira / Target
      icon: (
        <svg className="w-6 h-6 text-miro-orange" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      )
    },
    {
      title: "Creatividad",
      desc: "Contamos historias que conectan, emocionan y posicionan tu marca.",
      // Icono: Ojo / Mirada
      icon: (
        <svg className="w-6 h-6 text-miro-orange" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    },
    {
      title: "Resultados",
      desc: "Nos enfocamos en lo que importa: impacto real y crecimiento sostenible.",
      // Icono: Barras de gráfico
      icon: (
        <svg className="w-6 h-6 text-miro-orange" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" />
        </svg>
      )
    }
  ];

  return (
    <section className="bg-miro-dark text-miro-light py-24 px-8 md:px-16 lg:px-24 w-full flex flex-col lg:flex-row items-center gap-16 border-b border-neutral-900">
      
      {/* Título Masivo Izquierdo */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <span className="text-miro-orange font-heading uppercase tracking-widest text-xs font-bold block mb-6">
          // NUESTRA FILOSOFÍA
        </span>
        <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tighter font-bold mb-4">
          Mirada <br /> Cinematográfica<span className="text-miro-orange">.</span>
        </h2>
        <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tighter font-bold">
          Resultados <br /> Estratégicos<span className="text-miro-orange">.</span>
        </h2>
      </div>

      {/* Columnas de Pilares Derecha */}
      <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-12 lg:border-l lg:border-neutral-800 lg:pl-16">
        {pilares.map((pilar, index) => (
          <div key={index} className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              {pilar.icon}
              <h3 className="font-heading text-lg uppercase font-bold tracking-wider">
                {pilar.title}
              </h3>
            </div>
            <p className="font-body text-neutral-400 text-sm leading-relaxed max-w-xs">
              {pilar.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
};