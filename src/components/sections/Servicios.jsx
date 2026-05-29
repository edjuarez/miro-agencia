import React, { useState } from 'react';

export const Servicios = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const listaServicios = [
    { num: "01", title: "Estrategia de marca", content: "Modelado de negocio, posicionamiento de mercado, arquetipos e identidad de marca integral." },
    { num: "02", title: "Contenido cinematográfico", content: "Guionización, dirección de fotografía, rodaje de alta gama y postproducción con narrativa de cine." },
    { num: "03", title: "Gestión de redes sociales", content: "Planificación de contenido, curación visual estricta, optimización de algoritmos y community management." },
    { num: "04", title: "Branding & Identidad", content: "Sistemas visuales completos, manuales de marca, tipografías personalizadas y diseño de assets digitales." },
    { num: "05", title: "Producción audiovisual", content: "Comerciales, videoclips, reels de alto impacto y cobertura premium de eventos de marca." },
  ];

  return (
    <section className="bg-miro-light text-miro-dark py-24 px-8 md:px-16 lg:px-24 w-full flex flex-col md:flex-row relative overflow-hidden">
      
      {/* Marca de agua izquierda */}
      <div className="flex-1 relative hidden md:flex items-center">
        <div className="absolute left-[-30%] w-[130%] h-[130%] opacity-10 pointer-events-none text-neutral-400">
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.5">
            <circle cx="100" cy="100" r="70" />
            <circle cx="100" cy="100" r="50" />
          </svg>
        </div>
      </div>

      {/* Lista Acordeón Derecha */}
      <div className="flex-1 w-full z-10 flex flex-col justify-center">
        <span className="text-miro-orange font-heading uppercase tracking-widest text-xs font-bold block mb-8">
          SERVICIOS
        </span>

        <div className="border-t border-miro-dark/20 w-full">
          {listaServicios.map((svc, index) => {
            const isOpen = activeIndex === index;
            return (
              <div key={index} className="border-b border-miro-dark/20 w-full">
                <button
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full flex justify-between items-center py-6 text-left group transition-colors duration-300"
                >
                  <div className="flex items-center gap-6 md:gap-8">
                    <span className="font-heading text-sm font-bold text-miro-dark/40 group-hover:text-miro-orange transition-colors">
                      {svc.num}
                    </span>
                    <h3 className="font-heading text-lg md:text-xl lg:text-2xl uppercase font-bold tracking-tight">
                      {svc.title}
                    </h3>
                  </div>
                  <span className={`text-xl font-light transform transition-transform duration-300 ${isOpen ? 'rotate-45 text-miro-orange' : ''}`}>
                    +
                  </span>
                </button>

                {/* Contenido desplegable con animación */}
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                  <p className="font-body text-miro-dark/70 text-sm md:text-base pl-12 md:pl-14 max-w-xl">
                    {svc.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
};