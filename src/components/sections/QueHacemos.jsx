import React from 'react';

export const QueHacemos = () => {
  const items = [
    { num: "01", text: "Estrategia de marca" },
    { num: "02", text: "Contenido cinematográfico" },
    { num: "03", text: "Gestión de redes sociales" },
    { num: "04", text: "Branding & Identidad" },
    { num: "05", text: "Producción audiovisual" },
  ];

  return (
    <section className="bg-miro-light text-miro-dark min-h-screen w-full flex flex-col md:flex-row relative overflow-hidden border-b border-neutral-200">
      
      {/* Lado Izquierdo: Gráfico/Marca de agua sutil (Invertido) */}
      <div className="flex-1 min-h-[30vh] md:min-h-screen relative flex items-center justify-center">
        {/* Círculo gigante decorativo que se corta a la izquierda */}
        <div className="absolute left-[-20%] w-[120%] h-[120%] opacity-5 pointer-events-none text-miro-dark flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M180 20H80C46.86 20 20 46.86 20 80V180H120C153.14 180 180 153.14 180 120V20Z" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Lado Derecho: Contenido principal y Lista con alineación derecha */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 z-10 md:pl-12">
        <span className="text-miro-orange font-heading uppercase tracking-widest text-xs font-bold block mb-6">
          // QUÉ HACEMOS
        </span>
        
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl uppercase leading-[0.95] tracking-tighter font-bold max-w-xl mb-6">
          No hacemos marcas <br />
          que encajen. <br />
          Creamos marcas <br />
          que destacan.
        </h2>
        
        <p className="font-body text-miro-dark/70 text-base md:text-lg max-w-md mb-12 leading-relaxed">
          Estrategia, creatividad y contenido audiovisual para conectar tu marca con las personas correctas.
        </p>

        {/* Lista numerada adaptada al fondo claro */}
        <div className="flex flex-col max-w-md border-t border-neutral-300">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center gap-6 py-4 border-b border-neutral-300 hover:bg-neutral-200/40 transition-colors px-2 group"
            >
              <span className="font-heading text-miro-orange font-bold text-sm tracking-wider">
                {item.num}
              </span>
              <span className="font-body text-sm md:text-base font-medium tracking-wide group-hover:translate-x-2 transition-transform duration-300">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};