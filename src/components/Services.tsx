import React from 'react';

const servicesData = [
  {
    number: "01",
    title: "Propósito",
    description: "Definimos el norte estratégico de tu negocio. Si no sabes a dónde vas, el contenido cinematográfico solo será ruido estético.",
    // Icono de mira telescópica / objetivo
    icon: (
      <svg className="w-8 h-8 text-miro-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
        <circle cx="12" cy="12" r="3" strokeWidth="2"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2v3m0 14v3M2 12h3m14 0h3" />
      </svg>
    )
  },
  {
    number: "02",
    title: "Creatividad",
    description: "Producción audiovisual de nivel premium. Guión, dirección y postproducción con la textura y el ritmo de la pantalla grande.",
    // Icono de claqueta / película
    icon: (
      <svg className="w-8 h-8 text-miro-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h18M3 16h18M3 12h18M3 4h18M3 20h18" />
      </svg>
    )
  },
  {
    number: "03",
    title: "Resultados",
    description: "Estrategias de distribución optimizadas para plataformas digitales. Hacemos que la inversión se traduzca en conversión real.",
    // Icono de gráfico analítico
    icon: (
      <svg className="w-8 h-8 text-miro-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    )
  }
];

export const Services = () => {
  return (
    <section className="bg-miro-light text-miro-dark py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
        <div>
          <span className="text-miro-orange font-heading uppercase tracking-widest text-xs font-bold block mb-4">
            // QUÉ HACEMOS
          </span>
          <h2 className="font-heading text-4xl md:text-5xl uppercase font-bold tracking-tight">
            Estructura de impacto
          </h2>
        </div>
        <p className="font-body text-miro-dark/70 max-w-sm text-base md:text-lg">
          Un método de tres pasos diseñado para marcas que no se conforman con lo ordinario.
        </p>
      </div>

      {/* Grilla Brutalista */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-miro-dark/20">
        {servicesData.map((service, index) => (
          <div 
            key={index} 
            className="border-b md:border-b-0 md:border-r last:border-r-0 border-miro-dark/20 pt-12 pb-16 md:p-12 flex flex-col justify-between min-h-[350px] group hover:bg-neutral-100 transition-colors duration-300"
          >
            <div className="flex justify-between items-start w-full mb-8">
              <span className="font-heading text-xl font-bold text-neutral-400 group-hover:text-miro-orange transition-colors">
                {service.number}
              </span>
              {service.icon}
            </div>
            
            <div>
              <h3 className="font-heading text-2xl uppercase font-bold mb-4 tracking-tight">
                {service.title}
              </h3>
              <p className="font-body text-miro-dark/80 text-sm md:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};